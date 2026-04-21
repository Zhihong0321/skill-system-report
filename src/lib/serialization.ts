import type { Profile, Report } from "@prisma/client";

import type { ProfileInput, ProfileOwner, StoredProfile } from "@/lib/types";

function safeParseArray<T>(value: string): T[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function toStoredProfile(
  profile: Profile & {
    _count?: {
      reports: number;
    };
  },
): StoredProfile {
  return {
    schema_version: "1.0.0",
    uid: profile.uid,
    app_name: profile.appName,
    portfolio_name: profile.portfolioName,
    description: profile.description,
    repo_url: profile.repoUrl,
    owners: safeParseArray<ProfileOwner>(profile.ownersJson),
    status: profile.status as ProfileInput["status"],
    tags: safeParseArray<string>(profile.tagsJson),
    created_at: profile.createdAt.toISOString(),
    updated_at: profile.updatedAt.toISOString(),
    latest_report_id: profile.latestReportId,
    reports_count: profile._count?.reports ?? 0,
  };
}

export function parseReport(report: Report) {
  return JSON.parse(report.reportJson) as Record<string, unknown>;
}

