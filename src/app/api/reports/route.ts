import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { parseReport, toStoredProfile } from "@/lib/serialization";
import { normalizeUid, validateSubmission } from "@/lib/validation";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const uid = searchParams.get("uid");

  const reports = await db.report.findMany({
    where: uid ? { profile: { uid: normalizeUid(uid) } } : undefined,
    include: { profile: true },
    orderBy: { generatedAt: "desc" },
    take: 20,
  });

  return NextResponse.json({
    items: reports.map((report) => ({
      uid: report.profile.uid,
      report_id: report.reportId,
      submission_id: report.submissionId,
      generated_at: report.generatedAt.toISOString(),
      submitted_at: report.submittedAt.toISOString(),
      overall_score: report.overallScore,
      overall_trend: report.overallTrend,
      summary: report.summary,
    })),
  });
}

export async function POST(request: Request) {
  try {
    const body = validateSubmission(await request.json());
    const uid = normalizeUid(body.uid);
    const profile = await db.profile.findUnique({ where: { uid } });

    if (!profile) {
      return NextResponse.json(
        { error: `Profile ${uid} does not exist. Create the profile before submitting reports.` },
        { status: 404 },
      );
    }

    const reportPayload = body.report as Record<string, unknown>;
    const reportRecord = await db.report.create({
      data: {
        profileId: profile.id,
        submissionId: body.submission_id,
        reportId: String(reportPayload.report_id),
        generatedAt: new Date(String(reportPayload.generated_at)),
        submittedAt: new Date(body.submitted_at),
        overallScore: Number(reportPayload.overall_score),
        overallTrend: String(reportPayload.overall_trend),
        summary: String(
          (reportPayload.executive_summary as { headline?: string } | undefined)?.headline ??
            "No headline",
        ),
        reportJson: JSON.stringify(reportPayload),
      },
    });

    const updatedProfile = await db.profile.update({
      where: { id: profile.id },
      data: { latestReportId: reportRecord.reportId },
      include: { _count: { select: { reports: true } } },
    });

    return NextResponse.json(
      {
        item: {
          uid,
          submission_id: reportRecord.submissionId,
          report_id: reportRecord.reportId,
          generated_at: reportRecord.generatedAt.toISOString(),
          report: parseReport(reportRecord),
        },
        profile: toStoredProfile(updatedProfile),
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Report submission failed." },
      { status: 400 },
    );
  }
}

