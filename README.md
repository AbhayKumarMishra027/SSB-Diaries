# SSB Diaries

**Every Journey Has a Story.**

SSB Diaries is an independent platform for Indian defence aspirants to share their journeys, prepare for selection, and find their community. It has no government or military affiliation.

## Local setup

Use Node.js 24, Git, and Corepack. Corepack resolves the pnpm version pinned in the root manifest. Run commands from the repository root. Turborepo also needs the pnpm shim on PATH.

```sh
corepack enable pnpm
corepack pnpm --version
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

If Corepack cannot write to the Node installation directory on Windows, create the shim in the repository and add it to the current PowerShell session:

```powershell
New-Item -ItemType Directory -Path .corepack -Force | Out-Null
corepack enable --install-directory .corepack pnpm
$env:Path = "$(Resolve-Path .corepack);$env:Path"
```

Then repeat the verification and installation commands above.

The web app runs at http://localhost:3000. The API runs at http://localhost:4000, with its health endpoint at http://localhost:4000/api/health.

For local overrides, copy `apps/web/.env.example` to `apps/web/.env.local` and `apps/api/.env.example` to `apps/api/.env`. Set each app's `PORT` in its own file. Set `WEB_ORIGIN` in the API file to the web app's exact HTTP(S) origin. Keep secrets in ignored environment files or the deployment environment. Reserve `NEXT_PUBLIC_` for values safe to expose to the browser.

## Commands

| Command                      | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| `corepack pnpm dev`          | Start both development servers                |
| `corepack pnpm build`        | Build both apps                               |
| `corepack pnpm lint`         | Lint the apps and shared source packages      |
| `corepack pnpm type-check`   | Check TypeScript across the workspace         |
| `corepack pnpm test`         | Build the API and exercise its HTTP endpoints |
| `corepack pnpm format`       | Apply Prettier formatting                     |
| `corepack pnpm format:check` | Check formatting                              |

Start an individual app with `corepack pnpm --filter @ssb-diaries/web dev` or `corepack pnpm --filter @ssb-diaries/api dev`.

See [architecture](docs/architecture.md) for the repository structure and planned module boundaries.
