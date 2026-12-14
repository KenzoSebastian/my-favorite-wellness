# PLANMYFAVORITEWEB — Implementasi Website Bilingual MY FAVORITE – AGE WELL TRANSFORMATION

> **Status:** COMPLETED ✅ (Disetujui Kenzo pada 2026-12-14 22:19 WIB)
> **Goal:** Membangun website bilingual (`EN` `/` & `ID` `/id/`) yang utuh, cepat, aksesibel (WCAG 2.1 AA), patuh regulasi wellness non-medis, bebas penyebutan merek pihak ketiga, dan siap produksi untuk **MY FAVORITE – AGE WELL TRANSFORMATION** berdasarkan [docs/PRD.md](../PRD.md).
> **Mode:** ORKESTRASI (dipilih Kenzo, 2026-12-14)
> **Baseline Commit:** `a7b780fe14b956a4672bd9382ce740d484909cd8` (branch: `main`)
> **Aturan eksekusi (ORKESTRASI):** approve plan sekali → jalankan per gelombang, 1 commit lokal per fase → berhenti hanya di gate `STOP` atau kondisi wajib berhenti → review akhir Ken → Ken push sendiri.

---

## 0. Ringkasan Temuan & Baseline

| Komponen / Area | Kondisi Aktual di Disk (`a7b780f`) | Catatan Implementasi |
| :--- | :--- | :--- |
| **Framework & Build** | `astro@^5.18.2`, `vite` plugin `@tailwindcss/vite@^4.3.5`, `tailwindcss@^4.3.5` | Output static-first ke `dist/`, zero JS framework tambahan. |
| **TypeScript & Check** | `typescript@^5.9.3`, `@astrojs/check@^0.9.12`, `extends astro/tsconfigs/strict`, alias `@/* -> src/*` | Setiap fase wajib lulus `bun run check` dan `bun run build`. |
| **Tipografi & Tokens** | `@fontsource/cormorant-garamond@^5.3.1`, `@fontsource/plus-jakarta-sans@^5.3.1`, `src/styles/global.css` | Palet terkunci: Cool Matte Slate Grey + Signature Mint-Teal (`#2EBFA5`) + Crisp White + Deep Charcoal. |
| **SEO & i18n Config** | `@astrojs/sitemap@^3.7.0`, `i18n.routing.prefixDefaultLocale: false`, `public/robots.txt` | Default EN di `/`, Bahasa Indonesia di `/id/`. |
| **Project Skills Aktif** | `.agents/skills/{astro,web-design-guidelines,seo}/SKILL.md` | Diacu wajib oleh worker & reviewer pada tiap fase UI/SEO/Astro. |
| **Status Dokumen PRD** | `docs/PRD.md` (`APPROVED`) | Menjadi acuan kontrak copywriting Section A–J, 10 artikel, & schema. |

### Catatan Teknis Kritis Astro 5 Content Layer
1. **Konfigurasi Koleksi (`src/content.config.ts`):** Astro 5 menempatkan konfigurasi koleksi di `src/content.config.ts` menggunakan `glob({ pattern: '**/*.md', base: './src/content/articles' })` dari `astro/loaders`.
2. **Slug Routing (`entry.id` vs `entry.slug`):** Pada `glob` loader Astro 5, properti `entry.slug` tidak digunakan; `entry.id` bernilai misalnya `en/fat-loss-for-women-over-35`. Helper `getArticleSlug(entry)` di `src/lib/articles.ts` mengekstrak segmen terakhir setelah `/` secara deterministik.
3. **Relasi `image()` Zod Schema:** Di file Markdown `src/content/articles/{en,id}/*.md`, field `coverImage` harus memakai path relatif menuju `src/assets/images/` (yaitu `../../../assets/images/<nama-file>.jpg`) agar `astro:assets` dapat memvalidasi dan mengoptimasi gambar saat build.

---

## 1. Keputusan Kunci yang Memerlukan Persetujuan

| No | Topik | Rekomendasi | Status |
| :---: | :--- | :--- | :---: |
| **1** | **Cabang Commit Lokal Mode ORKESTRASI** | Karena `KenzoSebastian/my-favorite-wellness` adalah repositori proyek pribadi (`repository-safety.md`), izinkan Lead membuat 1 commit lokal per fase langsung di cabang aktif `main` (tanpa `git push` — Kenzo tetap review akhir & push sendiri). *Alternatif:* buat cabang fitur terpisah misal `feat/website-build` lalu merge ke `main` setelah disetujui. | `APPROVED (Kenzo, 2026-12-14 — commit lokal di main, tanpa push)` |
| **2** | **Susunan Agent, Model, & Reviewer Lintas Model** | Persetujuan plan sekaligus mengonfirmasi susunan Lead (`antigravity/gemini-pro-orchestrator-neon` + native `image-generator`), 3 Worker paralel Gelombang 2 (`codex/gpt-6.2-sol`, `codex/gpt-6.3-astra`, `claudeAgent/claude-sonnet-5-5`), serta 2 Reviewer akhir lintas model (`claudeAgent/claude-opus-5-5` & `codex/gpt-6.2-sol`). | `APPROVED (Kenzo, 2026-12-14)` |
| **3** | **Strategi Aset Visual Editorial Awal** | Hasilkan 8 gambar editorial clinical-luxury lokal di `src/assets/images/` via `image-generator` (3 foto homepage + 5 cover artikel unik, 100% bebas label/merek pihak ketiga) dan optimasi melalui `astro:assets` `<Image />`, agar mudah diganti foto pemotretan resmi klien sebelum live. | `APPROVED (Kenzo, 2026-12-14)` |
| **4** | **Data Placeholder Klien (`src/data/site.ts`)** | Gunakan nilai terstruktur bertanda `[CLIENT INPUT]` untuk nama/kredensial/cerita/quote Founder, nomor WhatsApp dummy (`6281200000000`), email `hello@myfavoritewellness.example`, serta domain `https://myfavoritewellness.example` sampai klien memberikan data produksi final. | `APPROVED (Kenzo, 2026-12-14)` |

