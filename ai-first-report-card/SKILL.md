---
name: ai-first-report-card
description: Assess and report the structural condition of a codebase from an AI-first-maintenance worldview for management review. Use when Codex needs to inspect a repository plus its .agents memory files, score health/readiness/optimization/risk with explicit evidence, and produce a stable Markdown and JSON report card for dashboards, recurring reviews, executive review, or trend tracking. Do not use this skill to perform maintenance work itself.
---

# AI-First Report Card

This skill produces a management-facing codebase report card that reflects the AI-first-maintenance worldview without joining the maintenance workflow.

Use it to answer: "How healthy is this codebase for future AI-assisted change, what risks matter now, and is it getting better or worse?"

## Core Position

- keep this skill separate from maintenance execution
- treat `.agents/ai-first-maintenance-log.md` as one evidence source, not the only source
- prefer direct repo evidence over retrospective narrative
- produce a stable JSON contract first, then produce Markdown from the same facts
- write for management: concise, specific, evidence-backed, and trend-aware

## Mandatory Workflow

When this skill is invoked:

1. locate the repo root
2. set the reporting root to `.agents/report-cards/` unless the user explicitly requests another location
3. locate the latest prior report in this order:
   - `.agents/report-cards/latest/report-card.json`
   - newest file under `.agents/report-cards/history/`
4. read the rubric at `references/scoring-rubric.md`
5. read repo memory and navigation sources if present:
   - `.agents/ai-first-maintenance-log.md`
   - `.agents/last-session.md`
   - `.agents/decisions.md`
   - `.agents/nav.md`
   - `.agents/ambiguities.md`
6. gather repo evidence:
   - folder shape
   - large-file pressure
   - context-noise signals
   - test/build/smoke-check signals
   - architecture boundaries and mixed-responsibility hotspots
7. if useful, run `scripts/collect_repo_signals.py` against the repo and use its output as one evidence source
8. initialize a report skeleton with `scripts/init_report_card.py` when starting a fresh run or when a stable output envelope is needed
9. score all dimensions using the rubric
10. compare against the most recent prior report if available
11. write the JSON report
12. validate it with `scripts/validate_report_card.py`
13. render or update the Markdown report using `templates/report-card.md` or `scripts/render_report_card.py`

## Evidence Rules

- cite specific files, folders, scripts, checks, or prior reports
- avoid claims that are supported only by broad impressions
- include at least one evidence item for every dimension
- include at least two evidence items when the repo offers them without excessive effort
- keep evidence statements factual; move interpretation into impact and risk fields
- lower confidence when evidence is indirect, missing, stale, or contradictory

## Scoring Rules

- use a `0-100` score for every dimension
- use a `0.00-1.00` confidence value for every dimension
- use trend values from this fixed set:
  - `improving`
  - `stable`
  - `declining`
  - `unknown`
  - `new`
- keep higher scores better across every dimension, including `operational_risk`
- for `operational_risk`, a high score means risk is well controlled and operational exposure is low
- if there is no prior report, set `improvement_since_last_review.trend` to `unknown`, use low confidence, and exclude that dimension from the overall weighted average

## Output Contract

Always produce both outputs:

- `.agents/report-cards/latest/report-card.json`
- `.agents/report-cards/latest/report-card.md`

Also preserve a timestamped history copy for trend tracking:

- `.agents/report-cards/history/report-card-YYYYMMDDTHHMMSSZ.json`
- `.agents/report-cards/history/report-card-YYYYMMDDTHHMMSSZ.md`

Keep the JSON shape stable and dashboard-friendly:

- do not rename dimension ids casually
- do not switch score scales
- do not replace enums with prose
- keep machine-readable objects explicit even when Markdown shortens them

## Management Emphasis

Prioritize outputs that let leadership answer:

- is the repo safer or riskier than last review
- where will AI maintenance compound well and where will it stall
- what are the top structural risks
- what should be funded or prioritized next
- how much confidence should management place in the score

## Non-Goals

- do not perform maintenance unless the user separately asks for it
- do not turn the report into a maintenance diary
- do not hide uncertainty behind polished prose
- do not inflate scores because work happened; score the repo state, not the effort

