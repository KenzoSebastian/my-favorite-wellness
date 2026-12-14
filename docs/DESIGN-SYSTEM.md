# Design System — MY FAVORITE – AGE WELL TRANSFORMATION

> **Status:** BOOTSTRAP BASELINE — Token inti diekstrak langsung dari `src/styles/global.css` (siap diperluas dengan skala komponen & pola UI pada fase implementasi).

## 1. Arah Visual & Prinsip UI
- **Estetika:** International clinical-luxury wellness — bersih, tenang, lapang, modern, dan editorial tanpa nuansa katalog produk.
- **Tema & Mode:** Light-first dengan latar utama putih bersih dan selang-seling abu-abu dingin lembut.
- **Acuan Palet:** Mengikuti arahan terbaru klien via WhatsApp (**Cool Matte Slate Grey + Signature Mint-Teal + Crisp White + Deep Charcoal**).

## 2. Color Tokens (`src/styles/global.css` — `@theme`)
| Token | Nilai Hex | Penggunaan Aktual |
| :--- | :--- | :--- |
| `--color-canvas` | `#ffffff` | Latar utama halaman (`bg-canvas`) |
| `--color-canvas-subtle` | `#f5f7f8` | Latar seksi selang-seling & kartu netral (`bg-canvas-subtle`) |
| `--color-surface-mist` | `#e9edef` | Permukaan panel & badge mist lembut (`bg-surface-mist`) |
| `--color-slate` | `#7a8086` | Aksen Matte Cool Slate Grey sesuai warna referensi klien |
| `--color-slate-deep` | `#596066` | Variasi slate gelap untuk label sekunder dan aksen struktural |
| `--color-accent` | `#2ebfa5` | Signature Mint-Teal untuk tombol CTA primer & focus ring (`bg-accent`) |
| `--color-accent-hover` | `#239b85` | Status hover tombol aksen Mint-Teal |
| `--color-accent-accessible` | `#1d7e6d` | Teal lebih gelap untuk teks/eyebrow di atas latar putih (kontras WCAG AA) |
| `--color-accent-ink` | `#102a26` | Teks gelap kontras tinggi di atas tombol `#2ebfa5` (`text-accent-ink`) |
| `--color-accent-tint` | `#e6f7f4` | Latar tint lembut untuk callout dan kotak disclaimer |
| `--color-ink` | `#1e2428` | Deep Charcoal untuk heading & teks utama (`text-ink`) |
| `--color-ink-muted` | `#4b535a` | Teks deskripsi & metadata artikel (`text-ink-muted`) |
| `--color-border` | `#dde3e6` | Garis pemisah & border tombol/input (`border-border`) |

## 3. Tipografi & Skala
- **Display / Heading (`--font-display`):** `"Cormorant Garamond", Georgia, serif` (terpasang lokal via `@fontsource/cormorant-garamond`, weight `500`, `600`).
- **Body / UI (`--font-sans`):** `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` (terpasang lokal via `@fontsource/plus-jakarta-sans`, weight `400`, `500`, `600`).
- **Target Keterbacaan Audiens (35–55 tahun):** Ukuran teks isi minimal `16px` (`1rem`) pada mobile dan `17px–18px` pada desktop dengan rasio kontras teks >= `4.5:1`.

## 4. Layout, Interaksi & Aksesibilitas Dasar (`src/styles/global.css`)
- **Smooth Scrolling & Motion:** `scroll-behavior: smooth` pada `html`, otomatis dimatikan (`auto`) ketika `@media (prefers-reduced-motion: reduce)` aktif.
- **Focus Ring:** `:focus-visible` menggunakan `outline: 2px solid var(--color-accent); outline-offset: 2px;`.
- **Ergonomi Sentuh:** Elemen interaktif wajib memiliki tinggi/target sentuh minimal `44px` (`min-h-11`).