---

## 2. Peta Fase, Dependensi (Mermaid), & Tabel Gelombang

```mermaid
flowchart TD
    PF["Preflight: Cek Branch, Status, Baseline Build"] --> F0["Gelombang 1 - F0: Data Kontrak, i18n, SEO, & Aset Visual"]
    F0 --> F1["Gelombang 1 - F1: Shell Global Navbar & Footer"]
    F1 --> F2["Gelombang 2 - F2: Hero, About, Approach (Worker A)"]
    F1 --> F3["Gelombang 2 - F3: Programs, Why, Founder, WA Form (Worker B)"]
    F1 --> F4["Gelombang 2 - F4: Content Collections & 10 Artikel Blog (Worker C)"]
    F2 --> F5A["Gelombang 3 - F5A: Integrasi Homepage EN & ID"]
    F3 --> F5A
    F4 --> F5A
    F5A --> F5B["Gelombang 4 - F5B: Review Lintas Model, Audit, & Sync Docs"]
```

### Tabel Gelombang Eksekusi (`wave-execution.md`)

| Gelombang | Fase | Pelaksana (Provider / Model Persis) | File yang Dipegang | Bergantung pada | Gate |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **F0** Fondasi Data, Kontrak, i18n, SEO, & Aset Visual | Lead (`antigravity/gemini-pro-orchestrator-neon`) + native `image-generator` | `src/data/**`, `src/lib/**`, `src/content.config.ts`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `src/assets/images/**` | Preflight | Lanjut |
| **1** | **F1** Shell Global (Navbar, Mobile Drawer, Footer) | Lead (`antigravity/gemini-pro-orchestrator-neon`) | `src/components/layout/Navbar.astro`, `src/components/layout/Footer.astro`, wiring `src/layouts/BaseLayout.astro` | F0 | Lanjut |
| **2** | **F2** Homepage Bagian Atas (Hero, About, Approach 4 Pilar) | Worker A (`codex/gpt-6.2-sol`, `reasoningEffort: medium`, worktree terpisah) | `src/components/sections/Hero.astro`, `src/components/sections/About.astro`, `src/components/sections/Approach.astro` | F0, F1 | Lanjut |
| **2** | **F3** Homepage Bagian Inti & Konversi (Programs, Why, Founder, WA Form) | Worker B (`codex/gpt-6.3-astra`, `reasoningEffort: medium`, worktree terpisah) | `src/components/sections/Programs.astro`, `src/components/sections/WhyMyFavorite.astro`, `src/components/sections/Founder.astro`, `src/components/sections/ConsultationForm.astro` | F0, F1 | Lanjut |
| **2** | **F4** Healthy Aging Journal (10 Artikel EN/ID + Indeks & Detail) | Worker C (`claudeAgent/claude-sonnet-5-5`, `effort: high`, worktree terpisah) | `src/content/articles/en/*.md`, `src/content/articles/id/*.md`, `src/components/journal/**`, `src/pages/healthy-aging/**`, `src/pages/id/healthy-aging/**` | F0, F1 | Lanjut |
| **3** | **F5A** Integrasi Gelombang 2 & Flagship Homepage EN (`/`) + ID (`/id/`) | Lead (`antigravity/gemini-pro-orchestrator-neon`) | `src/pages/index.astro`, `src/pages/id/index.astro` | F2, F3, F4 | Lanjut |
| **4** | **F5B** Review Silang Lintas Model, Audit Kualitas/Compliance, & Docs | Lead + Reviewer 1 & Reviewer 2 (read-only) | Fix temuan valid (commit `fix:`), `docs/DESIGN-SYSTEM.md`, `docs/PROJECT-STRUCTURE.md`, `.changelog/*`, `laporan.md` | F5A | **Approval Akhir Kenzo** |

### Reviewer Akhir Lintas Model (`review-protocol.md` §1.1)

Persetujuan atas plan ini mencakup penunjukan dua reviewer independen lintas keluarga model pada **Fase 5B** (tanpa melihat kesimpulan Lead, read-only, mengacu pada skill `edge-case-hunter`):
1. **Reviewer 1 — `claudeAgent/claude-opus-5-5` (`effort: medium`, read-only):**
   - **Fokus Utama:** Correctness TypeScript/Astro, logika switcher bilingual `EN | ID` & fallback `translationKey`, form konsultasi WhatsApp (validasi inline, `encodeURIComponent`, popup-blocker fallback + copy button, program auto-fill), aksesibilitas keyboard/mobile drawer (`44px`), tata letak responsif `360px`, dan kepatuhan `.agents/skills/web-design-guidelines/SKILL.md`.
   - **Playbook `edge-case-hunter`:** `references/web-ui-hydration-css-and-forms.md` dan `references/input-boundary-encoding-and-search.md`.
