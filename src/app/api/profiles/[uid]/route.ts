import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { toStoredProfile } from "@/lib/serialization";
import { normalizeUid } from "@/lib/validation";

type Params = {
  params: Promise<{
    uid: string;
  }>;
};

export async function GET(_: Request, { params }: Params) {
  const { uid: rawUid } = await params;
  const uid = normalizeUid(rawUid);

  const profile = await db.profile.findUnique({
    where: { uid },
    include: {
      _count: { select: { reports: true } },
      reports: {
        orderBy: { generatedAt: "desc" },
        take: 5,
        select: {
          reportId: true,
          generatedAt: true,
          overallScore: true,
          overallTrend: true,
          summary: true,
        },
      },
    },
  });

  if (!profile) {
    return NextResponse.json({ error: "Profile not found." }, { status: 404 });
  }

  return NextResponse.json({
    item: toStoredProfile(profile),
    recent_reports: profile.reports.map((report) => ({
      report_id: report.reportId,
      generated_at: report.generatedAt.toISOString(),
      overall_score: report.overallScore,
      overall_trend: report.overallTrend,
      summary: report.summary,
    })),
  });
}

