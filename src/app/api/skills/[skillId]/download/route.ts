import { NextResponse } from "next/server";

import { buildSkillArchive } from "@/lib/skill-bundle";

type Params = {
  params: Promise<{
    skillId: string;
  }>;
};

export async function GET(_: Request, { params }: Params) {
  const { skillId } = await params;

  if (skillId !== "ai-first-report-card") {
    return NextResponse.json({ error: "Unknown skill bundle." }, { status: 404 });
  }

  const archive = await buildSkillArchive();

  return new NextResponse(new Uint8Array(archive), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="ai-first-report-card.zip"',
    },
  });
}
