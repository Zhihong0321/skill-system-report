export type ProfileOwner = {
  name: string;
  email: string;
  role: "system_owner" | "engineering_owner" | "product_owner" | "portfolio_owner";
};

export type ProfileInput = {
  schema_version: "1.0.0";
  uid: string;
  app_name: string;
  portfolio_name: string;
  description: string;
  repo_url: string | null;
  owners: ProfileOwner[];
  status: "active" | "trial" | "archived";
  tags: string[];
  created_at: string;
  updated_at: string;
  latest_report_id: string | null;
};

export type ReportSubmission = {
  schema_version: "1.0.0";
  uid: string;
  submission_id: string;
  submitted_at: string;
  agent: {
    name: string;
    version: string;
    mode: "manual" | "assisted" | "scripted";
  };
  source: {
    repo_url: string | null;
    branch: string | null;
    commit: string | null;
  };
  report: Record<string, unknown>;
};

export type StoredProfile = ProfileInput & {
  reports_count: number;
};

