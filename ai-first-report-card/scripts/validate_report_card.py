#!/usr/bin/env python3
"""Validate a report-card JSON file against the stable reporting contract."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from report_card_common import (
    ACTION_HORIZONS,
    DIMENSIONS,
    RISK_SEVERITIES,
    SCHEMA_VERSION,
    SOURCE_TYPES,
    TREND_VALUES,
    WEIGHT_VALUES,
)


def require(condition: bool, message: str, errors: list[str]) -> None:
    if not condition:
        errors.append(message)


def validate_action(action: object, path: str, errors: list[str]) -> None:
    require(isinstance(action, dict), f"{path} must be an object.", errors)
    if not isinstance(action, dict):
        return
    require(bool(action.get("summary")), f"{path}.summary must be present.", errors)
    require(bool(action.get("owner_suggestion")), f"{path}.owner_suggestion must be present.", errors)
    require(
        action.get("target_horizon") in ACTION_HORIZONS,
        f"{path}.target_horizon must be one of {sorted(ACTION_HORIZONS)}.",
        errors,
    )
    require(bool(action.get("expected_effect")), f"{path}.expected_effect must be present.", errors)


def validate_dimension(dimension: object, dimension_id: str, label: str, errors: list[str]) -> None:
    path = f"dimensions.{dimension_id}"
    require(isinstance(dimension, dict), f"{path} must be an object.", errors)
    if not isinstance(dimension, dict):
        return
    require(dimension.get("label") == label, f"{path}.label must equal '{label}'.", errors)
    score = dimension.get("score")
    confidence = dimension.get("confidence")
    require(isinstance(score, int) and 0 <= score <= 100, f"{path}.score must be an integer 0-100.", errors)
    require(
        isinstance(confidence, (int, float)) and 0 <= float(confidence) <= 1,
        f"{path}.confidence must be between 0 and 1.",
        errors,
    )
    require(
        dimension.get("trend") in TREND_VALUES,
        f"{path}.trend must be one of {sorted(TREND_VALUES)}.",
        errors,
    )

    evidence = dimension.get("evidence")
    require(isinstance(evidence, list) and len(evidence) >= 1, f"{path}.evidence must contain at least one item.", errors)
    if isinstance(evidence, list):
        for index, item in enumerate(evidence):
            item_path = f"{path}.evidence[{index}]"
            require(isinstance(item, dict), f"{item_path} must be an object.", errors)
            if not isinstance(item, dict):
                continue
            require(bool(item.get("id")), f"{item_path}.id must be present.", errors)
            require(item.get("source_type") in SOURCE_TYPES, f"{item_path}.source_type is invalid.", errors)
            require(bool(item.get("source_path")), f"{item_path}.source_path must be present.", errors)
            require(bool(item.get("finding")), f"{item_path}.finding must be present.", errors)
            require(bool(item.get("impact")), f"{item_path}.impact must be present.", errors)
            require(item.get("weight") in WEIGHT_VALUES, f"{item_path}.weight is invalid.", errors)

    risks = dimension.get("risks")
    require(isinstance(risks, list), f"{path}.risks must be an array.", errors)
    if isinstance(risks, list):
        for index, item in enumerate(risks):
            item_path = f"{path}.risks[{index}]"
            require(isinstance(item, dict), f"{item_path} must be an object.", errors)
            if not isinstance(item, dict):
                continue
            require(item.get("severity") in RISK_SEVERITIES, f"{item_path}.severity is invalid.", errors)
            require(bool(item.get("statement")), f"{item_path}.statement must be present.", errors)
            require(bool(item.get("business_impact")), f"{item_path}.business_impact must be present.", errors)

    validate_action(dimension.get("recommended_next_action"), f"{path}.recommended_next_action", errors)


def validate_strengths(items: object, errors: list[str]) -> None:
    require(isinstance(items, list), "top_strengths must be an array.", errors)
    if not isinstance(items, list):
        return
    for index, item in enumerate(items):
        path = f"top_strengths[{index}]"
        require(isinstance(item, dict), f"{path} must be an object.", errors)
        if not isinstance(item, dict):
            continue
        require(bool(item.get("dimension")), f"{path}.dimension must be present.", errors)
        require(bool(item.get("statement")), f"{path}.statement must be present.", errors)
        require(bool(item.get("evidence_summary")), f"{path}.evidence_summary must be present.", errors)


def validate_top_risks(items: object, errors: list[str]) -> None:
    require(isinstance(items, list), "top_risks must be an array.", errors)
    if not isinstance(items, list):
        return
    for index, item in enumerate(items):
        path = f"top_risks[{index}]"
        require(isinstance(item, dict), f"{path} must be an object.", errors)
        if not isinstance(item, dict):
            continue
        require(bool(item.get("dimension")), f"{path}.dimension must be present.", errors)
        require(item.get("severity") in RISK_SEVERITIES, f"{path}.severity is invalid.", errors)
        require(bool(item.get("statement")), f"{path}.statement must be present.", errors)
        require(bool(item.get("business_impact")), f"{path}.business_impact must be present.", errors)
        require(bool(item.get("recommended_response")), f"{path}.recommended_response must be present.", errors)


def validate_priorities(items: object, errors: list[str]) -> None:
    require(isinstance(items, list), "management_priorities must be an array.", errors)
    if not isinstance(items, list):
        return
    for index, item in enumerate(items):
        path = f"management_priorities[{index}]"
        require(isinstance(item, dict), f"{path} must be an object.", errors)
        if not isinstance(item, dict):
            continue
        require(isinstance(item.get("rank"), int) and item["rank"] >= 1, f"{path}.rank must be an integer >= 1.", errors)
        require(bool(item.get("title")), f"{path}.title must be present.", errors)
        require(bool(item.get("why_now")), f"{path}.why_now must be present.", errors)
        require(bool(item.get("recommended_owner")), f"{path}.recommended_owner must be present.", errors)
        require(item.get("target_horizon") in ACTION_HORIZONS, f"{path}.target_horizon is invalid.", errors)
        require(
            isinstance(item.get("expected_score_lift"), int) and 0 <= item["expected_score_lift"] <= 100,
            f"{path}.expected_score_lift must be an integer 0-100.",
            errors,
        )


def compute_expected_overall(report: dict[str, object]) -> int | None:
    calculation = report.get("calculation")
    dimensions = report.get("dimensions")
    if not isinstance(calculation, dict) or not isinstance(dimensions, dict):
        return None
    included = calculation.get("included_dimensions")
    weights = calculation.get("weights")
    if not isinstance(included, list) or not isinstance(weights, dict):
        return None

    total_weight = 0.0
    weighted_sum = 0.0
    for dimension_id in included:
        if dimension_id not in dimensions or dimension_id not in weights:
            return None
        score = dimensions[dimension_id].get("score")
        weight = weights[dimension_id]
        if not isinstance(score, int) or not isinstance(weight, (int, float)):
            return None
        total_weight += float(weight)
        weighted_sum += score * float(weight)
    if total_weight <= 0:
        return None
    return round(weighted_sum / total_weight)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report_json", help="Path to the report-card JSON file.")
    parser.add_argument(
        "--markdown",
        default=None,
        help="Optional Markdown file to check for existence alongside the JSON report.",
    )
    args = parser.parse_args()

    report_path = Path(args.report_json).resolve()
    report = json.loads(report_path.read_text(encoding="utf-8"))
    errors: list[str] = []

    require(report.get("schema_version") == SCHEMA_VERSION, "schema_version must match the current bundle.", errors)
    require(bool(report.get("report_id")), "report_id must be present.", errors)
    require(bool(report.get("generated_at")), "generated_at must be present.", errors)
    require(isinstance(report.get("generated_by"), dict), "generated_by must be an object.", errors)
    require(isinstance(report.get("repository"), dict), "repository must be an object.", errors)
    require(isinstance(report.get("review_period"), dict), "review_period must be an object.", errors)
    require(isinstance(report.get("calculation"), dict), "calculation must be an object.", errors)
    require(isinstance(report.get("executive_summary"), dict), "executive_summary must be an object.", errors)
    require(isinstance(report.get("comparison"), dict), "comparison must be an object.", errors)
    require(isinstance(report.get("dimensions"), dict), "dimensions must be an object.", errors)
    require(
        isinstance(report.get("overall_score"), int) and 0 <= report["overall_score"] <= 100,
        "overall_score must be an integer 0-100.",
        errors,
    )
    require(
        isinstance(report.get("overall_confidence"), (int, float)) and 0 <= float(report["overall_confidence"]) <= 1,
        "overall_confidence must be between 0 and 1.",
        errors,
    )
    require(report.get("overall_trend") in TREND_VALUES, "overall_trend is invalid.", errors)
    validate_strengths(report.get("top_strengths"), errors)
    validate_top_risks(report.get("top_risks"), errors)
    validate_priorities(report.get("management_priorities"), errors)

    dimensions = report.get("dimensions", {})
    if isinstance(dimensions, dict):
        expected_dimension_ids = {item["id"] for item in DIMENSIONS}
        require(set(dimensions.keys()) == expected_dimension_ids, "dimensions must contain the exact required ids.", errors)
        for item in DIMENSIONS:
            validate_dimension(dimensions.get(item["id"]), item["id"], item["label"], errors)

    comparison = report.get("comparison", {})
    if isinstance(comparison, dict):
        deltas = comparison.get("dimension_score_deltas")
        require(isinstance(deltas, dict), "comparison.dimension_score_deltas must be an object.", errors)
        if isinstance(deltas, dict):
            expected_dimension_ids = {item["id"] for item in DIMENSIONS}
            require(set(deltas.keys()) == expected_dimension_ids, "comparison.dimension_score_deltas ids are incomplete.", errors)

    expected_overall = compute_expected_overall(report)
    if expected_overall is not None:
        require(
            abs(expected_overall - report["overall_score"]) <= 1,
            f"overall_score should match the weighted average (expected about {expected_overall}).",
            errors,
        )

    if args.markdown:
        markdown_path = Path(args.markdown).resolve()
        require(markdown_path.exists(), f"Markdown file does not exist: {markdown_path}", errors)

    if errors:
        print("Validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Validation passed: {report_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
