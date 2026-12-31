# Mathesis
@AGENTS.md
Also read apps/client/AGENTS.md or apps/server/AGENTS.md before editing that app. Product spec: docs/.

## Commands
- `pnpm install --frozen-lockfile`
- `pnpm --filter server exec prisma generate` (required before build and tests)
- `pnpm dev` | `pnpm build` | `pnpm lint`
- `pnpm --filter server test` and `test:e2e`

## Rules
- Server is ESM: relative imports end in `.js`
- Never commit `.env` files or secrets
- Database changes go through Prisma migrations, on a development branch only
- Validate all input; never return internal error text to clients
- Add tests for learning logic, rewards and permissions
- Pull requests target `development`
