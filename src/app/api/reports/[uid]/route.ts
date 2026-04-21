import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { parseReport } from "@/lib/serialization";
import { normalizeUid } from "@/lib/validation";

type Params = {
  params: Promise<{
    uid: string;
  }>;
};

export async function GET(_: Request, { params }: Params) {
  const { uid: rawUid } = await params;
  const uid = normalizeUid(rawUid);

  const reports = await db.report.findMany({
    where: { profile: { uid } },
    orderBy: { generatedAt: "desc" },
    take: 10,
    include: { profile: true },
  });

  return NextResponse.json({
    items: reports.map((report) => ({
      uid: report.profile.uid,
      submission_id: report.submissionId,
      report_id: report.reportId,
      generated_at: report.generatedAt.toISOString(),
      overall_score: report.overallScore,
      overall_trend: report.overallTrend,
      summary: report.summary,
      report: parseReport(report),
    })),
  });
}