2. **Reviewer 2 — `codex/gpt-6.2-sol` (`reasoningEffort: high`, read-only):**
   - **Fokus Utama:** Kepatuhan zero third-party brand mention, anti-MLM/anti-katalog, kebijakan non-medis & disclaimer pada 10 artikel EN/ID, standar anti-slop copywriting, technical SEO (`canonical`, `hreflang`, `@astrojs/sitemap`, JSON-LD `Organization`/`Article`/`BreadcrumbList`), dan kepatuhan `.agents/skills/seo/SKILL.md`.
   - **Playbook `edge-case-hunter`:** `references/security-rbac-isolation-and-edge.md` dan `references/timezones-testing-and-env-traps.md`.

---

## 3. Rincian Fase & Checklist Eksekusi

### [x] Preflight — Verifikasi Sebelum Gelombang 1
> Delegasi: tidak (Lead)

- [x] Pastikan `PLANMYFAVORITEWEB.md` dan 4 Keputusan Kunci (§1) sudah disetujui eksplisit oleh Kenzo.
- [x] Pastikan cabang kerja aktif sesuai keputusan #1 (`main` atau cabang fitur pilihan Kenzo).
- [x] Jalankan `git status --short` untuk memastikan working tree bersih dan tidak ada perubahan manual Kenzo yang bertabrakan.
- [x] Verifikasi baseline commit tercatat (`a7b780fe14b956a4672bd9382ce740d484909cd8`) sebagai acuan `git diff` review akhir.
- [x] Jalankan baseline `bun run check` dan `bun run build` sekali sebelum Gelombang 1 dimulai.

---

### [x] Fase 0 — Fondasi Data, Kontrak, i18n, SEO, & Aset Visual
> Delegasi: Lead + subagent native `image-generator` (aset gambar bebas merek)

- [x] **Generasi 8 Aset Gambar Editorial Lokal (`src/assets/images/`):**
  - [x] Buat `src/assets/images/hero-wellness.jpg` (lifestyle wanita 40-an aktif di pagi hari dengan pencahayaan crisp daylight dan nuansa slate/mint lembut).
  - [x] Buat `src/assets/images/about-lifestyle.jpg` (sesi konsultasi wellness profesional yang hangat di ruang minimalis bernuansa putih & abu-abu).
  - [x] Buat `src/assets/images/founder-portrait.jpg` (portrait editorial wanita profesional rasio `3:4` mengenakan blazer slate dengan ekspresi tenang dan percaya diri).
  - [x] Buat 5 cover artikel bebas label merek: `article-fat-loss.jpg`, `article-metabolic.jpg` (ritual hidrasi gelas kaca netral), `article-healthy-aging.jpg`, `article-nutrition.jpg` (piring makanan utuh seimbang di stoneware matte slate), dan `article-muscle-mass.jpg`.
  - [x] Verifikasi visual bahwa 0 gambar menampilkan kemasan bermerek, logo pihak ketiga, atau teks promosi.
- [x] **Buat Kontrak Data Terpusat (`src/data/`):**
  - [x] Buat `src/data/site.ts` memuat:
    - Konstanta brand (`MY FAVORITE`, `AGE WELL TRANSFORMATION`), `siteConfig` (`whatsappNumber: '6281200000000'`, `displayPhone`, `email: 'hello@myfavoritewellness.example'`, `instagramUrl`, `consultationHours`, `[CLIENT INPUT]` tag jelas).
    - Data Founder bilingual (`name`, `credentials`, `shortStory`, `philosophy`, `originReason`, `quote`, masing-masing dengan placeholder terstruktur `[CLIENT INPUT]`).
    - Draft teks resmi `disclaimer` (EN & ID) dan `copyright` dari `docs/PRD.md` §2.4 & §6J.
  - [x] Buat `src/data/navigation.ts` berisi:
    - Tipe `Locale = 'en' | 'id'`.
    - 6 item menu Navbar + target anchor/rute (`Home`, `About Us`, `Our Approach`, `Wellness Programs`, `Healthy Aging`, `Contact` beserta padanan ID).
    - Label tombol CTA Navbar, label Language Switcher (`EN | ID`), label skip-to-content, dan struktur kolom Footer.
  - [x] Buat `src/data/home.ts` berisi seluruh blueprint copywriting terstruktur (`Hero`, `About`, `Our Approach` 4 pilar, `Wellness Programs` 3 program lengkap dengan `goalValue` untuk auto-fill dropdown, `Why MY FAVORITE` 5 keunggulan, preview `Healthy Aging Journal`, serta label/opsi `ConsultationForm` EN & ID bebas AI tells dan bebas em-dash).
- [x] **Buat Pure Utility Helpers (`src/lib/`):**
  - [x] Buat `src/lib/i18n.ts`: helper `getLocalizedHomePath(locale, hash?)`, `getJournalIndexPath(locale)`, `getArticleDetailPath(locale, slug)`, `getSwitchLanguageHref(currentPath, targetLocale, alternatePath?)`, dan `getHreflangLinks(...)`.
  - [x] Buat `src/lib/whatsapp.ts`: interface `ConsultationPayload`, fungsi `buildConsultationMessage(locale, payload)`, dan `buildWhatsAppUrl(phoneDigits, message)` menggunakan `encodeURIComponent` agar aman untuk karakter khusus & multi-baris.
  - [x] Buat `src/lib/seo.ts`: generator JSON-LD terstruktur `buildOrganizationJsonLd(siteUrl, locale)`, `buildArticleJsonLd(...)`, dan `buildBreadcrumbJsonLd(...)` (hanya tipe `Organization`/`ProfessionalService`, `Article`, `BreadcrumbList` — tanpa `Product` schema).
  - [x] Buat `src/lib/articles.ts`: helper `getPublishedArticles(locale)`, `getArticleSlug(entry)` untuk Astro 5 `glob` loader, `findTranslatedArticleUrl(entry, targetLocale)` berbasis `translationKey` (fallback ke index blog locale tujuan bila padanan tidak ada), dan mapping kategori EN/ID (`fat-loss`, `metabolic-health`, `healthy-aging`, `nutrition`, `muscle-mass`).
