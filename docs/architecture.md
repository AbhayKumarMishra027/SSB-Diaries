# Architecture

SSB Diaries uses a pnpm workspace and Turborepo. Next.js renders the frontend. NestJS owns API routing and business logic as a modular monolith. The web and API apps build independently.

| Directory           | Responsibility                                                           |
| ------------------- | ------------------------------------------------------------------------ |
| `apps/web`          | Next.js App Router, Tailwind, metadata, and a temporary landing page     |
| `apps/api`          | NestJS API under `/api`, with a health module and HTTP integration tests |
| `packages/ui`       | Shared React primitives and semantic design tokens                       |
| `packages/types`    | Shared TypeScript contracts for health and public academy responses      |
| `packages/config`   | Shared strict TypeScript and ESLint settings                             |
| `docs`              | Product and architecture decisions                                       |
| `.github/workflows` | CI for frozen installation, formatting, lint, types, tests, and builds   |

Workspace imports use the `@ssb-diaries` namespace. The API uses shared transport contracts at compile time. Next.js transpiles the shared UI source. The API uses Nest's standard HTTP error responses and validates startup configuration.

## API database configuration

NestJS loads the ignored `apps/api/.env` file when present. Use `apps/api/.env.example` as a template. Exported environment variables also work and take precedence over the file. Startup validates `PORT`, `WEB_ORIGIN`, and the required pooled database URL before opening the HTTP listener.

| Variable       | Purpose                                                                |
| -------------- | ---------------------------------------------------------------------- |
| `DATABASE_URL` | Pooled Neon PostgreSQL connection for API traffic                      |
| `DIRECT_URL`   | Direct Neon PostgreSQL connection for Prisma CLI operations using a DB |
| `PORT`         | HTTP port, default `4000`                                              |
| `WEB_ORIGIN`   | Allowed HTTP(S) origin for CORS, default `http://localhost:3000`       |

`apps/api/src/config/` owns environment validation. `apps/api/src/database/` owns the shared NestJS `DatabaseModule` and its single Prisma client. The client uses the PostgreSQL driver adapter and opens pooled connections on demand with TLS certificate verification. Nest closes the pool when the application shuts down. Domain services can inject `PrismaService` when they need persistence.

`GET /api/health` is a process liveness check. `GET /api/health/ready` executes `SELECT 1` and returns HTTP 503 with a generic message when the database is unavailable.

### Neon branch separation

The SSB Diaries Neon project has a persistent `development` branch created from `production`. Use `development` for the local API and local Prisma migrations. Production deployment credentials belong in the production environment.

Pin the repository's ignored Neon CLI context with `neon checkout development --no-env-pull`. In the ignored `apps/api/.env`, use the pooled and direct connection settings from the same `development` branch. The CLI context and the API environment are separate. Before applying a migration, confirm the CLI branch and the direct endpoint used by Prisma both identify `development`.

- `corepack pnpm --filter @ssb-diaries/api prisma:validate` validates the schema without contacting Neon.
- `corepack pnpm --filter @ssb-diaries/api exec prisma generate` regenerates the ignored client under `apps/api/src/generated/prisma/`. API development, build, and type-check commands generate it automatically.
- `corepack pnpm --filter @ssb-diaries/api dev` starts the API. With the API running on the default port, `curl http://localhost:4000/api/health/ready` checks the configured database.
- `corepack pnpm test` builds and runs the test suite. Readiness tests mock the Prisma query and CI uses no Neon credentials.

### Academy schema

`Academy` owns many `AcademyMedia` and `AcademySource` records. PostgreSQL generates UUID primary keys, and both child tables require an academy foreign key. The foreign keys restrict deletion while child records exist. Prisma uses camelCase and maps PostgreSQL identifiers to snake_case.

Academies default to unpublished, use unique slugs, and support multiple branches through a required array of `ARMY`, `NAVY`, and `AIR_FORCE` values. The GIN index supports branch-membership queries. The publication and display-order index includes the ID for stable ordering. Media records store asset references and attribution metadata. Source records store provenance and a required text array of supported field names. Child indexes support lookup by academy and ordered media retrieval. Verification and audit timestamps use timezone-aware PostgreSQL columns with millisecond precision.

The [public academy API](academy-api.md) exposes published academy summaries and details. The academy module owns its controller, input validation, service, and read repository.

### Academy migrations

The migration `20261215093311_create_academy_schema` creates the academy schema in one transaction. The SQL also sets `NOT NULL` on both list columns to enforce the required Prisma lists in PostgreSQL.

- Inspect migration history and compare the target with its expected schema before applying changes. Confirm `DIRECT_URL` points to the intended Neon branch.
- Generate the first migration with `corepack pnpm --filter @ssb-diaries/api exec prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script`. For later migrations, use the previous schema or migration history as the starting point. Use an isolated development environment and a separate shadow database when Prisma needs to replay migration history.
- Review the SQL and test deployment on an isolated branch before running `corepack pnpm --filter @ssb-diaries/api exec prisma migrate deploy` against the intended target.
- Verify with `corepack pnpm --filter @ssb-diaries/api exec prisma migrate status` and `corepack pnpm --filter @ssb-diaries/api exec prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --exit-code`. These commands use the direct connection. CI builds and tests just generate the client locally.

### Verified academy seed

Run `corepack pnpm --filter @ssb-diaries/api seed:academies` after applying the academy migration on `development`. Prisma 7 runs the seed explicitly. The seed checks that both local URLs identify the same database and verifies the development branch ID through PostgreSQL before writing. It matches academies by slug and source and media records by stable UUIDs, then applies changes in one serializable transaction. An identical rerun leaves rows and timestamps intact. CI tests mock the database.

The editorial dataset in `apps/api/prisma/academy-data.ts` records the publisher, URL, supported fields, and review date for each source. Record the date of actual verification when reviewing a source, and publish only when the sources cover all supplied editorial fields. The NDA entry distinguishes the Joint Services Wing in 1949 from the Khadakwasla inauguration in 1955 and leaves the establishment year unset. The INA entry uses the predecessor academy’s 1969 founding year and records the Ezhimala inauguration separately. Leave unconfirmed academy website URLs unset.

Verify the depicted subject and reuse terms before associating an image with an academy. Keep the source, credit, licence, and modifications with the asset metadata, and describe the image in the alt text. NDA and IMA use the verified local assets in the [photography manifest](authentic-defence-photography.md). AFA, OTA Chennai, and INA have text-only seed records until academy-specific images are verified.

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
