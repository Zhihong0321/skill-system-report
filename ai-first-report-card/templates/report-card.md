# AI-First Report Card: {{repository.name}}

- Review Date: {{review_period.review_date}}
- Report ID: {{report_id}}
- Overall Score: {{overall_score}} / 100
- Overall Confidence: {{overall_confidence}}
- Overall Trend: {{overall_trend}}
- Previous Report: {{review_period.previous_report_id}}

## Executive Summary

**{{executive_summary.headline}}**

{{executive_summary.summary}}

## Top Strengths

{{#top_strengths}}
- {{dimension}}: {{statement}} Evidence: {{evidence_summary}}
{{/top_strengths}}

## Top Risks

{{#top_risks}}
- {{dimension}} ({{severity}}): {{statement}} Business impact: {{business_impact}} Recommended response: {{recommended_response}}
{{/top_risks}}

## Management Priorities

{{#management_priorities}}
1. {{title}}: {{why_now}} Owner: {{recommended_owner}} Horizon: {{target_horizon}} Expected score lift: {{expected_score_lift}}
{{/management_priorities}}

## Scorecard

| Dimension | Score | Confidence | Trend | Next Action |
| --- | ---: | ---: | --- | --- |
| Codebase Health | {{dimensions.codebase_health.score}} | {{dimensions.codebase_health.confidence}} | {{dimensions.codebase_health.trend}} | {{dimensions.codebase_health.recommended_next_action.summary}} |
| AI-First Readiness | {{dimensions.ai_first_readiness.score}} | {{dimensions.ai_first_readiness.confidence}} | {{dimensions.ai_first_readiness.trend}} | {{dimensions.ai_first_readiness.recommended_next_action.summary}} |
| Structural Optimization | {{dimensions.structural_optimization.score}} | {{dimensions.structural_optimization.confidence}} | {{dimensions.structural_optimization.trend}} | {{dimensions.structural_optimization.recommended_next_action.summary}} |
| Maintainability | {{dimensions.maintainability.score}} | {{dimensions.maintainability.confidence}} | {{dimensions.maintainability.trend}} | {{dimensions.maintainability.recommended_next_action.summary}} |
| Context Quality | {{dimensions.context_quality.score}} | {{dimensions.context_quality.confidence}} | {{dimensions.context_quality.trend}} | {{dimensions.context_quality.recommended_next_action.summary}} |
| Verification Confidence | {{dimensions.verification_confidence.score}} | {{dimensions.verification_confidence.confidence}} | {{dimensions.verification_confidence.trend}} | {{dimensions.verification_confidence.recommended_next_action.summary}} |
| Architecture Clarity | {{dimensions.architecture_clarity.score}} | {{dimensions.architecture_clarity.confidence}} | {{dimensions.architecture_clarity.trend}} | {{dimensions.architecture_clarity.recommended_next_action.summary}} |
| Operational Risk | {{dimensions.operational_risk.score}} | {{dimensions.operational_risk.confidence}} | {{dimensions.operational_risk.trend}} | {{dimensions.operational_risk.recommended_next_action.summary}} |
| Improvement Since Last Review | {{dimensions.improvement_since_last_review.score}} | {{dimensions.improvement_since_last_review.confidence}} | {{dimensions.improvement_since_last_review.trend}} | {{dimensions.improvement_since_last_review.recommended_next_action.summary}} |
| Maintenance Momentum | {{dimensions.maintenance_momentum.score}} | {{dimensions.maintenance_momentum.confidence}} | {{dimensions.maintenance_momentum.trend}} | {{dimensions.maintenance_momentum.recommended_next_action.summary}} |

## Improvement Delta

- Previous report found: {{comparison.previous_report_found}}
- Previous report ID: {{comparison.previous_report_id}}
- Overall score delta: {{comparison.overall_score_delta}}
- Comparison summary: {{comparison.summary}}

## Dimension Details

### Codebase Health

- Score: {{dimensions.codebase_health.score}}
- Confidence: {{dimensions.codebase_health.confidence}}
- Trend: {{dimensions.codebase_health.trend}}
Risks:
{{#dimensions.codebase_health.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.codebase_health.risks}}
- Recommended next action: {{dimensions.codebase_health.recommended_next_action.summary}}
Evidence:
{{#dimensions.codebase_health.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.codebase_health.evidence}}

### AI-First Readiness

- Score: {{dimensions.ai_first_readiness.score}}
- Confidence: {{dimensions.ai_first_readiness.confidence}}
- Trend: {{dimensions.ai_first_readiness.trend}}
Risks:
{{#dimensions.ai_first_readiness.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.ai_first_readiness.risks}}
- Recommended next action: {{dimensions.ai_first_readiness.recommended_next_action.summary}}
Evidence:
{{#dimensions.ai_first_readiness.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.ai_first_readiness.evidence}}

### Structural Optimization

- Score: {{dimensions.structural_optimization.score}}
- Confidence: {{dimensions.structural_optimization.confidence}}
- Trend: {{dimensions.structural_optimization.trend}}
Risks:
{{#dimensions.structural_optimization.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.structural_optimization.risks}}
- Recommended next action: {{dimensions.structural_optimization.recommended_next_action.summary}}
Evidence:
{{#dimensions.structural_optimization.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.structural_optimization.evidence}}

### Maintainability

- Score: {{dimensions.maintainability.score}}
- Confidence: {{dimensions.maintainability.confidence}}
- Trend: {{dimensions.maintainability.trend}}
Risks:
{{#dimensions.maintainability.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.maintainability.risks}}
- Recommended next action: {{dimensions.maintainability.recommended_next_action.summary}}
Evidence:
{{#dimensions.maintainability.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.maintainability.evidence}}

### Context Quality

- Score: {{dimensions.context_quality.score}}
- Confidence: {{dimensions.context_quality.confidence}}
- Trend: {{dimensions.context_quality.trend}}
Risks:
{{#dimensions.context_quality.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.context_quality.risks}}
- Recommended next action: {{dimensions.context_quality.recommended_next_action.summary}}
Evidence:
{{#dimensions.context_quality.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.context_quality.evidence}}

### Verification Confidence

- Score: {{dimensions.verification_confidence.score}}
- Confidence: {{dimensions.verification_confidence.confidence}}
- Trend: {{dimensions.verification_confidence.trend}}
Risks:
{{#dimensions.verification_confidence.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.verification_confidence.risks}}
- Recommended next action: {{dimensions.verification_confidence.recommended_next_action.summary}}
Evidence:
{{#dimensions.verification_confidence.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.verification_confidence.evidence}}

### Architecture Clarity

- Score: {{dimensions.architecture_clarity.score}}
- Confidence: {{dimensions.architecture_clarity.confidence}}
- Trend: {{dimensions.architecture_clarity.trend}}
Risks:
{{#dimensions.architecture_clarity.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.architecture_clarity.risks}}
- Recommended next action: {{dimensions.architecture_clarity.recommended_next_action.summary}}
Evidence:
{{#dimensions.architecture_clarity.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.architecture_clarity.evidence}}

### Operational Risk

- Score: {{dimensions.operational_risk.score}}
- Confidence: {{dimensions.operational_risk.confidence}}
- Trend: {{dimensions.operational_risk.trend}}
Risks:
{{#dimensions.operational_risk.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.operational_risk.risks}}
- Recommended next action: {{dimensions.operational_risk.recommended_next_action.summary}}
Evidence:
{{#dimensions.operational_risk.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.operational_risk.evidence}}

### Improvement Since Last Review

- Score: {{dimensions.improvement_since_last_review.score}}
- Confidence: {{dimensions.improvement_since_last_review.confidence}}
- Trend: {{dimensions.improvement_since_last_review.trend}}
Risks:
{{#dimensions.improvement_since_last_review.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.improvement_since_last_review.risks}}
- Recommended next action: {{dimensions.improvement_since_last_review.recommended_next_action.summary}}
Evidence:
{{#dimensions.improvement_since_last_review.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.improvement_since_last_review.evidence}}

### Maintenance Momentum

- Score: {{dimensions.maintenance_momentum.score}}
- Confidence: {{dimensions.maintenance_momentum.confidence}}
- Trend: {{dimensions.maintenance_momentum.trend}}
Risks:
{{#dimensions.maintenance_momentum.risks}}
- {{severity}}: {{statement}} Impact: {{business_impact}}
{{/dimensions.maintenance_momentum.risks}}
- Recommended next action: {{dimensions.maintenance_momentum.recommended_next_action.summary}}
Evidence:
{{#dimensions.maintenance_momentum.evidence}}
- [{{source_path}}] {{finding}} Impact: {{impact}} Weight: {{weight}}
{{/dimensions.maintenance_momentum.evidence}}
