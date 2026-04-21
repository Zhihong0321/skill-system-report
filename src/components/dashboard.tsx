"use client";

import { useEffect, useState } from "react";

import type { ProfileInput, StoredProfile } from "@/lib/types";

type ReportResponse = {
  uid: string;
  submission_id: string;
  report_id: string;
  generated_at: string;
  overall_score: number;
  overall_trend: string;
  summary: string;
  report: Record<string, unknown>;
};

const sampleProfile: ProfileInput = {
  schema_version: "1.0.0",
  uid: "billing.acme.com",
  app_name: "Acme Billing",
  portfolio_name: "Revenue Systems",
  description: "Core billing application for invoice issuance and refunds.",
  repo_url: "https://github.com/acme/billing-service",
  owners: [
    {
      name: "Platform Engineering",
      email: "platform@acme.com",
      role: "system_owner",
    },
  ],
  status: "active",
  tags: ["billing", "revenue", "critical"],
  created_at: "2026-04-21T09:00:00Z",
  updated_at: "2026-04-21T09:00:00Z",
  latest_report_id: null,
};

const sampleReport = {
  schema_version: "1.0.0",
  uid: "billing.acme.com",
  submission_id: "subm_20260421_001",
  submitted_at: "2026-04-21T09:30:00Z",
  agent: {
    name: "Codex",
    version: "1.0.0",
    mode: "assisted",
  },
  source: {
    repo_url: "https://github.com/acme/billing-service",
    branch: "main",
    commit: "9c1ab32",
  },
  report: {
    schema_version: "1.0.0",
    report_id: "acme-billing-service-20260421t093000z",
    generated_at: "2026-04-21T09:30:00Z",
    generated_by: {
      tool_name: "ai-first-report-card",
      tool_version: "1.0.0",
      mode: "assisted",
      reporter: "Codex",
    },
    repository: {
      name: "Acme Billing",
      root_path: "/repos/acme-billing-service",
      branch: "main",
      commit: "9c1ab32",
      primary_language: "TypeScript",
      detected_stack: ["Node.js", "TypeScript", "PostgreSQL"],
      agents_memory_files: [],
    },
    review_period: {
      review_date: "2026-04-21",
      previous_report_path: ".agents/report-cards/history/report-card-20260320T090000Z.json",
      previous_report_id: "acme-billing-service-20260320t090000z",
      comparison_basis: "latest_prior_report",
    },
    calculation: {
      score_scale: "0-100",
      overall_method: "weighted_average",
      included_dimensions: [
        "codebase_health",
        "ai_first_readiness",
        "structural_optimization",
        "maintainability",
        "context_quality",
        "verification_confidence",
        "architecture_clarity",
        "operational_risk",
        "improvement_since_last_review",
        "maintenance_momentum",
      ],
      excluded_dimensions: [],
      weights: {
        codebase_health: 0.14,
        ai_first_readiness: 0.14,
        structural_optimization: 0.12,
        maintainability: 0.1,
        context_quality: 0.1,
        verification_confidence: 0.1,
        architecture_clarity: 0.1,
        operational_risk: 0.08,
        improvement_since_last_review: 0.06,
        maintenance_momentum: 0.06,
      },
    },
    overall_score: 65,
    overall_confidence: 0.76,
    overall_trend: "improving",
    executive_summary: {
      headline:
        "The repository is moving in the right direction, but core billing orchestration and verification remain material management risks.",
      summary:
        "The codebase is no longer in obvious structural decline: repo navigation improved, maintenance cadence is real, and several extracted helpers reduced the largest hotspot. The repository is still held back by a dominant orchestration file, duplicated coordination logic, and missing smoke-check coverage for critical billing flows.",
    },
    top_strengths: [
      {
        dimension: "Maintenance Momentum",
        statement:
          "Maintenance activity is recent, sequenced, and tied to visible repo changes instead of log-only status updates.",
        evidence_summary:
          "The maintenance log includes four dated entries over five weeks and the last-session note matches the current billing target.",
      },
      {
        dimension: "AI-First Readiness",
        statement:
          "Repo navigation context is good enough that a fresh agent can find the main service layers without rediscovering them from scratch.",
        evidence_summary:
          "The navigation note maps ingress, billing core, ledger, and webhook paths, and the decisions log explains the pricing adapter boundary.",
      },
    ],
    top_risks: [
      {
        dimension: "Verification Confidence",
        severity: "high",
        statement:
          "Critical billing flows still lack a dedicated smoke check that exercises invoice issuance and refund replay together.",
        business_impact:
          "A routine refactor can pass unit checks but still break cash-impacting flows before release is noticed.",
        recommended_response:
          "Fund one end-to-end billing smoke path and require it in CI for billing-touching changes.",
      },
      {
        dimension: "Operational Risk",
        severity: "high",
        statement:
          "The main billing orchestrator still acts as a single failure domain for pricing, retry handling, ledger writes, and webhook sequencing.",
        business_impact:
          "A defect in one file can disrupt multiple revenue-critical flows and recovery will be slower than it should be.",
        recommended_response:
          "Reduce the orchestrator blast radius before the next high-volume billing cycle.",
      },
    ],
    management_priorities: [
      {
        rank: 1,
        title: "Add a billing smoke path",
        why_now:
          "Verification confidence is the most exposed business control gap and the fastest way to reduce release risk.",
        recommended_owner: "Platform engineering",
        target_horizon: "this_iteration",
        expected_score_lift: 9,
      },
      {
        rank: 2,
        title: "Digest the billing orchestrator boundary",
        why_now:
          "One oversized orchestration file still controls too much business behavior and keeps structural scores capped.",
        recommended_owner: "Application engineering",
        target_horizon: "this_month",
        expected_score_lift: 11,
      },
    ],
    comparison: {
      previous_report_found: true,
      previous_report_id: "acme-billing-service-20260320t090000z",
      overall_score_delta: 7,
      dimension_score_deltas: {
        codebase_health: 6,
        ai_first_readiness: 9,
        structural_optimization: 4,
        maintainability: 5,
        context_quality: 3,
        verification_confidence: 8,
        architecture_clarity: 4,
        operational_risk: 5,
        improvement_since_last_review: 11,
        maintenance_momentum: 10,
      },
      summary:
        "Overall score improved by seven points since the March review, mostly because repo navigation improved and helper extraction reduced the main hotspot.",
    },
    dimensions: {
      codebase_health: {
        label: "Codebase Health",
        score: 64,
        confidence: 0.83,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Split billing orchestration into explicit workflow, ledger, and webhook coordination layers.",
          owner_suggestion: "Application engineering",
          target_horizon: "this_month",
          expected_effect: "Lower change blast radius and improve baseline safety for future edits.",
        },
      },
      ai_first_readiness: {
        label: "AI-First Readiness",
        score: 72,
        confidence: 0.8,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Refresh repo navigation around reconciliation and other non-core workflows.",
          owner_suggestion: "AI maintenance owner",
          target_horizon: "this_iteration",
          expected_effect: "Increase safe edit velocity for less-traveled subsystems.",
        },
      },
      structural_optimization: {
        label: "Structural Optimization",
        score: 58,
        confidence: 0.74,
        trend: "stable",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Design one explicit coordination boundary for retry and idempotency behavior across billing and refunds.",
          owner_suggestion: "Architecture owner",
          target_horizon: "this_month",
          expected_effect: "Improve structural reuse and reduce patch-layering across revenue workflows.",
        },
      },
      maintainability: {
        label: "Maintainability",
        score: 66,
        confidence: 0.79,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Apply the same focused-file pattern from ledger helpers to billing orchestration.",
          owner_suggestion: "Application engineering",
          target_horizon: "this_month",
          expected_effect: "Make frequent changes more local and easier to verify.",
        },
      },
      context_quality: {
        label: "Context Quality",
        score: 61,
        confidence: 0.82,
        trend: "stable",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Resolve, archive, or refresh stale ambiguity entries that no longer match the current repo.",
          owner_suggestion: "AI maintenance owner",
          target_horizon: "this_iteration",
          expected_effect: "Raise trust in repo-facing memory and reduce context noise.",
        },
      },
      verification_confidence: {
        label: "Verification Confidence",
        score: 54,
        confidence: 0.69,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Add one smoke check that covers invoice creation, ledger write, and refund replay.",
          owner_suggestion: "Platform engineering",
          target_horizon: "this_iteration",
          expected_effect: "Increase release confidence for the repo's most important business path.",
        },
      },
      architecture_clarity: {
        label: "Architecture Clarity",
        score: 68,
        confidence: 0.77,
        trend: "stable",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Remove route-level ledger side effects and enforce one service boundary for billing side effects.",
          owner_suggestion: "Architecture owner",
          target_horizon: "this_month",
          expected_effect: "Tighten subsystem clarity and reduce accidental cross-layer behavior.",
        },
      },
      operational_risk: {
        label: "Operational Risk",
        score: 57,
        confidence: 0.71,
        trend: "stable",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Reduce the billing orchestrator blast radius and pair the change with one critical-path smoke check.",
          owner_suggestion: "Platform and application engineering",
          target_horizon: "this_month",
          expected_effect: "Lower outage exposure and improve recovery confidence.",
        },
      },
      improvement_since_last_review: {
        label: "Improvement Since Last Review",
        score: 73,
        confidence: 0.63,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Choose one additional measurable hotspot reduction and make it visible in the next report card.",
          owner_suggestion: "AI maintenance owner",
          target_horizon: "this_iteration",
          expected_effect: "Keep the improvement trend evidence-based and durable.",
        },
      },
      maintenance_momentum: {
        label: "Maintenance Momentum",
        score: 78,
        confidence: 0.87,
        trend: "improving",
        evidence: [],
        risks: [],
        recommended_next_action: {
          summary: "Keep the next maintenance cycle focused on one measurable billing boundary improvement.",
          owner_suggestion: "AI maintenance owner",
          target_horizon: "this_iteration",
          expected_effect: "Preserve cadence while converting momentum into stronger structural scores.",
        },
      },
    },
  },
};