- [x] **Konfigurasi Astro 5 Content Collections (`src/content.config.ts`):**
  - [x] Definisikan koleksi `articles` menggunakan `glob({ pattern: '**/*.md', base: './src/content/articles' })` dan skema Zod sesuai `docs/PRD.md` §7.1 (`title`, `description` max 165, `locale`, `translationKey`, `category`, `publishedAt`, `updatedAt`, `readingTime`, `coverImage: image()`, `coverAlt`, `featured`, `draft`).
- [x] **Perbarui Styling & Typography Scale (`src/styles/global.css`):**
  - [x] Pertahankan seluruh token warna di `@theme` dan tambahkan skala spacing editorial, ukuran body minimum `1rem`–`1.125rem` (`16px`–`18px`) dengan `line-height: 1.65`, kelas utilitas `.container-editorial`, `.section-band`, `.btn-primary` (kontras WCAG AA di atas `#2EBFA5` memakai `#102A26` atau `#1D7E6D` dengan putih), dan `.btn-secondary`.
- [x] **Upgrade `src/layouts/BaseLayout.astro`:**
  - [x] Tambahkan props lengkap: `lang`, `title`, `description`, `canonicalPath`, `alternatePaths?: { en: string; id: string }`, `ogImage?: string`, `ogType?: 'website' | 'article'`, `jsonLd?: Record<string, unknown>[]`.
  - [x] Render `<link rel="canonical">`, `<link rel="alternate" hreflang="en">`, `<link rel="alternate" hreflang="id">`, `<link rel="alternate" hreflang="x-default">`, OpenGraph, Twitter tags, dan `<script type="application/ld+json">` aman via `JSON.stringify`.
  - [x] Tambahkan tautan aksesibel *Skip to main content* (`sr-only focus:not-sr-only`) dan wrapper landmark `<slot name="header" />`, `<main id="main-content" class="min-h-[100dvh] w-full max-w-full overflow-x-hidden">`, `<slot name="footer" />`.
- [x] **Verifikasi & Commit F0:**
  - [x] Pastikan `bun run check` (`astro check`) → `PASS` (0 errors) dan `bun run build` → `PASS`.
  - [x] Commit lokal per fase oleh Lead (`git add -- <file F0> docs/plans/PLANMYFAVORITEWEB.md && git commit -m "feat(core): add bilingual data contracts, SEO helpers, Content Layer schema, and editorial assets"`).

---

### [x] Fase 1 — Shell Global (Navbar, Mobile Drawer, Footer)
> Delegasi: tidak (Lead)

- [x] **Buat `src/components/layout/Navbar.astro`:**
  - [x] Render wordmark editorial `MY FAVORITE` + sub-tag `AGE WELL TRANSFORMATION` yang mengarah ke `/` (EN) atau `/id/` (ID).
  - [x] Render 6 menu navigasi dari `src/data/navigation.ts` dengan resolusi path lintas halaman (`/#about`, `/#approach`, `/#programs`, `/healthy-aging`, `/#consultation` untuk EN, dan `/id/#...` untuk ID) serta state aktif ketika berada di rute `/healthy-aging*`.
  - [x] Render Language Switcher `EN | ID` menggunakan `alternatePaths` dari halaman (menjaga padanan slug artikel atau rute saat ini) dengan atribut `aria-current="page"` pada locale aktif.
  - [x] Render tombol CTA `BOOK A CONSULTATION` / `JADWALKAN KONSULTASI` yang mengarah ke `#consultation` (atau `/#consultation` / `/id/#consultation` bila di halaman artikel) dengan target sentuh >= `44px`.
  - [x] Implementasikan tombol menu mobile & drawer aksesibel (vanilla TS ringan: toggle `aria-expanded`, tutup saat `Escape`, klik backdrop, atau klik salah satu tautan anchor; kunci scroll body saat terbuka tanpa memicu layout shift).
- [x] **Buat `src/components/layout/Footer.astro`:**
  - [x] Susun 3 kolom bersih di atas latar `#F5F7F8` / `#E9EDEF` border atas `#DDE3E6`: (1) Identitas & deskripsi singkat brand, (2) Quick Links 6 item navigasi, (3) Info kontak placeholder dari `src/data/site.ts` + jam respons + Language Switcher `EN | ID`.
  - [x] Render kotak *Non-Medical Wellness Disclaimer* penuh di bagian bawah sesuai bahasa aktif (`en` / `id`) + hak cipta `© 2026 MY FAVORITE – AGE WELL TRANSFORMATION. All rights reserved.`.
- [x] **Integrasikan Shell ke `src/layouts/BaseLayout.astro`:**
  - [x] Pasang `<Navbar />` dan `<Footer />` sebagai bagian standar layout agar otomatis dipakai di `/`, `/id/`, indeks artikel, dan detail artikel.
