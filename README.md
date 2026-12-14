# MY FAVORITE – AGE WELL TRANSFORMATION

Bilingual (`EN` `/` and `ID` `/id/`) wellness and healthy aging website for **MY FAVORITE – AGE WELL TRANSFORMATION**, built with Astro 5 (static-first), Tailwind CSS v4, TypeScript strict, and Bun.

## Current Status

Project bootstrap and AI workspace foundation are complete. Full flagship sections, founder profile integration, zero-backend WhatsApp consultation flow, and bilingual **Healthy Aging Journal** articles will be implemented in upcoming phases per [docs/PRD.md](./docs/PRD.md).

## Tech Stack

- **Framework:** Astro `5.18.2` (static-first output)
- **Styling:** Tailwind CSS `4.3.5` via `@tailwindcss/vite`
- **Language:** TypeScript `5.9.3` (`astro/tsconfigs/strict`)
- **Typography:** `@fontsource/cormorant-garamond` & `@fontsource/plus-jakarta-sans` (self-hosted)
- **SEO & Sitemap:** `@astrojs/sitemap` with bilingual `en` / `id` locale mapping
- **Runtime & Package Manager:** Bun (`bun.lock` locked — do not mix `npm`, `pnpm`, or `yarn`)

## Key Capabilities (Architecture)

- **Bilingual i18n Routing:** English default at `/` and Bahasa Indonesia at `/id/` using Astro `prefixDefaultLocale: false`.
- **Design System Tokens:** Cool Matte Slate Grey (`#7A8086`), Signature Mint-Teal (`#2EBFA5`), Crisp White (`#FFFFFF`), and Deep Charcoal (`#1E2428`) defined in [src/styles/global.css](./src/styles/global.css).
- **Static-First, Zero-JS by Default:** Minimal client JavaScript planned strictly for mobile navigation, article category filtering, and client-side WhatsApp message pre-fill.
- **Planned Content & Consultation Flow:** Astro Content Collections (Markdown) for bilingual healthy aging articles paired with a zero-backend consultation form forwarding to WhatsApp.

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
├── src/                  # Astro layouts, bilingual pages, and global CSS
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
