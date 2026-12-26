# CV Studio — cv-lab

A local-first, privacy-focused CV / résumé builder with a live A4 preview, four professional templates, and PDF, Markdown and JSON export. Everything stays in your browser: no account, no backend, no analytics.

Live site: **https://cv-lab-1p4.pages.dev** — deployed automatically from `main` to Cloudflare Pages project `cv-lab`.

## Features

- **Split workspace** — resizable editor and live preview, light/dark editor theme, autosave to `localStorage` (key `cv-creator-document-v1`), undo/redo (`⌘Z` / `⇧⌘Z`).
- **Structured editor** — personal info with inline Markdown summary, work experience with drag-and-drop bullets, projects with tech tags, skills matrix with SVG radar and tag map, education / certifications / languages, and unlimited custom sections.
- **Exact A4 preview** — 210 × 297 mm paper, automatic page count with dashed page-break indicators, zoom (75% / 100% / 125% / fit).
- **Four templates** — Modern Executive, Tech Minimalist, Two-Column Sidebar, Classic Academic. Accent colors, font pairing, font scale and per-section visibility controls.
- **Export / import**
  - **PDF** via the browser's print dialog using a dedicated print stylesheet (`@page { size: A4; margin: 0 }`), with selectable text and clickable links.
  - **Markdown** — clean, semantic résumé.
  - **JSON** — versioned, Zod-validated backup with drag-and-drop import.
- **Document actions** — load a sample senior-engineer CV, or clear everything behind a confirmation dialog.

## Making your CV, step by step

1. **Start from an example (optional).** Load the sample senior-engineer CV to see a finished document, or clear everything (behind a confirmation dialog) and start blank.
2. **Fill in the editor.** Work through personal info (including a short summary), work experience (drag bullets into order), projects, skills (with the radar/tag views), education, certifications, languages, and any custom sections you need. The preview updates as you type, and your work autosaves in this browser; Undo/Redo is `⌘Z` / `⇧⌘Z`.
3. **Choose how it looks.** Pick one of the four templates, an accent colour, a font pairing and font scale, and hide any sections you don't want. Use the light/dark editor theme purely for comfortable editing — it is separate from your CV's design.
4. **Check the pages.** The preview shows true A4 pages with dashed break indicators and zoom levels (75% / 100% / 125% / fit), so you can confirm nothing important is stranded across a page break.
5. **Export.** Use **PDF** for the usual printable file (it opens the browser print dialog; the print stylesheet lays it out as exact A4 with selectable text and clickable links), **Markdown** for a clean text résumé, or **JSON** for a backup.
6. **Back up / restore.** Keep the JSON export somewhere safe. On another browser or device, import it (drag-and-drop works) to continue editing.

## FAQ / limitations

- **Where is my CV saved?** Only in this browser's `localStorage` on this device (key `cv-creator-document-v1`) — there is no account and nothing is uploaded (see [Privacy](#privacy)). Export a JSON backup if you want to move or protect it.
- **How do I get a PDF?** Choose PDF export and use the browser's print dialog ("Save as PDF" in Chromium-based browsers). The layout, selectable text, and links come from the dedicated A4 print stylesheet.
- **Can I import an existing CV?** You can import a JSON backup previously exported from CV Studio (drag-and-drop, validated on import). Other file formats are not imported — Markdown/PDF are export-only.
- **I picked a template but a section is missing.** Section visibility is a per-template design setting; re-enable the section in the design controls and it reappears in the preview.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, static export) · React 19 · strict TypeScript
- Tailwind CSS v3 · shadcn/ui (Radix primitives) · `lucide-react` · `sonner` · `next-themes` · `react-resizable-panels`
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
npm run preview   # npx --yes serve out
npm run deploy    # wrangler pages deploy out --project-name=cv-lab --branch=main
```

## Deploy to Cloudflare Pages

The site is a fully static export (`output: "export"` in `next.config.ts`), so the build produces a plain `out/` directory that Cloudflare Pages serves directly. `wrangler.jsonc` points Pages at `./out` for project `cv-lab`.

### Automatic pipeline (GitHub Actions)

`.github/workflows/deploy.yml` runs on every push and pull request to `main`, and can be triggered manually:

1. **Build** — installs dependencies (`npm ci`), runs typecheck, lint and `npm run build`, then uploads the `out/` artifact.
2. **Deploy** (only on `main` and manual runs) — downloads the artifact and publishes it with `wrangler pages deploy out --project-name=cv-lab --branch=main` using [`cloudflare/wrangler-action`](https://github.com/cloudflare/wrangler-action), when the `CLOUDFLARE_API_TOKEN` secret is present.

Pull requests get the build/typecheck/lint check without deploying.

#### One-time setup

1. **Create a Cloudflare API token** — [Account API Tokens → Create Token](https://dash.cloudflare.com/?to=/:account/api-tokens), **Custom token**, with:

   | Scope | Permission |
   | --- | --- |
   | Account | Cloudflare Pages — Edit |
   | Account | Account Settings — Read |

2. **Add it as a GitHub repository secret** named `CLOUDFLARE_API_TOKEN`:

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN -R pragmatic-vibe/cv-lab
   ```

   Or via the GitHub UI: **Settings → Secrets and variables → Actions → New repository secret**.

3. The repository already has the `CLOUDFLARE_ACCOUNT_ID` secret configured. To recreate it, copy the Account ID from **Workers & Pages → Overview → Account ID** and run `gh secret set CLOUDFLARE_ACCOUNT_ID -R pragmatic-vibe/cv-lab`.

4. **Trigger a deployment** — push to `main`, or run the workflow manually:

   ```bash
   gh workflow run deploy.yml -R pragmatic-vibe/cv-lab
   ```

   Until `CLOUDFLARE_API_TOKEN` is present, the deploy job is skipped while the build job still passes.

After the first successful run the site is available at **https://cv-lab-1p4.pages.dev** (Pages appends an account-specific suffix to the project name). Each deployment also gets an immutable preview URL such as `https://726041db.cv-lab-1p4.pages.dev`. Add a custom domain under the Pages project's **Custom domains** tab.

> New `*.pages.dev` subdomains can take a few minutes to provision their TLS certificate. If the browser shows `uses an unsupported protocol` right after the first deploy, wait a couple of minutes and reload.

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
├── wrangler.jsonc                # Cloudflare Pages project config
├── next.config.ts                # Next.js static export config
├── src/
│   ├── app/                      # layout, page, globals.css, icon.svg
│   ├── components/
│   │   ├── editor/               # structured forms + design panel + skills radar
│   │   ├── templates/            # 4 CV templates + shared bits
│   │   ├── preview/              # A4 paper, pagination, print sheet
│   │   ├── workspace/            # header, import dialog
│   │   └── ui/                   # shadcn/ui components
│   ├── hooks/                    # undo/redo, shortcuts, media query
│   ├── lib/                      # exporters, sample data, defaults, theme, utils
│   ├── store/cv-store.ts         # Zustand + persist + zundo history
│   └── types/cv.ts               # Zod schemas and TypeScript types
```

## Privacy

CV Studio has no server component at runtime. Your CV data never leaves the browser: it is stored only in `localStorage` on your device, and exports are generated client-side. To back up or move a CV between browsers, use **Export → JSON backup** and **Import**.
