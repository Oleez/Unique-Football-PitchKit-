# Football Assistant — App context for AI (e.g. Grok)

Use this document to give an AI assistant full context about this project so it can give accurate, consistent guidance.

---

## 1. What this project is

- **Name:** football-assistant  
- **Type:** Next.js 16 (App Router) web app, intended to become a **paid SaaS product** in the football/soccer domain.  
- **Current stage:** Early — learning + building in public; repo is public; will be deployed on Vercel.  
- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma (planned), NextAuth (planned), OpenAI (planned), Zod.

---

## 2. Repository and deployment

- **Git:** Single branch (main/master). Public GitHub repo.  
- **Deploy:** Vercel. Connect GitHub repo; env vars set in Vercel Project → Settings → Environment Variables. No Vercel CLI required for deployment.  
- **Secrets:** All secrets (e.g. `NEXTAUTH_SECRET`, `DATABASE_URL`, `OPENAI_API_KEY`) are server-side only. Template is `.env.example`; real values go in `.env.local` locally and in Vercel Environment Variables in production. Never use `NEXT_PUBLIC_` for secrets. Never commit `.env` or `.env.local`.

---

## 3. Tech stack (detailed)

| Layer        | Technology | Notes |
|-------------|------------|--------|
| Framework   | Next.js 16 | App Router, React Server Components by default. |
| UI          | React 19   | Components in `src/app` and (if added) `src/components`. |
| Styling     | Tailwind CSS 4 | PostCSS, `globals.css`. |
| Language    | TypeScript | Strict. |
| Auth (planned) | NextAuth 4 | With @auth/prisma-adapter. |
| DB (planned)   | Prisma + DB | @prisma/client; schema not yet added. |
| AI (planned)   | OpenAI SDK | Used only from server/API routes. |
| Validation   | Zod 4      | For API/form validation when added. |
| Fonts       | next/font: Geist, Geist Mono. |

---

## 4. Folder structure

```
football-assistant/
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout, fonts, metadata
│   │   ├── page.tsx        # Home page (default Next.js welcome)
│   │   └── globals.css     # Global styles
│   └── lib/
│       ├── unique-generator.ts       # Unique IDs/metadata (signatureId, entropy, hash)
│       ├── unique-generator.example.ts
│       ├── CODE_EXPLANATION.md
│       └── UNIQUE_CODE_TUTORIAL.md
├── public/                 # Static assets (e.g. next.svg, vercel.svg)
├── .env.example            # Env var names only; copy to .env.local
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

No `src/app/api/` routes yet. No Prisma schema or auth routes yet. Unique generator is a pure lib (no env vars); not yet used in the UI.

---

## 5. Unique generator module (`src/lib/unique-generator.ts`)

- **Role:** Generate unique identifiers and metadata for the platform (e.g. for entities, sessions, or non-revealing references).  
- **Exports:**  
  - `generateUniqueDetails(config?)` — main API; returns `UniqueDetails` (signatureId, timestamp, entropy, abstractDescription, generationSeed, metadataHash).  
  - `generateBatch(count, config?)` — multiple unique details, no duplicate signatureId or metadataHash.  
  - `validateUniqueDetails(details)` — checks format and hash consistency.  
- **Internals (not exported):** `generateSignatureId`, `generateEntropy`, `generateAbstractDescription`, `generateMetadataHash`.  
- **Security note:** Uses `Math.random()` and a simple djb2-style hash — not for cryptographic or security-critical use; fine for display/IDs and metadata.  
- **Docs:** `CODE_EXPLANATION.md` and `UNIQUE_CODE_TUTORIAL.md` in `src/lib/`.

---

## 6. What’s not built yet (intended direction)

- NextAuth setup (e.g. credentials or OAuth, session, protected routes).  
- Prisma schema and database (e.g. User, sessions, football-related entities).  
- API routes that use OpenAI or DB.  
- Any client-side use of the unique generator or other server-only logic.  
- Product-specific football features (to be defined).

---

## 7. Conventions and constraints

- **Secrets:** Backend-only. Use `process.env.VAR` only in server code (API routes, Server Components, server-only modules). Never expose secrets to the client; never use `NEXT_PUBLIC_` for secrets.  
- **Env:** Follow `.env.example`; locally use `.env.local`; on Vercel use Environment Variables.  
- **Public repo:** No API keys, passwords, or tokens in the repo.  
- **Vercel vs Railway:** User has used Railway before; currently using Vercel. Env vars are set in Vercel dashboard (Project → Settings → Environment Variables), same conceptual model as Railway.

---

## 8. How to run and deploy

- **Local:** `npm install` then `npm run dev`; open http://localhost:3000.  
- **Deploy:** Push to GitHub; Vercel auto-deploys from connected repo. Add env vars in Vercel before or after first deploy.  
- **Build:** `npm run build`; `npm run start` for production locally.

---

## 9. Summary for prompt injection

- Next.js 16 App Router, React 19, TypeScript, Tailwind, public GitHub, Vercel deploy.  
- Planned: NextAuth, Prisma, OpenAI; all secrets server-side and in env vars (Vercel dashboard).  
- Unique generator in `src/lib/unique-generator.ts` for non-crypto IDs/metadata.  
- No auth, DB, or API routes implemented yet. Use this doc for consistent, project-aware guidance (e.g. in Grok).
