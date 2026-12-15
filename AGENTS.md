# SSB Diaries engineering standards

Use feature-based modules with strict TypeScript and clear ownership. Read relevant documentation shipped with the installed Next.js version in `apps/web/node_modules/next/dist/docs/` when available, or consult the official documentation for that version. Follow framework deprecation notices.

- Keep `apps/web/app/` for routes, layouts, loading states, and error boundaries. Keep route code thin.
- Place product-specific components, hooks, utilities, and tests in the owning directory under `apps/web/features/`. Use `components/`, `hooks/`, `lib/`, `config/`, `styles/`, and `public/` for genuinely shared application concerns. Add directories as functionality calls for them.
- Keep shared rendering and WebGL infrastructure in `apps/web/three/`. Keep scene composition in its product feature. Separate terrain, materials, lighting, camera, interaction, animation, quality, and asset loading when those responsibilities grow.
- Keep NestJS domains in `apps/api/src/modules/`. Controllers handle HTTP, services own domain logic, and persistence belongs in repositories or dedicated infrastructure. Use `common/` for shared Nest primitives, and keep configuration and database infrastructure separate.
- Keep shared UI in `packages/ui`, transport contracts in `packages/types`, and tooling in `packages/config`. Shared packages cannot import applications or expose server secrets.
- Prefer explicit imports, meaningful names, focused modules, and aliases across application boundaries. Keep tests near their owners and document architecture changes. Avoid empty folders, unnecessary abstractions, and circular imports.
- Split each implementation into small, independently reviewable milestones. Run the relevant lint, type checks, tests, and builds for each milestone, then create a focused local Conventional Commit immediately after it passes. Each commit must leave a working checkpoint and exclude unrelated changes, credentials, private environment files, dependencies, and generated output. Preserve commit history and keep commits local until explicitly authorised to push. Obtain approval before rewriting commits or promoting visual prototypes to the production experience. Include the commit hashes and messages in implementation reports.

See [architecture](docs/architecture.md) for the folder and testing conventions.
