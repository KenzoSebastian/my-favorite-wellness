# Struktur Proyek — MY FAVORITE – AGE WELL TRANSFORMATION

Dokumen ini menjadi peta arsitektur dan pohon direktori aktual repositori. Wajib diperbarui setiap kali ada penambahan, pemindahan, atau penghapusan modul, rute, maupun direktori utama.

## 1. Pohon Direktori Utama

```text
website ii/
├── .agents/
│   ├── rules/
│   │   ├── brand-and-wellness-compliance.md  # Guardrails zero third-party brand, non-medis, palet, copywriting
│   │   ├── documentation-lifecycle.md        # Aturan .changelog/, laporan.md, docs/plans/, & approval gate
│   │   └── project-architecture.md           # Stack terkunci, pemisahan modul, zero-JS boundary
│   └── skills/
│       ├── astro/                            # Panduan Astro framework (astrolicious/agent-skills)
│       ├── seo/                              # Technical SEO & JSON-LD (addyosmani/web-quality-skills)
│       └── web-design-guidelines/            # Audit UI & WCAG (vercel-labs/agent-skills)
├── .changelog/
│   ├── 2026-12-14_add-readme.md
│   ├── 2026-12-14_create-implementation-plan.md
│   └── 2026-12-14_prd-and-project-bootstrap.md
├── docs/
│   ├── plans/
│   │   ├── .gitkeep                          # Penanda folder rencana kerja teknis
│   │   └── PLANMYFAVORITEWEB.md              # Rencana implementasi Mode ORKESTRASI (4 gelombang)
│   ├── DESIGN-SYSTEM.md                      # Ekstraksi token warna & tipografi dari src/styles/global.css
│   ├── PRD.md                                # Product Requirements Document (APPROVED)
│   └── PROJECT-STRUCTURE.md                  # Peta arsitektur aktual proyek (berkas ini)
├── public/
│   ├── favicon.svg                           # Monogram MF (Crisp White + Mint-Teal di atas Charcoal)
│   └── robots.txt                            # Aturan crawling dan pointer sitemap-index.xml
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro                  # HTML shell, font @fontsource lokal, CSS global
│   ├── pages/
│   │   ├── id/
│   │   │   └── index.astro                   # Rute bootstrap Bahasa Indonesia (/id/)
│   │   └── index.astro                       # Rute bootstrap English default (/)
│   └── styles/
│       └── global.css                        # Tailwind CSS v4 & @theme design tokens
├── .gitignore
├── AGENTS.md                                 # Portal indeks aturan proyek (ramping <= 45 baris)
├── astro.config.mjs                          # Konfigurasi Astro 5, i18n EN/ID, @astrojs/sitemap, Tailwind Vite
├── bun.lock                                  # Lockfile resmi Bun
├── laporan.md                                # Dashboard status & checkpoint proyek (Preset Standard)
├── package.json                              # Manifest paket & skrip Astro
├── README.md                                 # Ringkasan proyek, tech stack, & panduan Bun publik
├── skills-lock.json                          # Lockfile project skills terpasang
└── tsconfig.json                             # Konfigurasi TypeScript (extends astro/tsconfigs/strict)
```

## 2. Tanggung Jawab Modul & Batasan

| Path | Peran | Catatan / Batasan |
| :--- | :--- | :--- |
| `src/pages/` | Rute statis EN (`/`) dan ID (`/id/`) | Thin orchestrator; seluruh terjemahan mengikuti `prefixDefaultLocale: false` |
| `src/layouts/BaseLayout.astro` | Kerangka dokumen HTML & asset font lokal | Mengimpor `@fontsource` dan `src/styles/global.css` |
| `src/styles/global.css` | Single Source of Truth token visual CSS `@theme` | Mengunci palet Cool Matte Slate Grey + Mint-Teal + Crisp White + Deep Charcoal |
| `public/` | Aset statis mentah (`favicon.svg`, `robots.txt`) | Tidak memproses gambar konten; gambar konten kelak disimpan di `src/assets/` |
| `docs/` | Dokumentasi produk, desain sistem, struktur, & rencana kerja | `docs/plans/` siap menampung `PLAN*.md` pada tahap berikutnya |
| `.agents/` | Rules domain & project skills lokal | Diindeks dari `AGENTS.md` tanpa duplikasi Global Rules |
| `.changelog/` & `laporan.md` | Jejak perubahan dan dashboard status (Preset Standard) | Wajib disinkronkan setelah persetujuan Kenzo |
