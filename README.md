# CV Studio — cv-lab

A local-first, privacy-focused CV / résumé builder with a live A4 preview, four professional templates, and PDF, Markdown and JSON export. Everything stays in your browser: no account, no backend, no analytics.

Live site: **https://cv-lab-1p4.pages.dev** — deployed automatically from `main` to Cloudflare Pages.

## Features

- **Split workspace** — resizable editor and live preview, light/dark editor theme, autosave to `localStorage`, undo/redo (`⌘Z` / `⇧⌘Z`).
- **Structured editor** — personal info with inline Markdown summary, work experience with drag-and-drop bullets, projects with tech tags, skills matrix with SVG radar and tag map, education / certifications / languages, and unlimited custom sections.
- **Exact A4 preview** — 210 × 297 mm paper, automatic page count with dashed page-break indicators, zoom (75% / 100% / 125% / fit).
- **Four templates** — Modern Executive, Tech Minimalist, Two-Column Sidebar, Classic Academic. Accent colors, font pairing, font scale and per-section visibility controls.
- **Export / import**
  - **PDF** via the browser's print dialog using a dedicated print stylesheet (`@page { size: A4; margin: 0 }`), with selectable text and clickable links.
  - **Markdown** — clean, semantic résumé.
  - **JSON** — versioned, Zod-validated backup with drag-and-drop import.
- **Document actions** — load a sample senior-engineer CV, or clear everything behind a confirmation dialog.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, static export) · React 19 · strict TypeScript
- Tailwind CSS · shadcn/ui (Radix primitives) · `lucide-react` · `sonner` · `next-themes`
- Zustand + `zundo` + `persist` for state, history and local storage
- Zod for schema validation
- `@dnd-kit` for sortable bullets
- Wrangler / Cloudflare Pages for hosting, GitHub Actions for CI/CD

## Getting started

Requires Node.js 20+ (Node 22 recommended).

```bash
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck # tsc --noEmit
npm run lint      # eslint .
npm run build     # static export into ./out
npm run preview   # serve ./out locally
```

## Deploy to Cloudflare Pages

The site is a fully static export (`output: "export"` in `next.config.ts`), so the build produces a plain `out/` directory that Cloudflare Pages serves directly from its edge network.

### Automatic pipeline (GitHub Actions)

`.github/workflows/deploy.yml` runs on every push and pull request to `main`, and can be triggered manually:

1. **Build** — installs dependencies (`npm ci`), runs typecheck, lint and `npm run build`, then uploads the `out/` artifact.
2. **Deploy** (only on `main` and manual runs) — downloads the artifact, ensures the `cv-lab` Pages project exists, and publishes it with `wrangler pages deploy out --project-name=cv-lab --branch=main` using [`cloudflare/wrangler-action`](https://github.com/cloudflare/wrangler-action).

Pull requests get the build/typecheck/lint check without deploying.

#### One-time setup

1. **Create a Cloudflare API token** — go to [Account API Tokens → Create Token](https://dash.cloudflare.com/?to=/:account/api-tokens), choose **Custom token → Get started**, and grant:

   | Scope | Permission |
   | --- | --- |
   | Account | Cloudflare Pages — Edit |
   | Account | Account Settings — Read |

2. **Add it as a GitHub repository secret** named `CLOUDFLARE_API_TOKEN`:

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN -R pragmatic-vibe/cv-lab
   ```

   Or via the GitHub UI: **Settings → Secrets and variables → Actions → New repository secret**.

3. The repository already has the `CLOUDFLARE_ACCOUNT_ID` secret configured. If you ever need to recreate it, copy the Account ID from the Cloudflare dashboard (**Workers & Pages → Overview → Account ID**) and run:

   ```bash
   gh secret set CLOUDFLARE_ACCOUNT_ID -R pragmatic-vibe/cv-lab
   ```

4. **Trigger a deployment** — push to `main`, or run the workflow manually:

   ```bash
   gh workflow run deploy.yml -R pragmatic-vibe/cv-lab
   ```

   Until `CLOUDFLARE_API_TOKEN` is present, the deploy job skips with a warning while the build job still passes.

After the first successful run the site is available at **https://cv-lab-1p4.pages.dev** (Pages appends an account-specific suffix to the project name, because `*.pages.dev` subdomains are shared across all Cloudflare accounts). Each deployment also gets its own immutable preview URL, such as `https://726041db.cv-lab-1p4.pages.dev`. To use a custom domain, add it under the Pages project's **Custom domains** tab in the Cloudflare dashboard.

> New `*.pages.dev` subdomains can take a few minutes to provision their TLS certificate. If the browser shows `uses an unsupported protocol` right after the very first deploy, wait a couple of minutes and reload.

### Manual deployment

```bash
npx wrangler login
npx wrangler pages project create cv-lab --production-branch=main   # first time only
npm run deploy
```

## Project structure

```
.
├── .github/workflows/deploy.yml   # CI/CD → Cloudflare Pages
├── wrangler.jsonc                 # Cloudflare Pages project config
├── next.config.ts                 # Next.js static export config
├── src/
│   ├── app/                       # layout, page, globals.css, icon.svg
│   ├── components/
│   │   ├── editor/                # structured forms + skills radar
│   │   ├── templates/             # 4 CV templates
│   │   ├── preview/               # A4 paper, pagination, print sheet
│   │   ├── workspace/             # header, import dialog
│   │   └── ui/                    # shadcn/ui components
│   ├── hooks/                     # undo/redo, shortcuts, media query
│   ├── lib/                       # exporters, sample data, defaults, utils
│   ├── store/cv-store.ts          # Zustand + persist + zundo history
│   └── types/cv.ts                # Zod schemas and TypeScript types
```

## Privacy

CV Studio has no server component at runtime. Your CV data never leaves the browser: it is stored only in `localStorage` on your device, and exports are generated client-side. To back up or move a CV between browsers, use **Export → JSON backup** and **Import**.
