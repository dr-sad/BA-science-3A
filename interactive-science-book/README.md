This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

**Live site:** [interactive-science-book.vercel.app](https://interactive-science-book.vercel.app)

This repo lives at the GitHub root, but the Next.js app is in `interactive-science-book/`. When connecting [dr-sad/BA-science-3A](https://github.com/dr-sad/BA-science-3A) in the Vercel dashboard, set **Root Directory** to `interactive-science-book`.

### Environment variables (required for AI answer checking)

Copy [`.env.example`](.env.example) to `.env.local` for local dev. In Vercel → Project → Settings → Environment Variables, add:

| Variable | Required | Purpose |
|----------|----------|---------|
| `GEMINI_API_KEY` | Yes | Google Gemini API key ([get one here](https://aistudio.google.com/apikey)) |
| `GEMINI_PRIMARY_MODEL` | No | Default: `gemini-3.5-flash` |
| `GEMINI_FALLBACK_MODEL` | No | Default: `gemini-3.1-flash-lite` |

The `/api/check-answer` route uses Gemini server-side only — the API key is never sent to the browser.

### Deploy from your machine

```bash
cd interactive-science-book
npx vercel --prod
```
