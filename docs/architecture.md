# Architecture

SSB Diaries uses a pnpm workspace and Turborepo. Next.js renders the frontend. NestJS owns API routing and business logic as a modular monolith. The web and API apps build independently.

| Directory           | Responsibility                                                           |
| ------------------- | ------------------------------------------------------------------------ |
| `apps/web`          | Next.js App Router, Tailwind, metadata, and a temporary landing page     |
| `apps/api`          | NestJS API under `/api`, with a health module and HTTP integration tests |
| `packages/ui`       | Shared React primitives and semantic design tokens                       |
| `packages/types`    | Shared TypeScript contracts, initially the health response               |
| `packages/config`   | Shared strict TypeScript and ESLint settings                             |
| `docs`              | Product and architecture decisions                                       |
| `.github/workflows` | CI for frozen installation, formatting, lint, types, tests, and builds   |

Workspace imports use the `@ssb-diaries` namespace. The API uses the shared health contract at compile time. Next.js transpiles the shared UI source. The API uses Nest's standard HTTP error responses and validates startup configuration.

## API database configuration

NestJS loads its local environment from `apps/api/.env`. Use `apps/api/.env.example` as the template and set `DATABASE_URL` to the pooled PostgreSQL connection from the project's Neon Console. Keep the URL in the API environment and use the existing PostgreSQL and Prisma direction for persistence. The API's health endpoint can run without database credentials while the persistence layer is pending.

## Folder conventions

- `apps/web/app/` contains Next.js routes, layouts, loading states, and error boundaries. Route modules pass configuration into components owned by the feature.
- `apps/web/features/` owns feature-specific presentation, state, interactions, utilities, and tests. Use `components/`, `hooks/`, `lib/`, and `config/` when those concerns are shared across features. `styles/` owns application-wide CSS. Organise static assets by category under `public/` when assets are introduced.
- `apps/web/three/` owns shared rendering infrastructure, including WebGL availability and failure handling. Scene composition, terrain, materials, lighting, and camera behaviour belong to the feature that uses them. Keep asset loaders and quality controllers shared only when more than one feature needs them.
- `apps/api/src/modules/` groups NestJS domains. Controllers handle HTTP, services own business logic, and repositories own persistence. Introduce `common/` for shared Nest primitives and separate infrastructure from domain code as it is added.
- Use kebab-case filenames, PascalCase React components and Nest classes, and camelCase functions. Use `@/` for cross-directory web imports and explicit local imports within a feature. Applications can depend on shared packages. Shared packages cannot depend on either application.
- Co-locate focused tests with their owning code where practical. Keep the compiled API HTTP smoke test under `apps/api/test/` because it exercises the application prefix, CORS, and routing together.

## Product direction

The platform follows an aspirant's journey from discovering entries and academies through preparing for selection and reflecting on their progress. Public profiles and stories let aspirants learn from peers, while private diaries give them space for personal reflection. The Digital SSB Centre will support individual practice and structured mock SSB sessions. Verified information, interactive academy exploration, and preparation dashboards will support those journeys.

## Future module boundaries

- Identity owns accounts, sessions, and access rules.
- Community owns public profiles, relationships, stories, and the feed. Diaries owns private entries and their visibility.
- Communications owns messages and notifications. Media owns upload and storage policies.
- Defence information owns verified entries and eligibility guidance. Academy exploration owns interactive academy content.
- Preparation owns practice, mock SSB sessions, progress, and achievements. Mentorship and institutional access can evolve as separate modules.

The shared UI package owns the contemporary heritage palette and semantic tokens. See the [design foundation](design-foundation.md) for approved uses.

The development-only [cinematic preview](cinematic-preview.md) owns its narrative and environment in `apps/web/features/landing/`. The preview reuses the shared WebGL boundary and keeps the root landing route independent until visual approval.

The [product architecture](product-architecture.md) records the five pillars and the planned ownership boundaries for public discovery, community, personal workspace, Navigator, Forge and account privacy. `apps/web/components/layout/` contains reusable workspace and public navigation shells. The development-only `/preview/design-system` route delegates to `apps/web/features/design-system/`.