- [x] **Verifikasi & Commit F1:**
  - [x] Uji `bun run check` (`PASS`) dan `bun run build` (`PASS`).
  - [x] Commit lokal F1 oleh Lead (`feat(layout): implement bilingual sticky navbar, accessible mobile drawer, and compliant footer`).

---

### [x] Fase 2 — Homepage Bagian Atas (Hero, About, Our Approach 4 Pilar)
> Delegasi: worker (`codex/gpt-6.2-sol`, worktree terpisah, paralel di Gelombang 2)

- [x] **Buat `src/components/sections/Hero.astro`:**
  - [x] Terima props `{ lang: Locale }`; ambil copy dari `src/data/home.ts` dan foto `hero-wellness.jpg` via `astro:assets` `<Image loading="eager" fetchpriority="high" />`.
  - [x] Tampilkan exact headline EN `"Age Well. Feel Strong. Live Better."` (dan padanan ID `"Menua dengan Sehat. Tetap Kuat. Hidup Lebih Bermakna."`), exact subheadline, primary CTA `"START YOUR WELLNESS JOURNEY"` / `"MULAI PERJALANAN WELLNESS ANDA"` menuju `#consultation`, serta micro-link `"Explore Our Approach"` menuju `#approach`.
  - [x] Pastikan H1 maksimal 2–3 baris di desktop, seluruh CTA above-the-fold pada `1280x800` tanpa overflow pada `360px`.
- [x] **Buat `src/components/sections/About.astro`:**
  - [x] Gunakan `id="about"`, layout asimetris 2 kolom editorial (narasi kanan/kiri berpasangan dengan `about-lifestyle.jpg` di frame halus slate-mist), body text minimum `17px` (`text-[1.0625rem]` / `leading-relaxed`) untuk kenyamanan pembaca wanita usia 35–55 tahun.
- [x] **Buat `src/components/sections/Approach.astro`:**
  - [x] Gunakan `id="approach"`, tampilkan 4 pilar wajib: (01) *Fat Loss & Body Transformation*, (02) *Metabolic Health*, (03) *Healthy Aging*, (04) *Nutrition & Wellness Support*.
  - [x] Desain grid 2x2 atau 4-kolom editorial bernomor bersih dengan hairline border `#DDE3E6` dan aksen Mint-Teal lembut tanpa ikon SVG generik murahan maupun kartu SaaS bising.
- [x] **Verifikasi Fase 2 (oleh Worker di worktree, lalu Lead saat integrasi):**
  - [x] Cek TypeScript & komponen dengan `bun run check` (`PASS`).
  - [x] Lead mengintegrasikan patch dari worktree Worker A, memastikan hanya 3 berkas `Hero.astro`, `About.astro`, `Approach.astro` yang disentuh, lalu membuat commit lokal F2 (`feat(home): add Hero, About, and Four-Pillar Approach sections`).

---

### [x] Fase 3 — Homepage Bagian Inti & Konversi (Programs, Why, Founder, WhatsApp Form)
> Delegasi: worker (`codex/gpt-6.3-astra`, worktree terpisah, paralel di Gelombang 2)

- [x] **Buat `src/components/sections/Programs.astro`:**
  - [x] Gunakan `id="programs"`, tampilkan 3 Program Pendampingan Terstruktur (*Metabolic Reset & Weight Management Foundation*, *Lean Body & Fat Loss Transformation*, *Healthy Aging & Vitality Mentoring*) lengkap dengan badge *Who It's For* / *Cocok Untuk*, daftar fokus & manfaat, dan tombol CTA.
  - [x] **Zero Katalog / Zero MLM:** Tidak ada harga barang, diskon, SKU, atau tombol keranjang belanja.
  - [x] Setiap tombol CTA program membawa atribut `href="#consultation"` dan `data-program-goal="<nilai-goal>"` untuk otomatis memilih opsi tujuan di form konsultasi.
- [x] **Buat `src/components/sections/WhyMyFavorite.astro`:**
  - [x] Gunakan `id="why-my-favorite"`, tampilkan 5 keunggulan wajib dari brief (*Personalized Wellness Approach*, *Holistic Lifestyle Guidance*, *Focus on Long-Term Wellness*, *Nutrition and Lifestyle Education*, *Supportive Consultation*) dengan layout editorial 2-kolom daftar bernomor (editorial index list + ringkasan komitmen brand).
- [x] **Buat `src/components/sections/Founder.astro`:**
  - [x] Gunakan `id="founder"`, tampilkan portrait `founder-portrait.jpg` rasio `3:4`, nama/kredensial, cerita singkat, filosofi wellness, alasan membangun brand, dan quote Founder dari `src/data/site.ts` (placeholder `[CLIENT INPUT]` tampil rapi tanpa tag komentar mentah yang merusak UI).
