# cv-creator (CV Studio / cv-lab) — agent context

Canonical cross-project context: `../AGENTS.md`. Authoritative detail: `README.md` in this directory. Read both before editing.

## Purpose

Local-first, privacy-focused CV/résumé builder with live A4 preview and PDF/Markdown/JSON export. No account, backend, or analytics — all state stays in the browser (`localStorage`).

## Entry points & structure

- `src/app/page.tsx` / `layout.tsx` — single route `/`.
- `src/store/cv-store.ts` — Zustand + `persist` (key `cv-creator-document-v1`) + `zundo` undo/redo (single source of truth).
- `src/types/cv.ts` — Zod schemas + TypeScript types for the CV document (4 template ids, accent/font/scale/section settings).
- `src/components/editor/` — structured forms (personal, experience, projects, skills radar, education, custom sections) + design panel.
- `src/components/templates/` — 4 templates (`modern-executive`, `tech-minimalist`, `two-column`, `classic-academic`).
- `src/components/preview/` — A4 paper, pagination, print sheet. PDF = print stylesheet (`@page A4`), not a PDF library.
- `src/lib/exporters/` — `toMarkdown`, `toJson`/`fromJson` (JSON import is Zod-validated).

## Stack — differs from sibling projects

Next.js **15.1.6** (not 16), React 19, strict TypeScript (+ `noUncheckedIndexedAccess` etc. in `tsconfig.json`), Tailwind v3, shadcn/ui (Radix), Zustand/zundo, Zod, `@dnd-kit`, `next-themes`, `react-resizable-panels`, `sonner`. Do not copy Next 16/Tailwind v4 patterns from siblings. Check `node_modules/next/dist/docs/` for this version's APIs.

## Commands (npm; `package-lock.json`)

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint
npm run build      # static export -> ./out  (output: "export")
npm run preview    # npx --yes serve out
npm run deploy     # wrangler pages deploy out --project-name=cv-lab --branch=main
```

Node 20+ (22 recommended). No automated tests exist — verify via typecheck/lint/build.

## Deploy / config

Cloudflare Pages project `cv-lab` (live at https://cv-lab-1p4.pages.dev). CI: `.github/workflows/deploy.yml` — build/typecheck/lint on PRs; deploys `main` only when the `CLOUDFLARE_API_TOKEN` GitHub secret is present (account via `CLOUDFLARE_ACCOUNT_ID` secret; names only, never values). `wrangler.jsonc` sets `pages_build_output_dir: "./out"`. No runtime env vars in app code.

## Quirks

- Directory is `cv-creator/` but package/repo/product names differ (`cv-creator` package, `cv-lab` Pages project/repo).
- Editor theme (light/dark) is separate from the CV document design (accent, fonts, scale, section visibility) — don't conflate them.
