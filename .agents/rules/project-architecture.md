# Arsitektur & Standar Teknis — MY FAVORITE – AGE WELL TRANSFORMATION

- **Stack Utama:** Astro 5 (Static-First), Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript (`astro/tsconfigs/strict`), `@astrojs/sitemap`, `@fontsource/cormorant-garamond`, dan `@fontsource/plus-jakarta-sans`.
- **Runtime & Package Manager:** Bun (`bun.lock`). Dilarang menggunakan atau mencampur lockfile/CLI dari `npm`, `pnpm`, atau `yarn` untuk instalasi maupun skrip build proyek.
- **Konfigurasi Bilingual (i18n):** `defaultLocale: 'en'`, `locales: ['en', 'id']`, `prefixDefaultLocale: false` (English di `/`, Bahasa Indonesia di `/id/`).
- **Pemisahan Lapisan Modul:**
  - `src/pages/` (`/` dan `/id/`): Thin orchestrator per rute yang menyusun layout dan mengoper data terstruktur ke komponen; bebas logika bisnis berat.
  - `src/layouts/`: Template halaman dasar (`BaseLayout.astro`, tata letak artikel) yang mengelola metadata SEO, `canonical`, `hreflang`, dan `@fontsource`.
  - `src/components/`: Komponen UI modular terpisah per domain/seksi (Hero, Approach, Programs, Founder, Journal, Consultation, Footer).
  - `src/content/articles/{en,id}/`: Konten edukasi Markdown tervalidasi Zod via Astro Content Collections (`translationKey` menghubungkan padanan EN ↔ ID).
  - `src/data/site.ts`: Single Source of Truth konfigurasi kontak WhatsApp, profil founder (`[CLIENT INPUT]`), label navigasi i18n, dan copywriting terpusat.
  - `src/lib/`: Pure functions terisolasi untuk builder pesan WhatsApp, pemetaan rute locale, dan utilitas formatting.
  - `src/styles/global.css`: CSS `@theme` design tokens resmi dan aturan aksesibilitas dasar.
- **Zero-JS-by-Default Boundary:** Dilarang menambah framework UI (React, Vue, Svelte) tanpa kebutuhan mendesak yang disetujui. Interaktivitas klien dibatasi pada skrip TypeScript minimal (drawer navigasi mobile, filter kategori blog, auto-fill dan form WhatsApp).
- **Invarian Keamanan & Data:**
  - Dilarang commit berkas `.env*`, kredensial, atau token ke repositori.
  - Parameter query tautan `https://wa.me/...` wajib di-encode aman menggunakan `encodeURIComponent`, dan tautan eksternal baru menggunakan `rel="noopener noreferrer"`.
