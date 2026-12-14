# MY FAVORITE – AGE WELL TRANSFORMATION — Aturan Proyek

Website bilingual (EN/ID) untuk brand wellness & healthy aging **MY FAVORITE – AGE WELL TRANSFORMATION**, dibangun dengan Astro 5 (static-first), Tailwind CSS v4, TypeScript strict, dan Bun. Aturan Global berlaku penuh (jangan diduplikasi di sini).

## 1. Sumber Acuan & Prioritas Kebenaran
- **Implementasi Aktual Menang:** Kode sumber di `src/`, konfigurasi `astro.config.mjs`, dan `bun.lock` adalah single source of truth.
- **Blueprint & Tracking:** `docs/PRD.md`, `docs/PROJECT-STRUCTURE.md`, `docs/DESIGN-SYSTEM.md`, `docs/plans/`, `.changelog/`, dan `laporan.md`.
- **Aturan Proyek (`.agents/rules/`):**
  - Arsitektur & Stack: `.agents/rules/project-architecture.md`
  - Siklus Dokumentasi: `.agents/rules/documentation-lifecycle.md`
  - Kepatuhan Brand & Wellness: `.agents/rules/brand-and-wellness-compliance.md`
- **Project Skills (`.agents/skills/`):**
  - Framework & Build: `.agents/skills/astro/SKILL.md`
  - UI & Aksesibilitas: `.agents/skills/web-design-guidelines/SKILL.md`
  - Technical & Structured SEO: `.agents/skills/seo/SKILL.md`

## 2. Alur Pengerjaan & Gerbang Persetujuan
- Kerjakan **hanya tugas atau fase yang diminta eksplisit**. Plan mengikuti mode eksekusi pilihan Kenzo (default BERTAHAP: 1 fase per iterasi).
- Selesai implementasi & verifikasi statis, laporkan status: `IMPLEMENTED — AWAITING APPROVAL`.
- Setelah disetujui Kenzo: perbarui `.changelog/` dan `laporan.md` ke `COMPLETED ✅`, sinkronkan `docs/PROJECT-STRUCTURE.md`, dan beri 1 rekomendasi `git commit` Bahasa Inggris. Dilarang commit/push otomatis.

## 3. Tech Stack Terkunci & Perintah Utama
- **Runtime / Package Manager:** `Bun` (`bun.lock` — dilarang mencampur `npm`, `pnpm`, atau `yarn`).
- **Perintah:** `bun run dev` | `bun run check` | `bun run build` | `bun run preview`