- [x] **Buat `src/components/sections/ConsultationForm.astro`:**
  - [x] Gunakan `id="consultation"`, susun 2 kolom: kiri berisi ajakan konsultasi + Direct Contact Card (`displayPhone`, `email`, jam operasional, note non-medis); kanan berisi form 4 field:
    1. Full Name / Nama Lengkap (`required`)
    2. Age Range / Rentang Usia (`Under 35`, `35–44`, `45–55`, `55+`)
    3. Primary Wellness Goal / Fokus Tujuan (`Fat Loss & Body Transformation`, `Metabolic Health`, `Healthy Aging & Longevity`, `Weight Management`, `Nutrition & Wellness Support`)
    4. Preferred Time or Note / Catatan (optional textarea)
  - [x] Implementasikan vanilla TypeScript client script terhubung ke `buildConsultationMessage` & `buildWhatsAppUrl`:
    - Dengarkan event klik `[data-program-goal]` untuk auto-pilih dropdown goal & fokuskan form dengan halus.
    - Validasi aksesibel inline (`aria-invalid="true"` dan region `aria-live="polite"`).
    - Saat submit valid, buka `wa.me` via `window.open(..., '_blank', 'noopener,noreferrer')` **dan** tampilkan panel konfirmasi fallback berisi tautan manual `<a href="..." target="_blank" rel="noopener noreferrer">` ("Open WhatsApp Directly" / "Buka WhatsApp Langsung") + tombol salin pesan ke clipboard ("Copy Message" / "Salin Pesan").
- [x] **Verifikasi Fase 3 (oleh Worker di worktree, lalu Lead saat integrasi):**
  - [x] Cek TypeScript & komponen dengan `bun run check` (`PASS`).
  - [x] Lead mengintegrasikan patch dari worktree Worker B, memastikan hanya 4 berkas section yang disentuh, lalu membuat commit lokal F3 (`feat(home): add Programs, Why, Founder, and WhatsApp ConsultationForm sections`).

---

### [x] Fase 4 — Healthy Aging Journal (10 Artikel EN/ID + Indeks & Detail)
> Delegasi: worker (`claudeAgent/claude-sonnet-5-5`, worktree terpisah, paralel di Gelombang 2)

- [x] **Tulis 5 Artikel SEO English (`src/content/articles/en/*.md`):**
  1. `fat-loss-for-women-over-35.md` (`translationKey: 'fat-loss-women-35'`, `category: 'fat-loss'`, `featured: true`)
  2. `how-to-support-metabolic-health.md` (`translationKey: 'support-metabolic-health'`, `category: 'metabolic-health'`, `featured: true`)
  3. `healthy-aging-for-women.md` (`translationKey: 'healthy-aging-women'`, `category: 'healthy-aging'`, `featured: true`)
  4. `nutrition-and-weight-management.md` (`translationKey: 'nutrition-weight-management'`, `category: 'nutrition'`, `featured: false`)
  5. `maintaining-muscle-mass.md` (`translationKey: 'maintaining-muscle-mass'`, `category: 'muscle-mass'`, `featured: false`)
- [x] **Tulis 5 Artikel SEO Bahasa Indonesia (`src/content/articles/id/*.md`):**
  1. `fat-loss-wanita-usia-35-ke-atas.md` (`translationKey: 'fat-loss-women-35'`, `category: 'fat-loss'`, `featured: true`)
  2. `cara-mendukung-kesehatan-metabolisme.md` (`translationKey: 'support-metabolic-health'`, `category: 'metabolic-health'`, `featured: true`)
  3. `healthy-aging-untuk-wanita.md` (`translationKey: 'healthy-aging-women'`, `category: 'healthy-aging'`, `featured: true`)
  4. `nutrisi-dan-manajemen-berat-badan.md` (`translationKey: 'nutrition-weight-management'`, `category: 'nutrition'`, `featured: false`)
  5. `menjaga-massa-otot-seiring-usia.md` (`translationKey: 'maintaining-muscle-mass'`, `category: 'muscle-mass'`, `featured: false`)
- [x] **Aturan Mutlak Isi 10 Artikel:**
  - Panjang substansial terstruktur (`650–900` kata per artikel dengan `H2`, `H3`, poin praktis harian yang edukatif & berbasis pemahaman sains).
  - Nol penyebutan merek produk/suplemen pihak ketiga, nol klaim medis/diagnosis/pengobatan penyakit, nol janji penurunan angka berat badan, nol AI tells (tanpa *not just/bukan sekadar*, *no X no Y*, *game-changer*, *revolusioner*, dan nol em-dash pada judul/subjudul).
  - Frontmatter `coverImage` mengacu ke `../../../assets/images/<file>.jpg` sesuai topiknya.
- [x] **Buat Komponen Journal (`src/components/journal/`):**
  - [x] `ArticleCard.astro`: kartu editorial bersih dengan cover `<Image />`, kategori pill, reading time, judul, ringkasan, dan link deskriptif.
  - [x] `JournalPreview.astro`: seksi `id="healthy-aging"` untuk Homepage yang menampilkan 3 artikel `featured` sesuai locale + tombol CTA `"View All Articles"` (`/healthy-aging`) atau `"Lihat Semua Artikel"` (`/id/healthy-aging`).
  - [x] `JournalIndex.astro`: layout daftar artikel lengkap + chip filter kategori vanilla TS (`All` + 5 kategori, mendukung status `aria-pressed`, empty-state message aman, dan URL/state sinkron).
  - [x] `ArticleDetail.astro`: template baca nyaman (maksimal `68ch`, ukuran `17px–18px`), breadcrumb (`Home > Healthy Aging > [Judul]`), tanggal terbit, waktu baca, isi artikel ter-render rapi, kotak CTA konsultasi lembut menuju `/#consultation` / `/id/#consultation`, *Non-Medical Wellness Disclaimer*, serta artikel terkait lainnya.
