#!/usr/bin/env python3
"""Shared constants and helpers for AI-First Report Card scripts."""

from __future__ import annotations

import json
import subprocess
from datetime import datetime, timezone
from pathlib import Path

SCHEMA_VERSION = "1.0.0"
TOOL_NAME = "ai-first-report-card"
TOOL_VERSION = "1.0.0"
DEFAULT_OUTPUT_ROOT = ".agents/report-cards"
AGENTS_MEMORY_FILES = [
    ".agents/ai-first-maintenance-log.md",
    ".agents/last-session.md",
    ".agents/decisions.md",
    ".agents/nav.md",
    ".agents/ambiguities.md",
]
TREND_VALUES = {"improving", "stable", "declining", "unknown", "new"}
WEIGHT_VALUES = {"low", "medium", "high"}
SOURCE_TYPES = {
    "maintenance_log",
    "session_memory",
    "decision_log",
    "navigation",
    "ambiguity_log",
    "repo_scan",
    "verification",
    "prior_report",
    "manual_note",
}
RISK_SEVERITIES = {"low", "medium", "high", "critical"}
ACTION_HORIZONS = {"now", "this_iteration", "this_month", "later"}
COMPARISON_BASIS = {"latest_prior_report", "none"}

DIMENSIONS = [
    {"id": "codebase_health", "label": "Codebase Health", "weight": 0.14},
    {"id": "ai_first_readiness", "label": "AI-First Readiness", "weight": 0.14},
    {"id": "structural_optimization", "label": "Structural Optimization", "weight": 0.12},
    {"id": "maintainability", "label": "Maintainability", "weight": 0.10},
    {"id": "context_quality", "label": "Context Quality", "weight": 0.10},
    {"id": "verification_confidence", "label": "Verification Confidence", "weight": 0.10},
    {"id": "architecture_clarity", "label": "Architecture Clarity", "weight": 0.10},
    {"id": "operational_risk", "label": "Operational Risk", "weight": 0.08},
    {"id": "improvement_since_last_review", "label": "Improvement Since Last Review", "weight": 0.06},
    {"id": "maintenance_momentum", "label": "Maintenance Momentum", "weight": 0.06},
]


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


def iso_datetime(value: datetime | None = None) -> str:
    timestamp = value or utc_now()
    return timestamp.replace(microsecond=0).isoformat().replace("+00:00", "Z")


def date_string(value: datetime | None = None) -> str:
    timestamp = value or utc_now()
    return timestamp.date().isoformat()


def timestamp_slug(value: datetime | None = None) -> str:
    timestamp = value or utc_now()
    return timestamp.strftime("%Y%m%dT%H%M%SZ")


def dimension_ids() -> list[str]:
    return [item["id"] for item in DIMENSIONS]


def dimension_labels() -> dict[str, str]:
    return {item["id"]: item["label"] for item in DIMENSIONS}


def weight_map() -> dict[str, float]:
    return {item["id"]: item["weight"] for item in DIMENSIONS}


def history_filename(timestamp: datetime | None = None, extension: str = "json") -> str:
    return f"report-card-{timestamp_slug(timestamp)}.{extension}"


def build_agents_memory_entries(repo_root: Path) -> list[dict[str, object]]:
    entries: list[dict[str, object]] = []
    for relative_path in AGENTS_MEMORY_FILES:
        absolute_path = repo_root / relative_path
        entries.append(
            {
                "path": relative_path,
                "present": absolute_path.exists(),
                "last_modified": iso_datetime(datetime.fromtimestamp(absolute_path.stat().st_mtime, timezone.utc))
                if absolute_path.exists()
                else None,
                "notes": "",
            }
        )
    return entries


def detect_git_metadata(repo_root: Path) -> tuple[str | None, str | None]:
    branch = run_git(repo_root, "branch", "--show-current")
    commit = run_git(repo_root, "rev-parse", "--short", "HEAD")
    return branch, commit


def run_git(repo_root: Path, *args: str) -> str | None:
    try:
        completed = subprocess.run(
            ["git", "-C", str(repo_root), *args],
            check=True,
            capture_output=True,
            text=True,
        )
    except (OSError, subprocess.CalledProcessError):
        return None
    output = completed.stdout.strip()
    return output or None


def load_json(path: Path) -> dict[str, object]:
    return json.loads(path.read_text(encoding="utf-8"))


def blank_dimension(dimension_id: str, label: str) -> dict[str, object]:
    return {
        "label": label,
        "score": 50,
        "confidence": 0.2,
        "trend": "unknown",
        "evidence": [
            {
                "id": f"{dimension_id}-placeholder",
                "source_type": "manual_note",
                "source_path": "pending-assessment",
                "finding": "Replace this placeholder with direct repo-backed evidence.",
                "impact": "Initialization only; no assessment has been completed yet.",
                "weight": "low",
            }
        ],
        "risks": [],
        "recommended_next_action": {
            "summary": "Replace initialization placeholders with a completed scored assessment.",
            "owner_suggestion": "AI operator",
            "target_horizon": "now",
            "expected_effect": "Produce a usable report card.",
        },
    }


def default_report(
    repo_root: Path,
    *,
    reporter: str,
    mode: str,
    previous_report_path: str | None,
    previous_report_id: str | None,
    comparison_basis: str,
    timestamp: datetime | None = None,
) -> dict[str, object]:
    ts = timestamp or utc_now()
    branch, commit = detect_git_metadata(repo_root)
    report_id = f"{repo_root.name}-{timestamp_slug(ts).lower()}"
    dimensions = {
        item["id"]: blank_dimension(item["id"], item["label"])
        for item in DIMENSIONS
    }
    return {
        "schema_version": SCHEMA_VERSION,
        "report_id": report_id,
        "generated_at": iso_datetime(ts),
        "generated_by": {
            "tool_name": TOOL_NAME,
            "tool_version": TOOL_VERSION,
            "mode": mode,
            "reporter": reporter,
        },
        "repository": {
            "name": repo_root.name,
            "root_path": str(repo_root),
            "branch": branch,
            "commit": commit,
            "primary_language": None,
            "detected_stack": [],
            "agents_memory_files": build_agents_memory_entries(repo_root),
        },
        "review_period": {
            "review_date": date_string(ts),
            "previous_report_path": previous_report_path,
            "previous_report_id": previous_report_id,
            "comparison_basis": comparison_basis,
        },
        "calculation": {
            "score_scale": "0-100",
            "overall_method": "weighted_average",
            "included_dimensions": dimension_ids(),
            "excluded_dimensions": [],
            "weights": weight_map(),
        },
        "overall_score": 50,
        "overall_confidence": 0.2,
        "overall_trend": "unknown",
        "executive_summary": {
            "headline": "Assessment initialized",
            "summary": "This report has been initialized but not yet populated with scored evidence.",
        },
        "top_strengths": [],
        "top_risks": [],
        "management_priorities": [],
        "comparison": {
            "previous_report_found": previous_report_id is not None,
            "previous_report_id": previous_report_id,
            "overall_score_delta": None,
            "dimension_score_deltas": {
                dimension_id: None for dimension_id in dimension_ids()
            },
            "summary": "No comparison has been completed yet.",
        },
        "dimensions": dimensions,
    }

