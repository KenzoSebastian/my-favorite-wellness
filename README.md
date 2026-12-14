# MY FAVORITE – AGE WELL TRANSFORMATION

Bilingual (`EN` `/` and `ID` `/id/`) wellness and healthy aging website for **MY FAVORITE – AGE WELL TRANSFORMATION**, built with Astro 5 (static-first), Tailwind CSS v4, TypeScript strict, and Bun.

## Current Status

Full bilingual implementation is complete (`14` static pages across EN & ID routes, flagship homepage sections, curated visual client testimonials, zero-backend WhatsApp consultation flow, and 10 Healthy Aging Journal articles). Before public production launch, update the `[CLIENT INPUT]` placeholders (production domain, WhatsApp/email contact, and official Founder details) in [src/data/site.ts](./src/data/site.ts), [astro.config.mjs](./astro.config.mjs), and [public/robots.txt](./public/robots.txt).

## Tech Stack

- **Framework:** Astro `5.18.2` (static-first output)
- **Styling:** Tailwind CSS `4.3.5` via `@tailwindcss/vite`
- **Language:** TypeScript `5.9.3` (`astro/tsconfigs/strict`)
- **Typography:** `@fontsource/cormorant-garamond` & `@fontsource/plus-jakarta-sans` (self-hosted)
- **SEO & Sitemap:** `@astrojs/sitemap` with bilingual `en` / `id` locale mapping
- **Runtime & Package Manager:** Bun (`bun.lock` locked — do not mix `npm`, `pnpm`, or `yarn`)

## Key Capabilities (Architecture)

- **Bilingual i18n Routing:** English default at `/`, `/healthy-aging/`, `/healthy-aging/[slug]/` and Bahasa Indonesia at `/id/`, `/id/healthy-aging/`, `/id/healthy-aging/[slug]/` using Astro `prefixDefaultLocale: false` and `translationKey` article pairing.
- **Design System Tokens:** Cool Matte Slate Grey (`#7A8086`), Signature Mint-Teal (`#2EBFA5` / `#186F60` high-contrast interactive teal), Crisp White (`#FFFFFF`), and Deep Charcoal (`#1E2428`) defined in [src/styles/global.css](./src/styles/global.css).
- **Static-First Minimal Client JS:** Lightweight vanilla TypeScript modules (`~2.9 KB` gzipped total) strictly scoped to the accessible mobile navigation drawer, journal category chip filtering, and client-side WhatsApp consultation form pre-fill with manual link & clipboard fallback.
- **Content & Editorial Compliance:** Astro 5 Content Layer (`src/content.config.ts`) managing 5 EN + 5 ID healthy aging Markdown articles with Zod-validated cover images (`astro:assets`), structured JSON-LD (`Organization`, `Article`, `BreadcrumbList`), zero third-party brand mentions, and mandatory non-medical wellness disclaimers.

## Getting Started (Bun)

### Prerequisites

- [Bun](https://bun.sh/) (`>= 1.x`)

### Installation & Commands

```bash
bun install
```

| Command | Description |
| :--- | :--- |
| `bun run dev` | Start local Astro development server |
| `bun run check` | Run `astro check` type and template diagnostics |
| `bun run build` | Generate static production output to `dist/` |
| `bun run preview` | Preview the built production site locally |

## Project Structure

```text
.
├── .agents/              # Project-scoped rules and curated skills
├── .changelog/           # Task-level change logs
├── docs/                 # PRD, design system, directory map, and plans
├── public/               # Static assets (favicon.svg, robots.txt)
├── src/                  # Astro layouts, sections, journal modules, Content Layer articles, & assets
├── AGENTS.md             # Project rule & documentation index
├── astro.config.mjs      # Astro 5, i18n, sitemap, and Tailwind Vite config
├── bun.lock              # Locked Bun dependency graph
├── package.json          # Project manifest and Bun scripts
└── README.md             # Project overview (this file)
```

For the full file tree and module boundaries, see [docs/PROJECT-STRUCTURE.md](./docs/PROJECT-STRUCTURE.md).

## Documentation

- [Product Requirements Document](./docs/PRD.md)
- [Design System](./docs/DESIGN-SYSTEM.md)
- [Project Structure](./docs/PROJECT-STRUCTURE.md)
- [Project Rules Index](./AGENTS.md)
- [Development Progress Report](./laporan.md)

## Non-Medical Disclaimer

Content and guidance published by **MY FAVORITE – AGE WELL TRANSFORMATION** are provided for general wellness lifestyle education and nutritional support awareness. They do not constitute medical advice, diagnosis, or treatment, and do not guarantee specific weight-loss figures. Consult a qualified healthcare professional before making significant changes to diet, physical activity, or supplementation routines.