- [x] **Buat Halaman Rute Blog (`src/pages/healthy-aging/` & `src/pages/id/healthy-aging/`):**
  - [x] `src/pages/healthy-aging/index.astro` & `src/pages/id/healthy-aging/index.astro` (saling tertaut via `alternatePaths` `EN ↔ ID`).
  - [x] `src/pages/healthy-aging/[slug].astro` & `src/pages/id/healthy-aging/[slug].astro` menggunakan `getStaticPaths()`, memetakan `alternatePaths` via `findTranslatedArticleUrl()`, dan menyisipkan JSON-LD `Article` + `BreadcrumbList`.
- [x] **Verifikasi Fase 4 (oleh Worker di worktree, lalu Lead saat integrasi):**
  - [x] Cek TypeScript & Content Collections validation via `bun run check` dan `bun run build` (`PASS`, seluruh 10 halaman detail + 2 index artikel terbangun di `dist/`).
  - [x] Lead mengintegrasikan patch Worker C ke checkout utama, memverifikasi gabungan **Gelombang 2 (`F2 + F3 + F4`)** berjalan mulus bersama, membuat commit lokal F4 (`feat(journal): add 10 bilingual healthy aging articles, index filters, and detail routes`), lalu membersihkan seluruh worktree sementara Gelombang 2 (`git worktree remove` + verifikasi `git worktree list`).

---

### [x] Fase 3B — Curated Editorial Client Stories (`ClientStories.astro`)
> Delegasi: tidak (Lead — tambahan sesuai permintaan Kenzo atas materi testimoni tersaring)

- [x] **Perbarui `src/data/home.ts`:** Tambahkan tipe `ClientStory` dan data `stories` (3 profil wanita usia 46–51: Lilian, Inge, Evita) bebas merek, bebas watermark, bebas klaim medis/penyakit, serta bebas janji penurunan berat badan.
- [x] **Buat `src/components/sections/ClientStories.astro`:** Grid 3 kolom editorial dengan disclaimer individual results di bawah grid.

---

### [x] Fase 5A — Integrasi Flagship Homepage EN (`/`) & ID (`/id/`)
> Delegasi: tidak (Lead — Gelombang 3)

- [x] **Rakit `src/pages/index.astro` (English Default `/`):**
  - [x] Gunakan `BaseLayout.astro` dengan `lang="en"`, `alternatePaths={{ en: '/', id: '/id/' }}`, dan `jsonLd={[buildOrganizationJsonLd(...)]}`.
  - [x] Susun urutan seksi persis sesuai `docs/PRD.md`: `Hero` → `About` → `Approach` → `Programs` → `WhyMyFavorite` → `Founder` → `ClientStories` → `JournalPreview` → `ConsultationForm` (ditutup oleh `Footer` dari layout).
- [x] **Rakit `src/pages/id/index.astro` (Bahasa Indonesia `/id/`):**
  - [x] Gunakan `BaseLayout.astro` dengan `lang="id"`, `alternatePaths={{ en: '/', id: '/id/' }}`, dan `jsonLd={[buildOrganizationJsonLd(...)]}`.
  - [x] Susun seluruh seksi identik dalam Bahasa Indonesia dengan smooth rhythm antar band latar (`canvas` ↔ `canvas-subtle`).
- [x] **Verifikasi & Commit F5A:**
  - [x] Jalankan `bun run check` (`PASS`) dan `bun run build` (`PASS`).
  - [x] Periksa `dist/sitemap-index.xml` & `dist/sitemap-0.xml` memastikan seluruh 14 URL (`/` , `/id/`, `/healthy-aging/`, `/id/healthy-aging/`, dan 10 artikel) tercakup beserta tag `xhtml:link` / `hreflang`.
  - [x] Commit lokal F5A oleh Lead (`feat(pages): integrate full bilingual flagship homepages for EN and ID`).

---

### [x] Fase 5B — Review Silang Lintas Model, Audit Kualitas/Compliance, & Sinkronisasi Docs
> Delegasi: review silang (Lead + Reviewer 1 `claudeAgent/claude-opus-5-5` & Reviewer 2 `codex/gpt-6.2-sol` read-only)

- [x] **Dispatch Review Silang Lintas Model (`git diff a7b780fe14b956a4672bd9382ce740d484909cd8..HEAD`):**
  - [x] Kirim brief independen tanpa kesimpulan Lead ke **Reviewer 1 (`claudeAgent/claude-opus-5-5`)** dan **Reviewer 2 (`codex/gpt-6.2-sol`)**, menyertakan path skill `edge-case-hunter` dan playbook masing-masing (§2).
  - [x] Dedupe dan verifikasi silang setiap temuan `blocker`/`major` langsung di kode `path:line` oleh Lead.
  - [x] Perbaiki seluruh temuan valid `blocker`/`major` dan jalankan ulang verifikasi dalam commit terpisah (`fix: ...`). (Maksimal 2 putaran review sesuai `review-protocol.md` §4.)
- [x] **Verifikasi Statis, Payload, & Compliance Final (setelah seluruh edit kode selesai):**
  - [x] `bun run check` → `PASS` (`0 errors`, `0 warnings`).
  - [x] `bun run build` → `PASS` (seluruh rute EN & ID terbangun tanpa error aset maupun Zod schema).
  - [x] Cek total ukuran bundle JS klien di `dist/_astro/*.js` (target `< 15 KB` gzipped sesuai `docs/PRD.md` §8.1).
  - [x] Jalankan compliance keyword scan (`Select-String`) pada seluruh `src/` & `public/` (0 penyebutan merek pihak ketiga, 0 klaim pengobatan medis/penyembuhan, 0 AI tells terlarang, 0 em-dash pada headline/CTA).
