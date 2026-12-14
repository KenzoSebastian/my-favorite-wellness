# Design System — MY FAVORITE – AGE WELL TRANSFORMATION

> **Status:** ACTIVE — IMPLEMENTED (diselaraskan dengan [src/styles/global.css](../src/styles/global.css) dan seluruh komponen terpasang pada Fase 0–5B)

## 1. Arah Visual & Prinsip UI
- **Estetika:** International clinical-luxury wellness — bersih, tenang, lapang, modern, dan editorial tanpa nuansa katalog produk maupun elemen MLM.
- **Tema & Mode:** Light-first dengan latar utama putih bersih (`#ffffff`) berselang-seling abu-abu dingin lembut (`#f5f7f8`) agar ritme antar-seksi terasa lega saat dibaca.
- **Acuan Palet:** Mengikuti arahan warna resmi (**Cool Matte Slate Grey + Signature Mint-Teal + Crisp White + Deep Charcoal**).

## 2. Color Tokens (`src/styles/global.css` — `@theme`)

| Token | Nilai Hex | Penggunaan Aktual & Catatan Kontras (WCAG 2.1 AA) |
| :--- | :--- | :--- |
| `--color-canvas` | `#ffffff` | Latar utama halaman (`bg-canvas`) |
| `--color-canvas-subtle` | `#f5f7f8` | Latar seksi selang-seling, kartu netral, & switcher pill (`bg-canvas-subtle`) |
| `--color-surface-mist` | `#e9edef` | Permukaan frame foto & panel mist lembut (`bg-surface-mist`) |
| `--color-slate` | `#7a8086` | Border kontrol form, aksen hover border sekunder, & elemen struktural Matte Cool Slate |
| `--color-slate-deep` | `#596066` | Label sekunder, placeholder input, metadata kartu, & sub-tag (`6.38:1` di `#ffffff`) |
| `--color-accent` | `#2ebfa5` | Signature Mint-Teal untuk latar dasar `.btn-primary` (dipadukan dengan `--color-accent-ink`) & garis aksen tipis |
| `--color-accent-hover` | `#239b85` | Token aksen Mint-Teal medium (tidak dipakai bersama teks putih kecil) |
| `--color-accent-accessible` | `#186f60` | Teal kontras tinggi untuk eyebrow, tautan aktif, kategori badge, `.btn-primary:hover`, & `:focus-visible` (`6.03:1` di `#ffffff`, `5.61:1` di `#f5f7f8`, `5.45:1` di `#e6f7f4`, dan `6.03:1` dengan teks putih) |
| `--color-accent-ink` | `#102a26` | Teks gelap kontras tinggi di atas `.btn-primary` dasar `#2ebfa5` (`6.60:1`) & kotak callout |
| `--color-accent-tint` | `#e6f7f4` | Latar tint lembut untuk badge kategori, kotak preselect form, & disclaimer (`bg-accent-tint`) |
| `--color-ink` | `#1e2428` | Deep Charcoal untuk heading, teks utama, & tombol switcher aktif (`text-ink`) |
| `--color-ink-muted` | `#4b535a` | Paragraf isi, deskripsi kartu, & teks artikel (`≥ 7.07:1` di atas canvas/subtle) |
| `--color-border` | `#dde3e6` | Garis pemisah hairline `1px`, pembatas antar-kartu, & border awal tombol sekunder |

## 3. Tipografi & Skala (`@fontsource` Lokal)
- **Display / Heading (`--font-display`):** `"Cormorant Garamond", Georgia, serif` (weight `500`, `600`) untuk `h1`, `h2`, `h3`, wordmark `MY FAVORITE`, blockquote founder, dan judul artikel.
- **Body / UI (`--font-sans`):** `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif` (weight `400`, `500`, `600`) untuk paragraf, label navigasi, tombol CTA, dan kontrol formulir.
- **Ukuran Dasar (`@layer base`):**
  - `body`: `1rem` (`16px`) di mobile, meningkat ke `1.0625rem` (`17px`) pada `>= 768px`, `line-height: 1.65`.
  - `.prose-article`: `max-width: 68ch`, `1.0625rem` (`17px`), `line-height: 1.75` untuk kenyamanan pembaca wanita usia 35–55 tahun.
  - `.eyebrow-label`: `0.75rem`, `font-weight: 600`, `letter-spacing: 0.18em`, huruf kapital dalam warna `--color-accent-accessible`.

## 4. Layout, Komponen CSS & Pola Interaksi (`src/styles/global.css`)
- **Container & Section Rhythm:**
  - `.container-editorial`: `max-width: 76rem` (`1216px`), padding horizontal responsif `1.25rem` → `1.5rem` (`sm`) → `2.5rem` (`lg`).
  - `.section-band`: padding vertikal `4.5rem` (`py`), meningkat ke `6rem` pada `>= 1024px`.
- **Tombol & Hover Terisolasi Perangkat:**
  - `.btn-primary` & `.btn-secondary`: `min-height: 2.75rem` (`44px`), bentuk pill (`rounded-full`), hover state dibungkus `@media (hover: hover)` agar perangkat sentuh tidak mempertahankan state hover setelah tap.
  - `.btn-primary` dasar memakai latar `#2ebfa5` + teks `#102a26`; saat hover di pointer presisi berubah ke `#186f60` + teks putih `#ffffff`.
- **Focus & Motion Aksesibel:**
  - `:focus-visible`: `outline: 2px solid var(--color-accent-accessible); outline-offset: 2px;` (memenuhi WCAG 1.4.11 `≥ 3:1`).
  - `prefers-reduced-motion: reduce`: menonaktifkan `scroll-behavior: smooth`, durasi animasi, dan transisi ke `0.01ms`.
- **Ergonomi Sentuh & Drawer Navigasi:**
  - Seluruh kontrol interaktif (link navigasi, switcher `EN | ID` di desktop/tablet/drawer/footer, hamburger & close drawer, filter chip jurnal, input form) menggunakan target minimal `44px` (`min-h-11`, dan `min-w-11` pada tombol ikon/switcher).
  - Mobile drawer (`#mobile-nav-drawer`) memakai `role="dialog"`, `aria-modal="true"`, `inert` saat tertutup + `inert` pada landmark latar saat terbuka, focus trap `Tab` / `Shift+Tab`, tutup lewat `Escape` / backdrop / klik tautan, serta auto-reset ketika viewport melebar ke `>= 1024px`.
