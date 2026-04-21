# AI-First Report Card

`ai-first-report-card` is a standalone skill bundle for assessing the structural condition of a codebase from an AI-first perspective and packaging that assessment into management-ready outputs.

It is intentionally separate from `ai-first-maintenance`. Maintenance decides what to work on next and records maintenance progress. Report Card evaluates the repository as it exists now, scores it against a repeatable rubric, and produces a stable JSON plus Markdown report for leadership review and dashboards.

`ai-first-report-card` is a strong final name for this bundle. If you later need a broader portfolio label, `ai-first-codebase-report-card` is a reasonable alias, but the shorter default is clearer and easier to invoke.

## What It Produces

- a human-readable Markdown report for leadership review
- a machine-readable JSON report with a stable schema for dashboards
- repeatable history files so score and trend changes can be tracked over time

## How It Differs From Maintenance

| Area | `ai-first-maintenance` | `ai-first-report-card` |
| --- | --- | --- |
| Primary job | Choose and perform the next maintenance action | Assess and score the current codebase condition |
| Core audience | Operators and maintainers | Management, portfolio reviewers, dashboards |
| Main artifact | Maintenance log entry | Markdown report plus JSON report |
| Time horizon | Next task / next stage | Current state, risk profile, and trend over time |
| Use of maintenance log | Source of workflow continuity | One evidence source among several |

## Bundle Contents

- `SKILL.md`: agent workflow and output rules
- `references/scoring-rubric.md`: explicit scoring model and dimension definitions
- `templates/report-card.md`: management-facing Markdown template
- `templates/report-card.schema.json`: stable JSON schema for dashboard ingestion
- `scripts/collect_repo_signals.py`: dependency-light repo evidence snapshot
- `scripts/init_report_card.py`: initialize a timestamped report envelope and stable output paths
- `scripts/render_report_card.py`: render Markdown from JSON so both outputs stay aligned
- `scripts/validate_report_card.py`: validate report structure and scoring contract
- `samples/`: example Markdown and JSON outputs

## Scoring Dimensions

The bundle scores the repo across these dimensions:

- Codebase Health
- AI-First Readiness
- Structural Optimization
- Maintainability
- Context Quality
- Verification Confidence
- Architecture Clarity
- Operational Risk
- Improvement Since Last Review
- Maintenance Momentum

Every dimension includes:

- score
- confidence
- trend
- evidence
- risks
- recommended next action

## Default Output Layout

When used against a target repository, write outputs to:

```text
.agents/
  report-cards/
    latest/
      report-card.json
      report-card.md
    history/
      report-card-YYYYMMDDTHHMMSSZ.json
      report-card-YYYYMMDDTHHMMSSZ.md
```

This gives dashboards a stable `latest` path while preserving history for trend analysis.

## Install

Copy the folder into your skill directory, typically:

```text
$CODEX_HOME/skills/ai-first-report-card
```

If `CODEX_HOME` is unset, place it under:

```text
~/.codex/skills/ai-first-report-card
```

You can also keep the bundle in a standalone repo or workspace and reference it directly when invoking the skill.

## Use

Invoke the skill with a request like:

```text
Use $ai-first-report-card to assess this repository and generate a management-ready report card.
```

Recommended execution flow:

1. Run `scripts/collect_repo_signals.py` to capture a direct repo snapshot.
2. Run `scripts/init_report_card.py` to create the report envelope and output paths.
3. Populate the JSON report using the rubric and direct repo evidence.
4. Run `scripts/validate_report_card.py` on the completed JSON.
5. Run `scripts/render_report_card.py` to produce the Markdown report from the final JSON.

## Output Examples

- Example Markdown report: [`samples/sample-report-card.md`](samples/sample-report-card.md)
- Example JSON report: [`samples/sample-report-card.json`](samples/sample-report-card.json)

## Design Principles

- separate from maintenance execution
- evidence-based over narrative-heavy
- stable JSON for dashboards
- explicit rubric with reusable scoring rules
- repeated-run friendly for trend tracking
- aligned with the AI-first-maintenance worldview without being a maintenance skill

