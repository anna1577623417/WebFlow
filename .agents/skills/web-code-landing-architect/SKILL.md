---
name: web-code-landing-architect
description: Convert approved web requirements, architecture documents, ADRs, and verified repository facts into phased, atomic, file-level Code Landing blueprints with requirement coverage, test gates, rollback, and handoff contracts. Use for website or full-stack web project task decomposition, implementation planning, infrastructure bootstrapping plans, design-to-code landing plans, migration plans, or auditing an existing multi-file blueprint before coding. Do not use for a one-line code edit or for implementation when the user only requested a plan.
---

# Web Code Landing Architect

## Purpose

Produce an executable change contract from the repository's verified current state to an approved target state. Every Landing must be small enough to implement and review independently, leave the repository runnable, and carry its own validation and rollback evidence.

## Mandatory references

Read both files before drafting a blueprint:

- [references/web-landing-contract.md](references/web-landing-contract.md) for the fixed document set, requirement ledger, and per-Landing contract.
- [references/web-quality-gates.md](references/web-quality-gates.md) for Web-specific architecture, security, accessibility, performance, CI, and deployment checks.

When the task is a review rather than creation, use the same references as an audit checklist.

## Operating rules

1. Treat design documents as intent and repository contents as implementation facts. Never invent existing files, symbols, routes, scripts, infrastructure, or test results.
2. Label facts as `verified`, `design-baseline`, `assumption`, or `user-decision`. Convert material assumptions into L0 probes or explicit decisions before dependent implementation.
3. Apply source precedence: accepted ADRs, approved requirements, approved system/specialty designs, existing blueprints, task notes, chat shorthand. Report conflicts instead of silently choosing.
4. Keep one primary observable result per Landing. If a Landing crosses several boundaries or cannot be reviewed and rolled back coherently, split it.
5. Use foundation-to-power-on pairing. A new abstraction, provider, schema, component system, test harness, or deployment config must identify its first real consumer and the Landing that activates it.
6. Replacement is the default. Compatibility layers, dual paths, flags, aliases, or migrations are exceptions and require evidence, an owner, an expiry condition, and a removal Landing. Never add silent fallback or permanent dual write.
7. Include tests and diagnostics in the same Landing as the behavior they prove. Do not defer security, error handling, accessibility, or rollback to a vague later task.
8. Do not implement code merely because a blueprint was requested. Implementation begins only when the user authorizes it, and then proceeds one accepted Landing at a time.

## Workflow

### 1. Establish the batch contract

Identify:

- target repository and writable scope;
- approved source documents and their status;
- requested milestone or outcome;
- explicit non-goals;
- document generation number and naming convention;
- whether the request authorizes documentation only or code changes too.

For an Obsidian document batch, use one shared generation. Name the batch root `X.0` and sibling documents `X.1`, `X.2`, and so on. Keep each document's `generation`, `document_id`, `revision`, `parent_id`, and dependencies explicit.

### 2. Audit the current repository

Inspect the actual root, Git state, package manifest, lockfile, runtime versions, framework config, routes, source boundaries, environment examples, tests, CI, deployment config, and local agent rules. Record absent items explicitly.

Do not design from filenames alone. For an existing application, inspect relevant symbols, imports, call chains, config resolution, server/client boundaries, and tests. For an empty repository, record that no application baseline exists and make bootstrapping an explicit Landing.

### 3. Build the requirement registry

Extract atomic requirements from all approved sources. Preserve source IDs where available. Create `DISCOVERY-*` IDs only for gaps revealed by repository inspection. Every requirement must have:

- source document and section;
- requirement statement;
- priority or milestone;
- target Landing;
- validation evidence;
- final status.

Do not use paragraph-level summaries as a substitute for atomic requirements.

### 4. Split Landings by dependency and observable outcome

Order Landings by real dependency, normally:

```text
L0 facts/probes
→ project/runtime foundation
→ static quality and test harness
→ application shell or first consumer
→ browser/integration proof
→ CI/deployment activation
→ final acceptance and omissions audit
```

This sequence is guidance, not a mandatory shape. Data, authentication, migrations, caching, content, and UI work may require different Landings. Keep future milestones out of the current batch unless they are necessary compatibility boundaries.

### 5. Write file-level change contracts

For each Landing, use the complete contract in `references/web-landing-contract.md`. Specify exact paths, symbols, ownership changes, commands, expected outputs, negative checks, manual acceptance, and rollback. Distinguish new, modified, generated, moved, and deleted files.

Use target-state names only after checking for collisions and existing conventions. Generated output and lockfiles must identify the command that owns them; do not hand-design their contents.

### 6. Apply Web quality gates

Read `references/web-quality-gates.md` and select every applicable gate. At minimum consider:

- routing and rendering mode;
- React Server/Client Component boundary;
- environment and secret exposure;
- input validation, authentication, authorization, and data policy;
- network failure, timeout, retry, and caching semantics;
- responsive behavior and accessibility;
- metadata, robots, sitemap, and private-route exclusion;
- unit, integration, browser, and build evidence;
- CI, preview, production, monitoring, and rollback.

Mark non-applicable gates with a reason. Never omit them silently.

### 7. Run bidirectional coverage and drift audits

Confirm:

- every atomic requirement maps to at least one Landing and one acceptance signal;
- every Landing maps back to approved requirements or a documented discovery;
- each foundation has a first consumer;
- each compatibility mechanism has an exit;
- exact file paths are consistent across the master plan and Landing documents;
- no later Landing is needed merely to make an earlier one build or pass its own tests;
- no dependency, service, permission, route, schema, or milestone was added without authority.

### 8. Validate and hand off

Run:

```powershell
python scripts/validate_blueprint.py <blueprint-directory> --generation <X.0>
```

Resolve structural errors before delivery. Report warnings that require user judgment. Hand off the document paths, execution order, external prerequisites, and the first Landing that is ready to implement.

## When to stop

Pause implementation planning and request a design/ADR decision when any of these would materially change the approved system:

- a new framework, database, auth model, hosting provider, content type, role, or major dependency;
- a schema or public URL change without migration/redirect policy;
- widened permissions or client exposure of a server-only capability;
- a destructive data operation without backup and recovery evidence;
- contradictory accepted sources that change scope or architecture.

Do not stop for minor naming choices that can be resolved from existing conventions and recorded as an assumption.
