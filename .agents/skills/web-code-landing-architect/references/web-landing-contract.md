# Web Code Landing blueprint contract

## Required document set

A multi-Landing batch should contain:

1. A `X.0` master blueprint with scope, source hierarchy, verified baseline, target state, dependency graph, Landing index, global gates, non-goals, risks, and handoff rules.
2. A requirement coverage ledger. It may be a master section or a sibling document when the registry is large.
3. One sibling document per implementation Landing.
4. A final acceptance and omissions audit. It may share the coverage-ledger document.

Do not create empty documents merely to satisfy this shape. Combine small ledgers with the master plan and split only when a document has a distinct review purpose.

## Frontmatter

Use this shape for Obsidian Markdown:

```yaml
---
project: <project>
document_type: landing-blueprint
status: proposed
generation: X.0
document_id: X.Y
revision: 1.0
parent_id: X.0
landing_id: L<n>
milestone: <milestone>
updated: YYYY-MM-DD
depends_on:
  - "[[document-name]]"
source_baselines:
  - "[[approved-source]]"
---
```

The master uses `document_type: code-landing-master` and `document_id: X.0`. A ledger uses `document_type: landing-coverage-ledger`.

## Master blueprint sections

The master blueprint must include:

- objective and authorization boundary;
- approved sources and precedence;
- current-state fact table with evidence labels;
- target state and non-goals;
- architecture invariants;
- Landing dependency graph;
- Landing index with primary result, prerequisites, and exit signal;
- global file ownership and naming rules;
- global quality, security, accessibility, and deployment gates;
- external prerequisites and user-operated steps;
- risk, compatibility, and rollback strategy;
- execution and handoff protocol.

## Per-Landing fixed contract

Every implementation Landing must contain all sections below.

### 1. Covered requirements

List requirement IDs and exact source sections. Add reverse links to the coverage ledger.

### 2. Observable result

State one primary outcome that a reviewer can see or measure after the Landing. Avoid activity-only goals such as "configure tools."

### 3. Non-goals

Name adjacent work excluded from this Landing. This prevents later milestones from entering through a small infrastructure task.

### 4. Preconditions and probes

List prerequisite Landings, required accounts/credentials, current-state checks, and abort conditions. Unverified behavior belongs in a probe before implementation.

### 5. Ownership change

Explain which module becomes responsible for the behavior and what previous owner or ad-hoc path is removed. For a new repository, state the boundary being created.

### 6. File and symbol construction list

Use a table with:

| Action | Path | Symbol or section | Required change | Must not change |
|---|---|---|---|---|

Classify action as `new`, `modify`, `generate`, `move`, or `delete`. Generated files must name their generating command. Keep paths repository-relative in the document; record the absolute repository root once in the master.

### 7. API, data, and configuration contracts

Specify public functions, component props, route contracts, schemas, environment variables, script names, exit codes, cache behavior, and error semantics. Include before/after call chains when ownership changes.

### 8. Foundation and power-on

Name every new foundation and its first consumer. If the first consumer is in another Landing, state the dependency and explain why the temporary unused state is safe. Prefer putting them together.

### 9. Compatibility and migration

State `none` when no compatibility is needed. Otherwise include evidence, duration, telemetry or validation, rollback, owner, expiry condition, and removal Landing. For URL/schema/data changes, specify redirects or migration order.

### 10. Automated validation

List exact commands, new/modified tests, assertions, negative tests, and expected exit status. A command name without its proof obligation is insufficient.

### 11. Diagnostics and observability

Describe errors, logs, version/build information, traces, or health signals needed to diagnose failure. Never require secrets or personal data in logs.

### 12. Manual acceptance

Use concrete steps and expected observations, including viewport/browser/accessibility checks when applicable. Identify evidence to retain, such as a screenshot, preview URL, or CI run.

### 13. Performance and accessibility

State affected budgets and checks or explain why the Landing cannot affect them. Do not claim field-performance compliance from a local laboratory test.

### 14. Rollback

Give the code/config/data rollback unit, preconditions, and proof that the prior state is still viable. External deployment rollback must name the platform action but must not assume authorization.

### 15. Completion gate

Provide a checklist that must all be true before the Landing can merge. The repository must build and the Landing's own tests must pass at this point.

### 16. Next-Landing contract

List artifacts and guarantees exported to the next Landing. Do not rely on undocumented knowledge.

## Requirement coverage ledger

Use one row per atomic requirement:

| Requirement ID | Source | Statement | Priority | Landing | Validation evidence | Status |
|---|---|---|---|---|---|---|

Allowed initial statuses: `planned`, `blocked`, `out-of-scope`. `out-of-scope` requires a reason and target milestone. On implementation, move through `in-progress`, `verified`, or `failed`.

Add an omissions audit for:

- unmapped requirements;
- Landings without source authority;
- foundation without consumer;
- compatibility without removal;
- tests without owning behavior;
- external actions without explicit operator/permission;
- conflicting paths, names, versions, scripts, and route contracts.

## Atomicity test

Split a Landing when two or more answers are yes:

- Does it have more than one primary observable result?
- Does it cross application, data, CI, and deployment boundaries simultaneously?
- Would rollback require unrelated actions?
- Can half of it merge safely and provide value?
- Does it require different reviewers or external permissions?
- Is the file list too broad to explain symbol by symbol?

Merging adjacent work is acceptable when separating foundation from its first consumer would create dead code or an untestable state.
