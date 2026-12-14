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
│   ├── 2026-12-14_implement-my-favorite-website.md
│   └── 2026-12-14_prd-and-project-bootstrap.md
├── docs/
│   ├── plans/
│   │   ├── .gitkeep                          # Penanda folder rencana kerja teknis
│   │   └── PLANMYFAVORITEWEB.md              # Rencana implementasi Mode ORKESTRASI (4 gelombang)
│   ├── DESIGN-SYSTEM.md                      # Ekstraksi token warna, kontras, tipografi, & komponen aktual
│   ├── PRD.md                                # Product Requirements Document (APPROVED)
│   └── PROJECT-STRUCTURE.md                  # Peta arsitektur aktual proyek (berkas ini)
├── public/
│   ├── favicon.svg                           # Monogram MF (Crisp White + Mint-Teal di atas Charcoal)
│   └── robots.txt                            # Aturan crawling dan pointer sitemap-index.xml
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── about-lifestyle.jpg           # Foto sesi konsultasi personal bebas merek
│   │       ├── article-fat-loss.jpg          # Cover artikel Fat Loss
│   │       ├── article-healthy-aging.jpg     # Cover artikel Healthy Aging & indeks jurnal
│   │       ├── article-metabolic.jpg         # Cover artikel Kesehatan Metabolisme
│   │       ├── article-muscle-mass.jpg       # Cover artikel Massa Otot
│   │       ├── article-nutrition.jpg         # Cover artikel Nutrisi & Piring Seimbang
│   │       ├── founder-portrait.jpg          # Portrait editorial Founder (3:4, placeholder visual)
│   │       ├── hero-wellness.jpg             # Visual utama Hero Section
│   │       ├── testimonial-deta.jpg          # Foto testimoni Deta ter-crop bebas merek/watermark
│   │       ├── testimonial-inge.jpg          # Foto testimoni Inge ter-crop bebas merek/watermark
│   │       └── testimonial-lilian.jpg        # Foto testimoni perjalanan Lilian (2014–2022) bebas merek/watermark
│   ├── components/
│   │   ├── journal/
│   │   │   ├── ArticleCard.astro             # Kartu artikel stretched-link aksesibel (headingLevel dinamis)
│   │   │   ├── ArticleDetail.astro           # Template baca artikel lengkap + disclaimer + related reading
│   │   │   ├── JournalIndex.astro            # Daftar artikel + chip filter topik vanilla TS (progressive enhancement)
│   │   │   └── JournalPreview.astro          # Seksi pratinjau 3 artikel unggulan di Homepage
│   │   ├── layout/
│   │   │   ├── Footer.astro                  # Footer 3 kolom + switcher EN|ID + disclaimer non-medis penuh
│   │   │   └── Navbar.astro                  # Sticky header + mobile drawer dialog (inert & focus trap)
│   │   └── sections/
│   │       ├── About.astro                   # Seksi About MY FAVORITE & 3 kartu ringkasan
│   │       ├── Approach.astro                # Seksi 4 Pilar Pendekatan bernomor
│   │       ├── ClientStories.astro           # Seksi 3 profil testimoni klien beserta foto tersaring + disclaimer wellness
│   │       ├── ConsultationForm.astro        # Form konsultasi WhatsApp tervalidasi + fallback & clipboard
│   │       ├── Founder.astro                 # Seksi profil, filosofi, & kutipan Founder
│   │       ├── Hero.astro                    # Seksi Hero EN/ID above-the-fold dengan CTA ganda
│   │       ├── Programs.astro                # Seksi 3 Program Wellness + CTA auto-select ke form
│   │       └── WhyMyFavorite.astro           # Seksi 5 keunggulan pendampingan MY FAVORITE
│   ├── content/
│   │   └── articles/
│   │       ├── .gitkeep
│   │       ├── en/                           # 5 artikel SEO English (Content Layer Markdown)
│   │       │   ├── fat-loss-for-women-over-35.md
│   │       │   ├── healthy-aging-for-women.md
│   │       │   ├── how-to-support-metabolic-health.md
│   │       │   ├── maintaining-muscle-mass.md
│   │       │   └── nutrition-and-weight-management.md
│   │       └── id/                           # 5 artikel SEO Bahasa Indonesia (padanan translationKey)
│   │           ├── cara-mendukung-kesehatan-metabolisme.md
│   │           ├── fat-loss-wanita-usia-35-ke-atas.md
│   │           ├── healthy-aging-untuk-wanita.md
│   │           ├── menjaga-massa-otot-seiring-usia.md
│   │           └── nutrisi-dan-manajemen-berat-badan.md
│   ├── data/
│   │   ├── home.ts                           # Kontrak copywriting EN/ID lengkap untuk seluruh seksi beranda
│   │   ├── navigation.ts                     # Menu navigasi EN/ID, label UI shell, & label switcher
│   │   └── site.ts                           # Identitas brand, kontak & profil Founder ([CLIENT INPUT]), disclaimer
│   ├── layouts/
│   │   └── BaseLayout.astro                  # HTML shell, font lokal, SEO/OG/hreflang, JSON-LD aman, skip-link
│   ├── lib/
│   │   ├── articles.ts                       # Query Content Layer, pairing translationKey, & formatter tanggal
│   │   ├── i18n.ts                           # Pembangun path EN/ID bertailing slash & generator URL hreflang
│   │   ├── seo.ts                            # Generator & serializer aman JSON-LD (Organization, Article, Breadcrumb)
│   │   └── whatsapp.ts                       # Sanitasi input & pembangun pesan/tautan WhatsApp ter-encode
│   ├── pages/
│   │   ├── healthy-aging/
│   │   │   ├── [slug].astro                  # Halaman detail artikel EN (getStaticPaths)
│   │   │   └── index.astro                   # Halaman indeks Healthy Aging Journal EN
│   │   ├── id/
│   │   │   ├── healthy-aging/
│   │   │   │   ├── [slug].astro              # Halaman detail artikel ID (getStaticPaths)
│   │   │   │   └── index.astro               # Halaman indeks Jurnal Healthy Aging ID
│   │   │   └── index.astro                   # Flagship Homepage Bahasa Indonesia (/id/)
│   │   └── index.astro                       # Flagship Homepage English default (/)
│   ├── styles/
│   │   └── global.css                        # Tailwind CSS v4 (@theme, button states, prose, focus ring)
│   └── content.config.ts                     # Skema Zod & glob loader Astro 5 Content Layer untuk articles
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
| `src/pages/` | Rute statis EN (`/`, `/healthy-aging/`) & ID (`/id/`, `/id/healthy-aging/`) | Thin orchestrator; seluruh terjemahan mengikuti `prefixDefaultLocale: false` dan trailing slash |
| `src/layouts/BaseLayout.astro` | Kerangka HTML, font lokal `@fontsource`, canonical/hreflang, JSON-LD | Menyisipkan JSON-LD ter-escape via `serializeJsonLd` dan membungkus `<Navbar>` + `<main>` + `<Footer>` |
| `src/components/layout/` | Shell navigasi & footer global | Drawer mobile memakai `role="dialog"`, `inert` lock, focus trap; switcher `44x44px` |
| `src/components/sections/` | Seksi-seksi editorial & konversi Homepage | Zero katalog/harga/MLM; `ConsultationForm` hanya memproses teks di klien lalu membuka `wa.me` |
| `src/components/journal/` | Daftar, filter topik, kartu, & pembaca artikel | HTML penuh dirender statis; script klien hanya mengendalikan toggle chip filter |
| `src/content/articles/` & `src/content.config.ts` | Koleksi 10 artikel edukasi (5 EN + 5 ID) | Divalidasi Zod (`image()` cover, batas deskripsi, tanpa draf); dipasangkan via `translationKey` |
| `src/data/` | Kontrak copywriting & konfigurasi brand (`site.ts`, `home.ts`, `navigation.ts`) | Elemen bertanda `[CLIENT INPUT]` wajib diisi data produksi klien sebelum go-live |
| `src/lib/` | Helper murni (i18n, WhatsApp, SEO JSON-LD, query artikel) | Bebas ketergantungan framework klien; siap diuji terisolasi |
| `src/assets/images/` | Aset visual editorial lokal teroptimasi `astro:assets` | 100% bebas label merek pihak ketiga; dikonversi ke WebP/AVIF & OG JPEG saat build |
| `src/styles/global.css` | Single Source of Truth token CSS `@theme` & utilitas editorial | Palet Cool Matte Slate Grey + Signature Mint-Teal (`#2EBFA5` / `#186F60`) |
| `public/` | Aset statis mentah (`favicon.svg`, `robots.txt`) | Jangan menaruh foto konten mentah di sini; URL `Sitemap` disinkronkan sebelum go-live |
| `docs/` | Dokumentasi produk, desain sistem, struktur, & rencana kerja | `PLANMYFAVORITEWEB.md` melacak eksekusi per fase |
| `.agents/` | Rules domain & project skills lokal | Diindeks dari `AGENTS.md` tanpa duplikasi Global Rules |
| `.changelog/` & `laporan.md` | Jejak perubahan dan dashboard status (Preset Standard) | Wajib disinkronkan sebelum & sesudah persetujuan Kenzo |
