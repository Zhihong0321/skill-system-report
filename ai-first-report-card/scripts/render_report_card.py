#!/usr/bin/env python3
"""Render a management-friendly Markdown report from a report-card JSON file."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from report_card_common import DIMENSIONS


def format_number(value: object) -> str:
    if isinstance(value, float):
        return f"{value:.2f}"
    if value is None:
        return "n/a"
    return str(value)


def render_list(items: list[dict[str, object]], formatter) -> list[str]:
    if not items:
        return ["- None recorded."]
    return [formatter(item) for item in items]


def validate_summary_item_shape(items: object) -> list[dict[str, object]]:
    return items if isinstance(items, list) else []


def render_report(report: dict[str, object]) -> str:
    repository = report["repository"]
    executive_summary = report["executive_summary"]
    comparison = report["comparison"]
    dimensions = report["dimensions"]
    top_strengths = validate_summary_item_shape(report["top_strengths"])
    top_risks = validate_summary_item_shape(report["top_risks"])
    priorities = sorted(validate_summary_item_shape(report["management_priorities"]), key=lambda item: item["rank"])

    lines: list[str] = [
        f"# AI-First Report Card: {repository['name']}",
        "",
        f"- Review Date: {report['review_period']['review_date']}",
        f"- Report ID: {report['report_id']}",
        f"- Overall Score: {report['overall_score']} / 100",
        f"- Overall Confidence: {format_number(report['overall_confidence'])}",
        f"- Overall Trend: {report['overall_trend']}",
        f"- Previous Report: {comparison['previous_report_id'] or 'None'}",
        "",
        "## Executive Summary",
        "",
        f"**{executive_summary['headline']}**",
        "",
        str(executive_summary["summary"]),
        "",
        "## Top Strengths",
        "",
    ]

    lines.extend(
        render_list(
            top_strengths,
            lambda item: f"- {item['dimension']}: {item['statement']} Evidence: {item['evidence_summary']}",
        )
    )
    lines.extend(["", "## Top Risks", ""])
    lines.extend(
        render_list(
            top_risks,
            lambda item: (
                f"- {item['dimension']} ({item['severity']}): {item['statement']} "
                f"Business impact: {item['business_impact']} "
                f"Recommended response: {item['recommended_response']}"
            ),
        )
    )
    lines.extend(["", "## Management Priorities", ""])
    lines.extend(
        render_list(
            priorities,
            lambda item: (
                f"{item['rank']}. {item['title']}: {item['why_now']} "
                f"Owner: {item['recommended_owner']} "
                f"Horizon: {item['target_horizon']} "
                f"Expected score lift: {item['expected_score_lift']}"
            ),
        )
    )
    lines.extend(
        [
            "",
            "## Scorecard",
            "",
            "| Dimension | Score | Confidence | Trend | Next Action |",
            "| --- | ---: | ---: | --- | --- |",
        ]
    )

    for item in DIMENSIONS:
        dimension = dimensions[item["id"]]
        lines.append(
            "| {label} | {score} | {confidence} | {trend} | {action} |".format(
                label=item["label"],
                score=dimension["score"],
                confidence=format_number(dimension["confidence"]),
                trend=dimension["trend"],
                action=dimension["recommended_next_action"]["summary"],
            )
        )

    lines.extend(
        [
            "",
            "## Improvement Delta",
            "",
            f"- Previous report found: {comparison['previous_report_found']}",
            f"- Previous report ID: {comparison['previous_report_id'] or 'None'}",
            f"- Overall score delta: {format_number(comparison['overall_score_delta'])}",
            f"- Comparison summary: {comparison['summary']}",
            "",
            "## Dimension Details",
            "",
        ]
    )

    for item in DIMENSIONS:
        dimension = dimensions[item["id"]]
        lines.extend(
            [
                f"### {item['label']}",
                "",
                f"- Score: {dimension['score']}",
                f"- Confidence: {format_number(dimension['confidence'])}",
                f"- Trend: {dimension['trend']}",
                "Risks:",
            ]
        )
        if dimension["risks"]:
            for risk in dimension["risks"]:
                lines.append(
                    f"- {risk['severity']}: {risk['statement']} Impact: {risk['business_impact']}"
                )
        else:
            lines.append("- None recorded.")
        lines.extend(
            [
                f"- Recommended next action: {dimension['recommended_next_action']['summary']}",
                "Evidence:",
            ]
        )
        for evidence in dimension["evidence"]:
            lines.append(
                f"- [{evidence['source_path']}] {evidence['finding']} "
                f"Impact: {evidence['impact']} Weight: {evidence['weight']}"
            )
        lines.append("")

    return "\n".join(lines).rstrip() + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, help="Path to the report-card JSON file.")
    parser.add_argument("--output", required=True, help="Path to the Markdown file to create.")
    args = parser.parse_args()

    input_path = Path(args.input).resolve()
    output_path = Path(args.output).resolve()
    report = json.loads(input_path.read_text(encoding="utf-8"))
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(render_report(report), encoding="utf-8")
    print(f"Rendered Markdown report: {output_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