- [x] **Sinkronisasi Dokumentasi & Tracking (`docs/` + `.changelog/` + `laporan.md`):**
  - [x] Perbarui `docs/DESIGN-SYSTEM.md` mengekstrak seluruh skala tipografi, tombol, kartu editorial, dan komponen aktual dari `src/styles/global.css` & komponen.
  - [x] Perbarui `docs/PROJECT-STRUCTURE.md` agar pohon direktori dan tabel tanggung jawab modul mencerminkan 100% berkas aktual di disk.
  - [x] Buat 1 entri `.changelog/` terpadu untuk seluruh implementasi `PLANMYFAVORITEWEB` dan perbarui `laporan.md` ke status `IMPLEMENTED — AWAITING APPROVAL` (commit terpisah `docs:`).
- [x] **Siapkan Checklist Uji UI Manual untuk Kenzo (`quality-verification`):**
  - [x] Susun checklist terstruktur menguji mobile (`360px`) & desktop (`1280px+`), switcher `EN | ID` lintas homepage & artikel, filter kategori blog, CTA program auto-fill, form WhatsApp + fallback popup-blocker, dan navigasi keyboard.
- [x] **Hentikan & Lapor:** Status plan diubah menjadi `IMPLEMENTED — AWAITING APPROVAL` (tanpa push; Kenzo mereview hasil akhir, menguji UI secara manual, lalu menyetujui & push sendiri).

---

## 4. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
| :--- | :--- | :--- |
| **Kebocoran merek pihak ketiga di prompt gambar atau artikel** | Melanggar instruksi mutlak klien (*"jangan sebut brand"*) di repo publik. | Instruksi eksplisit di setiap brief worker/image-generator untuk menggunakan istilah nutrisi netral tanpa merek; wajib compliance regex scan di Fase 5B sebelum status selesai. |
| **Kontras teks putih di atas `#2EBFA5` di bawah WCAG AA** | Teks tombol CTA sulit dibaca audiens 35–55 thn & gagal audit aksesibilitas. | Gunakan token `--color-accent-ink` (`#102A26` gelap) di atas `#2EBFA5`, atau pakai `--color-accent-accessible` (`#1D7E6D`) apabila teks berwarna putih `#FFFFFF`. |
| **Popup blocker browser memblokir `window.open('https://wa.me/...')`** | Pengguna di Safari/iOS atau browser ketat gagal diarahkan ke WhatsApp saat submit form. | Selain `window.open`, langsung tampilkan panel konfirmasi berisi tautan anchor manual `target="_blank" rel="noopener noreferrer"` serta tombol "Salin Pesan". |
| **Ketidaksinkronan Astro 5 `glob` loader (`entry.id` vs `entry.slug` & relative `image()`)** | Build error atau 404 pada rute detail artikel `/healthy-aging/[slug]`. | Fase 0 mengunci helper `getArticleSlug(entry)` dan verifikasi contoh path gambar relatif `../../../assets/images/*` sebelum Gelombang 2 dimulai. |
| **Konflik edit atau keterlambatan worker pada Gelombang 2 paralel** | Patch worker menyentuh file milik fase lain atau terhenti di tengah jalan. | Setiap worker Gelombang 2 berjalan di worktree terisolasi dengan daftar file eksklusif 100% terpisah; bila worker gagal setelah 1 revisi, Lead mengambil alih sesuai `wave-execution.md` §5. |
| **Bengkak aset gambar atau JS berlebihan menurunkan Lighthouse** | Skor Performance turun di bawah 95 pada jaringan mobile. | Gunakan `astro:assets` `<Image />` (konversi WebP/AVIF + `width`/`height` eksplisit) tanpa library JS eksternal; verifikasi payload JS `< 15 KB` gzipped di Fase 5B. |

---

## 5. Definition of Done (Global)

- [x] Seluruh Acceptance Criteria pada [docs/PRD.md](../PRD.md) §10.1 terpenuhi (0 merek pihak ketiga, 0 tampilan katalog/MLM, 0 klaim medis/janji angka berat badan, disclaimer EN & ID tampil).
- [x] Seluruh rute berfungsi penuh: `/`, `/id/`, `/healthy-aging`, `/id/healthy-aging`, serta 10 halaman detail artikel (5 EN + 5 ID) dengan switch bahasa `EN | ID` dua arah via `translationKey`.
- [x] Form konsultasi WhatsApp tervalidasi aksesibel, mendukung auto-fill dari CTA program, dan menyediakan fallback tautan manual + salin pesan.
- [x] Review silang lintas model selesai (maks 2 putaran) beserta perbaikan seluruh temuan `blocker`/`major` yang terkonfirmasi.
- [x] Seluruh worktree sementara Gelombang 2 sudah dibereskan (`git worktree list` hanya menampilkan working tree utama), setiap fase memiliki 1 commit lokal bersih tanpa push dan tanpa atribusi AI.
- [x] `bun run check` dan `bun run build` lulus (`0 errors`, `0 warnings`), compliance scan bersih (`ZERO_HITS`), serta `docs/DESIGN-SYSTEM.md`, `docs/PROJECT-STRUCTURE.md`, `.changelog/`, dan `laporan.md` sudah tersinkronisasi.
- [x] Checklist pengujian UI manual lengkap telah diserahkan kepada Kenzo.
