# AI-First Report Card Scoring Rubric

This rubric defines how to score a repository from an AI-first-management perspective.

Use it to keep repeated report-card runs stable, comparable, and evidence-based.

## Scoring Principles

- score the repository state, not the amount of effort spent on it
- prefer direct evidence from the repo over retrospective explanations
- use the same `0-100` scale everywhere
- keep higher scores better for every dimension
- lower confidence when evidence is missing, stale, or inconsistent
- use prior reports for trend and delta, but never let old reports override current evidence

## Score Bands

| Band | Range | Meaning |
| --- | --- | --- |
| Excellent | 90-100 | Strong structural shape, low immediate friction, and controlled risk |
| Strong | 75-89 | Good operating condition with manageable weaknesses |
| Workable | 60-74 | Serviceable, but meaningful structural drag remains |
| Fragile | 40-59 | Important weaknesses are actively increasing change risk |
| Critical | 0-39 | Structural instability or low trust makes future AI change risky |

## Confidence Scale

| Confidence | Meaning |
| --- | --- |
| 0.85-1.00 | Multiple direct sources agree; checks and repo scan support the conclusion |
| 0.65-0.84 | Direct evidence exists, but some parts remain inferred or lightly sampled |
| 0.40-0.64 | Evidence is partial, stale, or mostly indirect |
| 0.00-0.39 | Too little evidence to trust the score strongly |

## Trend Rules

Use only these values:

- `improving`: current state is measurably better than the prior report
- `stable`: no meaningful directional change
- `declining`: state is measurably worse than the prior report
- `unknown`: no reliable prior comparison
- `new`: first measured condition or newly introduced subsystem

Use `unknown` rather than inventing direction when prior data is missing or incomparable.

## Overall Score Calculation

Calculate the overall score as a weighted average of the dimension scores.

Default weights:

| Dimension | Weight |
| --- | ---: |
| Codebase Health | 0.14 |
| AI-First Readiness | 0.14 |
| Structural Optimization | 0.12 |
| Maintainability | 0.10 |
| Context Quality | 0.10 |
| Verification Confidence | 0.10 |
| Architecture Clarity | 0.10 |
| Operational Risk | 0.08 |
| Improvement Since Last Review | 0.06 |
| Maintenance Momentum | 0.06 |

If no previous report exists:

- set `improvement_since_last_review.score` to `50`
- set its trend to `unknown`
- keep confidence low
- exclude that dimension from the weighted average denominator

## Evidence Hierarchy

Prefer evidence in this order:

1. direct repo structure and code shape
2. verification artifacts or runnable checks
3. `.agents/` memory files
4. prior report-card history
5. operator notes or manual narrative

Do not let maintenance logs outweigh direct code evidence.

## Dimension Definitions

## Codebase Health

What it measures:
Current structural fitness and immediate risk of routine change.

Primary evidence:

- large-file hotspots
- mixed-responsibility modules
- obvious dead zones or broken seams
- baseline check outcomes

High score signals:

- no dominant emergency hotspots
- routine changes look locally containable
- no obvious repository-level structural distress

Low score signals:

- critical hotspots dominate the repo
- failures or breakage signals are unresolved
- major areas are hard to summarize safely

Default next action:
Stabilize the highest-risk hotspot before broader optimization.

## AI-First Readiness

What it measures:
How well a fresh AI agent can navigate, summarize, and safely modify the repo.

Primary evidence:

- naming clarity
- boundary clarity
- presence of repo maps and memory files
- patch-friendly file shape

High score signals:

- responsibilities are easy to infer
- navigation support exists and stays current
- AI can find entry points and safe edit zones quickly

Low score signals:

- giant mixed files dominate edits
- naming is vague or historical
- repo memory is missing, stale, or misleading

Default next action:
Improve navigation, entry points, and file boundaries around the heaviest change paths.

## Structural Optimization

What it measures:
How much the current structure reflects deliberate optimization rather than accumulated patch layering.

Primary evidence:

- duplication across modules
- outdated boundaries
- repeated orchestration patterns
- signs that architecture no longer fits product flow

High score signals:

- responsibilities align with product behavior
- duplication is limited and intentional
- current abstractions reduce rather than create friction

Low score signals:

