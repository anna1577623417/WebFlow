# Web-specific quality gates

Apply the relevant sections to every blueprint. Mark a section `not applicable` with a reason rather than omitting it.

## Runtime, framework, and dependency baseline

- Pin the approved runtime and package manager in machine-readable project metadata.
- Commit exactly one authoritative lockfile and use frozen installation in CI.
- Add dependencies only in the Landing that first consumes them; record the approved purpose and package boundary.
- Verify framework, runtime, and hosting compatibility from approved sources when versions are current-sensitive.
- Keep generated framework files owned by their generator; describe controlled edits separately.

## Routing and rendering

- List added or changed routes, layouts, metadata, loading, error, not-found, route handlers, redirects, and middleware/proxy behavior.
- State static, dynamic, revalidated, or client rendering intentionally for each affected route.
- For private or preview routes, prove exclusion from static output, shared caches, sitemap, feeds, and public search.
- Preserve stable public URLs or supply redirect and canonical policy.

## Server and client boundary

- Default to server-rendered components where interaction does not require a client boundary.
- Mark each client entry point and why browser state/effects are required.
- Never import server-only modules, secrets, filesystem access, database administration, or privileged SDKs into client graphs.
- Keep serialized props minimal, non-secret, deterministic, and compatible with the framework boundary.

## Configuration and secrets

- Define every environment variable's owner, scope, required environments, validation, example value, and failure behavior.
- Treat public-prefixed variables as visible to anyone.
- Keep real secrets out of source, fixtures, logs, screenshots, and example files.
- Fail clearly at the earliest safe boundary; do not silently substitute production-critical configuration.

## Input, auth, and data policy

- Validate untrusted route params, queries, forms, files, Markdown/frontmatter, API payloads, and environment values at the boundary.
- Distinguish authentication from authorization. Frontend hiding is never authorization.
- For database or storage work, include migrations, constraints, row/object policy tests, generated types, backup, rollout order, and recovery.
- Avoid long-lived dual writes. If a transition is required, define reconciliation and removal.
- Make error messages useful without leaking paths, SQL, secrets, user existence, or private content.

## Network, caching, and failure behavior

- Define timeouts, retry limits, idempotency, deduplication, cancellation, and user-visible errors for external requests.
- State cache key, lifetime, invalidation owner, stale behavior, and privacy class.
- Do not cache user-specific or Owner content in shared/public caches.
- Validate webhooks and asynchronous callbacks for origin/signature, replay, and duplicate delivery when applicable.

## Content and SEO

- Validate slugs, frontmatter/schema, duplicate identifiers, links, media references, and unsafe markup at build or publish time.
- State Markdown/HTML sanitization and executable-content policy.
- Define title, description, canonical, Open Graph, robots, and sitemap behavior for public routes.
- Keep draft, preview, admin, private, and Owner content out of public discovery artifacts.

## UI, responsive behavior, and accessibility

- Specify loading, empty, error, disabled, success, overflow, and reduced-motion states.
- Check keyboard order, visible focus, semantic headings/landmarks, labels, error announcements, contrast, zoom, and touch target behavior.
- Test representative widths chosen by the approved design; do not use device-name claims as a substitute for viewport evidence.
- Preserve media aspect ratio and prevent horizontal overflow.

## Testing

- Static: formatting, lint, TypeScript, server/client boundary, and build.
- Unit: pure schemas, configuration, sorting, state machines, and utilities.
- Component: interaction and accessible state, not implementation details.
- Integration: adapters, content compilation, route handlers, server actions, database mapping, and policy boundaries.
- Browser/E2E: critical user paths, navigation, error pages, metadata/discovery, and permission failures.
- Manual: content truthfulness, responsive layout, keyboard use, external links/media, and preview inspection.
- Tests must be deterministic, use synthetic private data, and retain useful failure artifacts without secrets.

## CI and deployment

- State trigger, job permissions, runtime, package-manager setup, cache key, frozen install, command order, artifacts, and cancellation behavior.
- A Preview deployment is not proven until its URL and commit identity are observable and a smoke check passes.
- Separate preview and production environment variables and data services.
- External GitHub/Vercel/domain actions require explicit user authorization or a named manual operator step.
- Define production smoke tests, monitoring signals, previous-good deployment, and rollback rehearsal.

## Performance and observability

- Set budgets for assets, JavaScript, images, fonts, and critical route behavior where the Landing can affect them.
- Use laboratory tests for regression and field data for real-user targets; label the evidence correctly.
- Expose a minimal health/version signal if required by the design, without revealing secrets or internal topology.
- Prefer structured, actionable errors; remove ad-hoc debug logging before merge.

## Documentation and handoff

- Keep installation, development, validation, build, preview, deployment, environment, and recovery instructions synchronized with actual scripts.
- Record ADR-required changes before implementation.
- Include exact file paths and exported symbols so the next agent does not need to reverse-engineer intent.
- Record known limitations explicitly; do not hide failed gates behind TODO comments.
