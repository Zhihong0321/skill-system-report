import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { toStoredProfile } from "@/lib/serialization";
import { normalizeUid, validateProfile } from "@/lib/validation";

export async function GET() {
  const profiles = await db.profile.findMany({
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { reports: true } } },
  });

  return NextResponse.json({
    items: profiles.map(toStoredProfile),
  });
}

export async function POST(request: Request) {
  try {
    const body = validateProfile(await request.json());
    const uid = normalizeUid(body.uid);

    const profile = await db.profile.upsert({
      where: { uid },
      create: {
        uid,
        appName: body.app_name,
        portfolioName: body.portfolio_name,
        description: body.description,
        repoUrl: body.repo_url,
        ownersJson: JSON.stringify(body.owners),
        status: body.status,
        tagsJson: JSON.stringify(body.tags),
        latestReportId: body.latest_report_id,
      },
      update: {
        appName: body.app_name,
        portfolioName: body.portfolio_name,
        description: body.description,
        repoUrl: body.repo_url,
        ownersJson: JSON.stringify(body.owners),
        status: body.status,
        tagsJson: JSON.stringify(body.tags),
        latestReportId: body.latest_report_id,
      },
      include: { _count: { select: { reports: true } } },
    });

    return NextResponse.json({ item: toStoredProfile(profile) }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Profile creation failed." },
      { status: 400 },
    );
  }
}

