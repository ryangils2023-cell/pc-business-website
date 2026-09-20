# Northern Forge PCs website

Next.js App Router website for a local custom PC business.

## Stack
- Next.js + TypeScript + Tailwind CSS
- Local typed data in `data/builds.ts` and `data/parts.ts`
- Quote forms handled by `app/api/quote/route.ts` using Resend

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env template:
   ```bash
   cp .env.example .env.local
   ```
3. Fill values in `.env.local`.
4. Run dev server:
   ```bash
   npm run dev
   ```

## Environment variables
- `NEXT_PUBLIC_ENABLE_CHECKOUT`: `true` enables Stripe links on builds.
- `RESEND_API_KEY`: Resend API key for quote emails.
- `QUOTE_FROM_EMAIL`: sender address for outbound quote emails.
- `QUOTE_TO_EMAIL`: inbox that receives quote submissions.

## Data editing
- Add or edit prebuilts in `data/builds.ts`.
- Add or edit configurator parts in `data/parts.ts`.
- Keep all seeded prices/specs marked with `// TODO: verify` until confirmed.

## Testing and quality
```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deploy
Deploy to Vercel with default Next.js settings.
