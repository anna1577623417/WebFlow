# Leon CMS

Leon CMS is the application foundation for a long-lived personal portfolio and technical publishing site. The current M0 milestone establishes the reproducible Next.js shell, quality gates, browser acceptance, and delivery contract. It intentionally excludes portfolio content, authentication, a database, and a CMS.

## Requirements

- Git
- Node.js `24.14.1` (also declared in `.node-version`)
- pnpm `10.33.0`, supplied by Corepack or an equivalent installation (also declared in `package.json`)

## Clean setup

```powershell
git clone <repository-url> Leon-CMS
Set-Location -LiteralPath '.\Leon-CMS'
node --version
pnpm --version
pnpm install --frozen-lockfile
Copy-Item -LiteralPath '.env.example' -Destination '.env.local'
```

The repository currently has no remote. Replace `<repository-url>` only after the operator has created and authorized the target repository. `.env.local` is optional for local M0 work and is ignored by Git.

If `pnpm` is unavailable, use Corepack without modifying the protected Node.js installation directory: replace each `pnpm ...` command with `corepack pnpm ...`. Running `corepack enable` on Windows may require an administrator terminal because it installs shims beside Node.js.

## Environment contract

| Variable                | Required | Purpose                                                          |
| ----------------------- | -------- | ---------------------------------------------------------------- |
| `SITE_URL`              | No       | Public canonical base URL, including `http://` or `https://`     |
| `VERCEL_URL`            | No       | Vercel-provided deployment host without a protocol               |
| `VERCEL_GIT_COMMIT_SHA` | No       | Vercel-provided Git commit used for non-sensitive build identity |

Do not put secrets in `.env.example` or expose secrets through `NEXT_PUBLIC_*`. M0 needs no database, authentication, or third-party service credentials.

## Develop and validate

```powershell
pnpm dev
```

Open `http://localhost:3000`. Before committing, run the single repository gate:

```powershell
pnpm verify
```

It checks formatting, lint, TypeScript, Vitest, and a production build. For browser acceptance, install Chromium once and run the production-mode suite:

```powershell
pnpm exec playwright install chromium
pnpm test:e2e:local
```

The expected M0 paths are `/`, an unknown path returning `404`, and `/api/health`. Generated reports and browser artifacts are ignored by Git.

## Build and run

```powershell
pnpm build
pnpm start
```

The production server listens on port `3000` by default. Stop it with `Ctrl+C` when validation is complete.

## Continuous integration

`.github/workflows/ci.yml` is prepared for pull requests and pushes to `main`. It uses the pinned Node/pnpm contract, a frozen install, `pnpm verify`, and Chromium acceptance. GitHub Actions are fixed to reviewed full commit SHAs and the workflow has read-only repository permission.

The workflow is locally prepared but not externally activated because this repository has no GitHub remote. An authorized operator must create/connect the repository and retain the first successful and intentional failure runs as evidence.

## Vercel Preview

Vercel is the planned Preview host, but no project or deployment is currently connected. Follow [`docs/08-runbooks/deployment.md`](docs/08-runbooks/deployment.md) only after the repository owner authorizes the target GitHub repository and Vercel team/project.

## Troubleshooting

- If `Set-Location` is not recognized, the terminal is Command Prompt; use `cd /d F:\path\to\repo` or open PowerShell.
- If the registry is slow, wait for the command to finish and confirm that the prompt returns. Do not hand-edit `pnpm-lock.yaml`.
- If Chromium is missing, rerun `pnpm exec playwright install chromium`.
- If port `3000` is occupied, stop the previous local server before running browser acceptance.
- `.gitattributes` keeps tracked source files on LF so Windows clones pass the same formatting gate as CI.
- If a Vercel Preview shows commit `development`, check the Git integration and Vercel system-environment-variable setting before accepting the deployment.

## Repository layout

See [`DIRECTORY_LAYOUT.md`](DIRECTORY_LAYOUT.md) for ownership boundaries. Delivery and recovery instructions live in [`docs/08-runbooks/deployment.md`](docs/08-runbooks/deployment.md).
