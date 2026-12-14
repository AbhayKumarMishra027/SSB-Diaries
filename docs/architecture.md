# Architecture

SSB Diaries uses a pnpm workspace and Turborepo. Next.js renders the frontend. NestJS owns API routing and business logic as a modular monolith. The web and API apps build independently.

| Directory           | Responsibility                                                           |
| ------------------- | ------------------------------------------------------------------------ |
| `apps/web`          | Next.js App Router, Tailwind, metadata, and a temporary landing page     |
| `apps/api`          | NestJS API under `/api`, with a health module and HTTP integration tests |
| `packages/ui`       | Shared React primitives, initially a semantic page heading               |
| `packages/types`    | Shared TypeScript contracts, initially the health response               |
| `packages/config`   | Shared strict TypeScript and ESLint settings                             |
| `docs`              | Product and architecture decisions                                       |
| `.github/workflows` | CI for frozen installation, formatting, lint, types, tests, and builds   |

Workspace imports use the `@ssb-diaries` namespace. The API uses the shared health contract at compile time. Next.js transpiles the shared UI source. The API uses Nest's standard HTTP error responses and validates startup configuration.

## Product direction

The platform follows an aspirant's journey from discovering entries and academies through preparing for selection and reflecting on their progress. Public profiles and stories let aspirants learn from peers, while private diaries give them space for personal reflection. The Digital SSB Centre will support individual practice and structured mock SSB sessions. Verified information, interactive academy exploration, and preparation dashboards will support those journeys.

## Future module boundaries

- Identity owns accounts, sessions, and access rules.
- Community owns public profiles, relationships, stories, and the feed. Diaries owns private entries and their visibility.
- Communications owns messages and notifications. Media owns upload and storage policies.
- Defence information owns verified entries and eligibility guidance. Academy exploration owns interactive academy content.
- Preparation owns practice, mock SSB sessions, progress, and achievements. Mentorship and institutional access can evolve as separate modules.

The approved contemporary heritage palette lives in the web stylesheet. Typography, the design system, and the cinematic interactive 3D experiences are deferred to later implementations.
