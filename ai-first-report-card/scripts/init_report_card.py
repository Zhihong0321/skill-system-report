#!/usr/bin/env python3
"""Initialize stable AI-First Report Card output files for a target repository."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from report_card_common import (
    DEFAULT_OUTPUT_ROOT,
    default_report,
    history_filename,
    load_json,
    utc_now,
)


def find_previous_report(output_root: Path) -> tuple[str | None, str | None, str]:
    latest_path = output_root / "latest" / "report-card.json"
    if latest_path.exists():
        try:
            report = load_json(latest_path)
        except Exception:
            return str(latest_path), None, "latest_prior_report"
        return (
            str(latest_path),
            str(report.get("report_id")) if report.get("report_id") else None,
            "latest_prior_report",
        )

    history_dir = output_root / "history"
    history_candidates = sorted(history_dir.glob("report-card-*.json"))
    if history_candidates:
        latest_history = history_candidates[-1]
        try:
            report = load_json(latest_history)
        except Exception:
            return str(latest_history), None, "latest_prior_report"
        return (
            str(latest_history),
            str(report.get("report_id")) if report.get("report_id") else None,
            "latest_prior_report",
        )

    return None, None, "none"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", required=True, help="Path to the repository being assessed.")
    parser.add_argument(
        "--output-root",
        default=None,
        help="Report output root. Defaults to <repo>/.agents/report-cards.",
    )
    parser.add_argument("--reporter", default="Codex", help="Reporter name for the metadata block.")
    parser.add_argument(
        "--mode",
        default="assisted",
        choices=["manual", "assisted", "scripted"],
        help="Generation mode recorded in metadata.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite existing latest files without prompting.",
    )
    args = parser.parse_args()

    repo_root = Path(args.repo).resolve()
    if not repo_root.exists():
        raise SystemExit(f"Repository path does not exist: {repo_root}")

    output_root = (
        Path(args.output_root).resolve()
        if args.output_root
        else repo_root / DEFAULT_OUTPUT_ROOT
    )
    latest_dir = output_root / "latest"
    history_dir = output_root / "history"
    latest_dir.mkdir(parents=True, exist_ok=True)
    history_dir.mkdir(parents=True, exist_ok=True)

    latest_json = latest_dir / "report-card.json"
    latest_md = latest_dir / "report-card.md"
    if not args.force and (latest_json.exists() or latest_md.exists()):
        print("Latest report files already exist. Use --force to overwrite them.")
        return 1

    previous_path, previous_id, comparison_basis = find_previous_report(output_root)
    timestamp = utc_now()
    report = default_report(
        repo_root,
        reporter=args.reporter,
        mode=args.mode,
        previous_report_path=previous_path,
        previous_report_id=previous_id,
        comparison_basis=comparison_basis,
        timestamp=timestamp,
    )

    history_json = history_dir / history_filename(timestamp, "json")
    history_md = history_dir / history_filename(timestamp, "md")
    placeholder_md = (
        f"# AI-First Report Card: {repo_root.name}\n\n"
        "This Markdown file was initialized before rendering.\n"
        "Populate `report-card.json`, validate it, then run `render_report_card.py`.\n"
    )

    serialized = json.dumps(report, indent=2)
    history_json.write_text(serialized + "\n", encoding="utf-8")
    latest_json.write_text(serialized + "\n", encoding="utf-8")
    history_md.write_text(placeholder_md, encoding="utf-8")
    latest_md.write_text(placeholder_md, encoding="utf-8")

    print(f"Initialized JSON: {history_json}")
    print(f"Initialized JSON alias: {latest_json}")
    print(f"Initialized Markdown: {history_md}")
    print(f"Initialized Markdown alias: {latest_md}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