const dimensionOrder = [
  "codebase_health",
  "ai_first_readiness",
  "structural_optimization",
  "maintainability",
  "context_quality",
  "verification_confidence",
  "architecture_clarity",
  "operational_risk",
  "improvement_since_last_review",
  "maintenance_momentum",
];

function titleCase(value: string) {
  return value.replaceAll("_", " ").replace(/\b\w/g, (match) => match.toUpperCase());
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const payload = (await response.json()) as T & { error?: string };
  if (!response.ok) {
    throw new Error(payload.error ?? "Request failed.");
  }
  return payload;
}

export function Dashboard() {
  const [profiles, setProfiles] = useState<StoredProfile[]>([]);
  const [selectedUid, setSelectedUid] = useState<string>(sampleProfile.uid);
  const [selectedReport, setSelectedReport] = useState<Record<string, unknown>>(sampleReport.report);
  const [profileStatus, setProfileStatus] = useState("Ready to create or update a profile.");
  const [reportStatus, setReportStatus] = useState("Paste a strict report payload or load the sample.");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void refreshProfiles();
  }, []);

  async function refreshProfiles() {
    setLoading(true);
    try {
      const payload = await requestJson<{ items: StoredProfile[] }>("/api/profiles");
      setProfiles(payload.items);

      if (payload.items.length > 0) {
        const firstUid = selectedUid || payload.items[0].uid;
        setSelectedUid(firstUid);
        await loadReports(firstUid);
      }
    } catch {
      setProfiles([]);
      setSelectedReport(sampleReport.report);
    } finally {
      setLoading(false);
    }
  }

  async function loadReports(uid: string) {
    try {
      const payload = await requestJson<{ items: ReportResponse[] }>(`/api/reports/${uid}`);
      if (payload.items.length > 0) {
        setSelectedReport(payload.items[0].report);
      }
    } catch {
      setSelectedReport(sampleReport.report);
    }
  }

  async function handleProfileSubmit(formData: FormData) {
    const tags = String(formData.get("tags") ?? "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const now = new Date().toISOString();
    const uid = String(formData.get("uid") ?? "").trim().toLowerCase();
    const payload: ProfileInput = {
      schema_version: "1.0.0",
      uid,
      app_name: String(formData.get("app_name") ?? "").trim(),
      portfolio_name: String(formData.get("portfolio_name") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
      repo_url: String(formData.get("repo_url") ?? "").trim() || null,
      owners: String(formData.get("owner_name") ?? "").trim()
        ? [
            {
              name: String(formData.get("owner_name") ?? "").trim(),
              email: String(formData.get("owner_email") ?? "").trim(),
              role: "system_owner",
            },
          ]
        : [],
      status: String(formData.get("status") ?? "active") as ProfileInput["status"],
      tags,
      created_at: now,
      updated_at: now,
      latest_report_id: null,
    };

    try {
      const response = await requestJson<{ item: StoredProfile }>("/api/profiles", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setProfileStatus(`Profile ${response.item.uid} saved.`);
      setSelectedUid(response.item.uid);
      await refreshProfiles();
    } catch (error) {
      setProfileStatus(error instanceof Error ? error.message : "Profile creation failed.");
    }
  }

  async function handleReportSubmit(formData: FormData) {
    try {
      const report = JSON.parse(String(formData.get("report_json") ?? ""));
      const payload = {
        schema_version: "1.0.0",
        uid: String(formData.get("uid") ?? "").trim().toLowerCase(),
        submission_id: String(formData.get("submission_id") ?? "").trim(),
        submitted_at: new Date().toISOString(),
        agent: {
          name: String(formData.get("agent_name") ?? "").trim(),
          version: String(formData.get("agent_version") ?? "").trim(),
          mode: "assisted",
        },
        source: {
          repo_url: String(formData.get("repo_url") ?? "").trim() || null,
          branch:
            typeof report === "object" && report && "repository" in report
              ? String((report.repository as { branch?: string }).branch ?? "")
              : null,
          commit:
            typeof report === "object" && report && "repository" in report
              ? String((report.repository as { commit?: string }).commit ?? "")
              : null,
        },
        report,
      };

      const response = await requestJson<{ item: { report: Record<string, unknown> } }>("/api/reports", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSelectedUid(payload.uid);
      setSelectedReport(response.item.report);
      setReportStatus(`Report accepted for ${payload.uid}.`);
      await refreshProfiles();
    } catch (error) {
      setReportStatus(error instanceof Error ? error.message : "Report submission failed.");
    }
  }

  const selectedProfile = profiles.find((profile) => profile.uid === selectedUid) ?? null;
  const overallScore = Number(selectedReport.overall_score ?? 65);
  const overallTrend = String(selectedReport.overall_trend ?? "unknown");
  const executiveSummary =
    (selectedReport.executive_summary as { headline?: string; summary?: string } | undefined) ?? {};
  const strengths =
    (selectedReport.top_strengths as Array<Record<string, unknown>> | undefined) ?? [];
  const risks = (selectedReport.top_risks as Array<Record<string, unknown>> | undefined) ?? [];
  const priorities =
    (selectedReport.management_priorities as Array<Record<string, unknown>> | undefined) ?? [];
  const dimensions =
    (selectedReport.dimensions as Record<string, Record<string, unknown>> | undefined) ?? {};

  return (
    <main className="page-shell">
      <aside className="side-rail">
        <div className="brand-panel">
          <div className="brand-mark">SR</div>
          <div>
            <p className="eyebrow">Railway-Ready Suite</p>
            <h1>Skill System Report</h1>
          </div>
        </div>

        <div className="side-card">
          <p className="eyebrow">All In One</p>
          <h2>What this package includes</h2>
          <ul>
            <li>Frontend UI for profiles and rendered reports</li>
            <li>API routes for AI agent submission by `uid`</li>
            <li>SQLite-backed Prisma storage</li>
            <li>Downloadable `ai-first-report-card` skill bundle</li>
          </ul>
        </div>

        <div className="side-card">
          <p className="eyebrow">Canonical Rule</p>
          <h2>UID = app domain</h2>
          <code>billing.acme.com</code>
          <p>Every profile and every report maps to a domain-based UID so management views stay consistent.</p>
        </div>

        <a className="download-card" href="/api/skills/ai-first-report-card/download">
          <span className="eyebrow">Skill Bundle</span>
          <strong>Download ai-first-report-card</strong>
          <span>Packaged from the bundled skill folder in this same repo.</span>
        </a>
      </aside>

      <section className="content-stack">
        <section className="hero-panel">
          <div>
            <p className="eyebrow">Management Console</p>
            <h2>Profiles, strict report ingestion, and executive report rendering in one deployable app.</h2>
            <p className="lede">
              Use GitHub for source control, Railway for deployment, and this app as the unified surface for
              storing profiles, accepting AI-generated report cards, and showing them in a polished format.
            </p>
          </div>

          <div className="hero-metrics">
            <article className="metric-card">
              <span>Profiles</span>
              <strong>{profiles.length}</strong>
              <small>{loading ? "Loading" : "Stored in DB"}</small>
            </article>
            <article className="metric-card">
              <span>Latest Score</span>
              <strong>{overallScore}</strong>
              <small>Weighted report card</small>
            </article>
            <article className="metric-card">
              <span>Trend</span>
              <strong>{titleCase(overallTrend)}</strong>
              <small>Compared to prior review</small>
            </article>
          </div>
        </section>

        <section className="two-column">
          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Profile Management</p>
                <h3>Create or update a profile</h3>
              </div>
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  const form = document.getElementById("profile-form") as HTMLFormElement | null;
                  if (form) {
                    (form.elements.namedItem("uid") as HTMLInputElement).value = sampleProfile.uid;
                    (form.elements.namedItem("app_name") as HTMLInputElement).value = sampleProfile.app_name;
                    (form.elements.namedItem("portfolio_name") as HTMLInputElement).value = sampleProfile.portfolio_name;
                    (form.elements.namedItem("description") as HTMLTextAreaElement).value = sampleProfile.description;
                    (form.elements.namedItem("repo_url") as HTMLInputElement).value = sampleProfile.repo_url ?? "";
                    (form.elements.namedItem("owner_name") as HTMLInputElement).value = sampleProfile.owners[0]?.name ?? "";
                    (form.elements.namedItem("owner_email") as HTMLInputElement).value = sampleProfile.owners[0]?.email ?? "";
                    (form.elements.namedItem("status") as HTMLSelectElement).value = sampleProfile.status;
                    (form.elements.namedItem("tags") as HTMLInputElement).value = sampleProfile.tags.join(", ");
                  }
                }}
              >
                Load sample
              </button>
            </div>

            <form
              id="profile-form"
              className="form-grid"
              onSubmit={(event) => {
                event.preventDefault();
                void handleProfileSubmit(new FormData(event.currentTarget));
              }}
            >
              <label>
                UID
                <input name="uid" placeholder="billing.acme.com" required />
              </label>
              <label>
                App Name
                <input name="app_name" placeholder="Acme Billing" required />
              </label>
              <label>
                Portfolio
                <input name="portfolio_name" placeholder="Revenue Systems" />
              </label>
              <label>
                Repo URL
                <input name="repo_url" placeholder="https://github.com/org/repo" />
              </label>
              <label className="full-span">
                Description
                <textarea name="description" rows={3} placeholder="What this app/system does." />
              </label>
              <label>
                Owner Name
                <input name="owner_name" placeholder="Platform Engineering" />
              </label>
              <label>
                Owner Email
                <input name="owner_email" placeholder="platform@example.com" />
              </label>
              <label>
                Status
                <select name="status" defaultValue="active">
                  <option value="active">active</option>
                  <option value="trial">trial</option>
                  <option value="archived">archived</option>
                </select>
              </label>
              <label>
                Tags
                <input name="tags" placeholder="billing, revenue, critical" />
              </label>
              <div className="form-actions full-span">
                <button type="submit">Save profile</button>
              </div>
            </form>
            <p className="status-line">{profileStatus}</p>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Stored Profiles</p>
                <h3>DB-backed registry</h3>
              </div>
            </div>
            <div className="list-stack">
              {profiles.length === 0 ? (
                <div className="empty-state">No profiles yet. Create one or load the sample.</div>
              ) : (
                profiles.map((profile) => (
                  <button
                    key={profile.uid}
                    type="button"
                    className={`profile-card ${selectedUid === profile.uid ? "selected" : ""}`}
                    onClick={() => {
                      setSelectedUid(profile.uid);
                      void loadReports(profile.uid);
                    }}
                  >
                    <div>
                      <strong>{profile.app_name}</strong>
                      <span>{profile.uid}</span>
                    </div>
                    <small>{profile.reports_count} reports</small>
                  </button>
                ))
              )}
            </div>
          </article>
        </section>

        <section className="two-column">
          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">AI Submission</p>
                <h3>Submit strict JSON by UID</h3>
              </div>
              <button
                className="secondary-button"
                type="button"
                onClick={() => {
                  const form = document.getElementById("report-form") as HTMLFormElement | null;
                  if (form) {
                    (form.elements.namedItem("uid") as HTMLInputElement).value = sampleReport.uid;
                    (form.elements.namedItem("submission_id") as HTMLInputElement).value = sampleReport.submission_id;
                    (form.elements.namedItem("agent_name") as HTMLInputElement).value = sampleReport.agent.name;
                    (form.elements.namedItem("agent_version") as HTMLInputElement).value = sampleReport.agent.version;
                    (form.elements.namedItem("repo_url") as HTMLInputElement).value = sampleReport.source.repo_url ?? "";
                    (form.elements.namedItem("report_json") as HTMLTextAreaElement).value = JSON.stringify(
                      sampleReport.report,
                      null,
                      2,
                    );
                  }
                }}
              >
                Load sample report
              </button>
            </div>

            <form
              id="report-form"
              className="form-grid"
              onSubmit={(event) => {
                event.preventDefault();
                void handleReportSubmit(new FormData(event.currentTarget));
              }}
            >
              <label>
                UID
                <input name="uid" defaultValue={selectedUid} required />
              </label>
              <label>
                Submission ID
                <input name="submission_id" placeholder="subm_20260421_001" required />
              </label>
              <label>
                Agent Name
                <input name="agent_name" defaultValue="Codex" required />
              </label>
              <label>
                Agent Version
                <input name="agent_version" defaultValue="1.0.0" required />
              </label>
              <label className="full-span">
                Repo URL
                <input name="repo_url" defaultValue={selectedProfile?.repo_url ?? ""} placeholder="https://github.com/org/repo" />
              </label>
              <label className="full-span">
                Strict report JSON
                <textarea
                  name="report_json"
                  rows={18}
                  defaultValue={JSON.stringify(sampleReport.report, null, 2)}
                  spellCheck={false}
                  required
                />
              </label>
              <div className="form-actions full-span">
                <button type="submit">Ingest report</button>
              </div>
            </form>
            <p className="status-line">{reportStatus}</p>
          </article>

          <article className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Strict Contract</p>
                <h3>What the app enforces</h3>
              </div>
            </div>
            <ul className="rule-list">
              <li>Profiles are keyed by lowercase domain UID.</li>
              <li>Agents submit reports only for an existing UID.</li>
              <li>Submission envelope and report body both validate against JSON schema.</li>
              <li>Stored reports keep the full canonical JSON plus indexed metadata.</li>
              <li>The UI renders a management template from JSON, not ad hoc text parsing.</li>
            </ul>
          </article>
        </section>

        <section className="report-panel">
          <div className="report-header">
            <div>
              <p className="eyebrow">Rendered Report</p>
              <h3>{selectedProfile?.app_name ?? String((selectedReport.repository as { name?: string } | undefined)?.name ?? "Report Card")}</h3>
              <p className="report-subtitle">{selectedUid || "No UID selected"}</p>
            </div>
            <div className="report-meta">
              <span className="pill">
                Review {String((selectedReport.review_period as { review_date?: string } | undefined)?.review_date ?? "n/a")}
              </span>
              <span className="pill">Report {String(selectedReport.report_id ?? "n/a")}</span>
            </div>
          </div>

          <div className="executive-grid">
            <article className="score-card">
              <div className="score-orb">
                <strong>{overallScore}</strong>
                <span>/100</span>
              </div>
              <div>
                <p className="eyebrow">Executive Summary</p>
                <h4>{String(executiveSummary.headline ?? "No report loaded")}</h4>
                <p>{String(executiveSummary.summary ?? "Submit a report to populate this view.")}</p>
              </div>
            </article>

            <article className="summary-card">
              <p className="eyebrow">Top Risks</p>
              <div className="list-stack">
                {risks.length === 0 ? (
                  <div className="empty-state">No risks recorded.</div>
                ) : (
                  risks.slice(0, 3).map((risk, index) => (
                    <div className="insight-card" key={`${String(risk.dimension)}-${index}`}>
                      <div className="insight-head">
                        <strong>{String(risk.dimension)}</strong>
                        <span className={`severity ${String(risk.severity)}`}>{titleCase(String(risk.severity))}</span>
                      </div>
                      <p>{String(risk.statement)}</p>
                      <small>{String(risk.business_impact)}</small>
                    </div>
                  ))
                )}
              </div>
            </article>
          </div>

          <div className="report-grid">
            <article className="report-card">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Dimension Scores</p>
                  <h3>Scorecard</h3>
                </div>
              </div>
              <div className="dimension-grid">
                {dimensionOrder.map((dimensionId) => {
                  const dimension = dimensions[dimensionId];
                  if (!dimension) {
                    return null;
                  }
                  return (
                    <div className="dimension-card" key={dimensionId}>
                      <div className="dimension-top">
                        <div>
                          <strong>{String(dimension.label ?? titleCase(dimensionId))}</strong>
                          <small>{String((dimension.recommended_next_action as { summary?: string } | undefined)?.summary ?? "")}</small>
                        </div>
                        <span className="dimension-score">{String(dimension.score ?? "n/a")}</span>
                      </div>
                      <div className="chip-row">
                        <span className={`trend ${String(dimension.trend ?? "unknown")}`}>{titleCase(String(dimension.trend ?? "unknown"))}</span>
                        <span className="pill">Confidence {Number(dimension.confidence ?? 0).toFixed(2)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>

            <article className="report-card">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Strengths</p>
                  <h3>What is working</h3>
                </div>
              </div>
              <div className="list-stack">
                {strengths.length === 0 ? (
                  <div className="empty-state">No strengths recorded.</div>
                ) : (
                  strengths.map((strength, index) => (
                    <div className="insight-card" key={`${String(strength.dimension)}-${index}`}>
                      <div className="insight-head">
                        <strong>{String(strength.dimension)}</strong>
                        <span className="trend improving">Strength</span>
                      </div>
                      <p>{String(strength.statement)}</p>
                      <small>{String(strength.evidence_summary)}</small>
                    </div>
                  ))
                )}
              </div>
            </article>

            <article className="report-card wide">
              <div className="panel-header">
                <div>
                  <p className="eyebrow">Management Priorities</p>
                  <h3>Recommended next moves</h3>
                </div>
              </div>
              <div className="priority-grid">
                {priorities.length === 0 ? (
                  <div className="empty-state">No priorities recorded.</div>
                ) : (
                  priorities
                    .slice()
                    .sort((left, right) => Number(left.rank ?? 999) - Number(right.rank ?? 999))
                    .map((priority, index) => (
                      <div className="priority-card" key={`${String(priority.title)}-${index}`}>
                        <div className="priority-rank">{String(priority.rank ?? index + 1)}</div>
                        <div>
                          <strong>{String(priority.title)}</strong>
                          <p>{String(priority.why_now)}</p>
                          <small>
                            Owner: {String(priority.recommended_owner)} · Horizon: {titleCase(String(priority.target_horizon))}
                            {" · "}Expected lift: {String(priority.expected_score_lift)}
                          </small>
                        </div>
                      </div>
                    ))
                )}
              </div>
            </article>
          </div>
        </section>
      </section>
    </main>
  );
}

