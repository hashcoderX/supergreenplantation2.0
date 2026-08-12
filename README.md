# Supergreen Application

Supergreen is a Next.js 16 App Router application with a production-ready baseline.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict mode)
- Tailwind CSS v4
- ESLint + Prettier
- Vitest + Testing Library

## Quick Start

```bash
npm install
npm run dev
```

App URL: http://localhost:3000

Health URL: http://localhost:3000/api/health

## Scripts

- `npm run dev`: Start local development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Lint with zero-warning threshold
- `npm run lint:fix`: Auto-fix lint issues
- `npm run typecheck`: Run TypeScript checks
- `npm run format`: Format source code with Prettier
- `npm run format:check`: Validate formatting
- `npm run test`: Run tests in watch mode
- `npm run test:run`: Run tests once
- `npm run ci`: Run lint, typecheck, tests, and build

## Project Structure

```txt
app/
	api/health/route.ts      # Readiness endpoint
	global-error.tsx         # Global error boundary
	not-found.tsx            # Global 404 page
	page.tsx                 # Home route
	robots.ts                # robots.txt metadata route
	sitemap.ts               # sitemap.xml metadata route
lib/
	env.ts                   # Server-safe environment access
test/
	app-page.test.tsx        # Home page smoke test
```

## Environment Variables

Use `.env.local` for machine-specific values.

Starter variables are documented in `.env.example`.

Rules:

- Prefix browser-exposed values with `NEXT_PUBLIC_`
- Keep secrets unprefixed (server-only)
- Never commit `.env.local`

## Engineering Workflow

Before opening a PR:

```bash
npm run ci
```

Recommended process:

1. Build features in small vertical slices.
2. Add or update tests with every behavior change.
3. Keep routes and API handlers focused and typed.
4. Run `npm run ci` before every push.

## Next Steps

- Add your domain modules in `app/(feature)` route groups.
- Introduce authenticated routes and data access layer.
- Add E2E coverage with Playwright for critical flows.
