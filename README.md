ChainDrive website built with Next.js, TypeScript, Tailwind CSS, Prisma, Zod,
Vitest, and Playwright.

## Getting Started

Install dependencies and run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run browser tests with `pnpm test:e2e`. Install Chromium first with
`pnpm exec playwright install chromium` if it is not already available.