- obvious duplication or workaround layers remain
- architectural seams reflect old product assumptions
- repeated edits land in the same overloaded modules

Default next action:
Target one repeated structural friction point and redesign that seam deliberately.

## Maintainability

What it measures:
How safely a maintainer can understand, edit, and verify changes over time.

Primary evidence:

- module size and readability
- local reasoning cost
- change isolation
- reuse versus incidental complexity

High score signals:

- common edits stay local
- modules have one dominant responsibility
- maintenance paths are understandable without archaeology

Low score signals:

- changes cascade across unrelated modules
- local edits require excessive historical context
- fragile helpers or hidden side effects dominate

Default next action:
Reduce change blast radius in the most frequently touched path.

## Context Quality

What it measures:
The quality of repo-facing context available to humans and AI agents.

Primary evidence:

- `.agents/` file coverage
- freshness of repo notes
- context noise, stale docs, backups, and contradictory guidance

High score signals:

- memory files exist and are useful
- navigation notes match current repo shape
- context noise is limited

Low score signals:

- stale notes compete with current reality
- missing memory files force rediscovery
- backup and scratch artifacts create ambiguity

Default next action:
Refresh or prune the highest-noise context source before adding new guidance.

## Verification Confidence

What it measures:
How much confidence the repo offers that changes can be checked and trusted.

Primary evidence:

- automated tests
- build scripts
- smoke checks
- lint or type checks
- evidence that key flows are actually exercised

High score signals:

- critical flows have automated coverage
- builds and checks are discoverable and current
- important changes can be validated without improvisation

Low score signals:

- checks are absent, narrow, or stale
- build scripts exist but do not cover critical flows
- validation depends on tribal knowledge

Default next action:
Add or formalize one verification path for the most business-critical flow.

## Architecture Clarity

What it measures:
How clearly the repo communicates its major components, boundaries, and control flow.

Primary evidence:

- module boundaries
- orchestration versus domain logic separation
- entry-point clarity
- presence of accidental hub files

High score signals:

- the system is easy to explain in layers or subsystems
- files and folders reflect real responsibilities
- orchestration boundaries are legible

Low score signals:

- accidental hubs control too much behavior
- routing, domain logic, and side effects are tangled
- subsystem edges are hard to trace

Default next action:
Clarify the most overloaded boundary between orchestration and domain logic.

## Operational Risk

What it measures:
How well the repo controls the risk of outages, regressions, or difficult recovery.

Interpretation note:
Higher is better. A high score means operational risk is well controlled.

Primary evidence:

- change blast radius
- release criticality of fragile modules
- rollback difficulty
- observability and smoke-check coverage

High score signals:

- failures are containable
- critical paths have verification or operational guardrails
- risky modules are few and visible

Low score signals:

- single-file or single-owner failure domains dominate
- key business flows depend on low-trust code
- breakage would be hard to detect quickly

Default next action:
Reduce the most important uncontrolled failure domain and add a smoke-check or guardrail.

## Improvement Since Last Review

What it measures:
How much the repo improved or regressed since the previous report card.

Primary evidence:

- prior report-card deltas
- resolved versus unresolved hotspots
- changed scores that can be tied to direct repo evidence

High score signals:

- meaningful hotspots were reduced
- context quality improved in durable ways
- verification confidence increased with real checks

Low score signals:

- same structural concerns persist without movement
- scores declined in major dimensions
- maintenance effort did not translate into repo improvement

Default next action:
Choose one measurable structural improvement and make it visible in the next report.

## Maintenance Momentum

What it measures:
Whether the repo shows disciplined forward motion in AI-first upkeep.

Primary evidence:

- maintenance log cadence
- follow-through on prior next actions
- recency of intentional structural work

High score signals:

- maintenance cadence is recent and purposeful
- prior recommendations turned into observable improvements
- the repo is not drifting unattended

Low score signals:

- logs are stale or absent
- recommended work repeats without completion
- maintenance is sporadic and disconnected from outcomes

Default next action:
Re-establish a short, visible cadence around one next structural target.

## Recommended Scoring Sequence

1. collect direct repo evidence
2. read `.agents/` memory and prior reports
3. score each dimension
4. assign confidence based on evidence quality
5. assign trend from prior comparison
6. compute the weighted overall score
7. extract top strengths, top risks, and management priorities

