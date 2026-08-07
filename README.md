# Leon CMS

L1 provides the reproducible Next.js application foundation only. It does not yet include business content, CMS, authentication, tests, or deployment configuration.

## Requirements

- Node.js 24.x
- pnpm 10.33.0

## Local commands

```powershell
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Open `http://localhost:3000` after `pnpm dev`. L2 will add the unified quality scripts; L5 will add delivery and deployment guidance.
