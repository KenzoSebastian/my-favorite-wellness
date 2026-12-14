# Product Requirements Document (PRD)
## MY FAVORITE – AGE WELL TRANSFORMATION

| Atribut | Detail |
| :--- | :--- |
| **Project Name** | MY FAVORITE – AGE WELL TRANSFORMATION |
| **Document Version** | 1.0 |
| **Date** | 2026-12-14 |
| **Status** | APPROVED |
| **Target Stack** | Astro 5 (Static-First), Tailwind CSS v4 (`@tailwindcss/vite`), TypeScript (Strict), Bun |
| **Locale & Routing** | Bilingual: English (Default `/`) & Bahasa Indonesia (`/id/`) |

---

## 1. Executive Summary & Product Vision

**MY FAVORITE – AGE WELL TRANSFORMATION** adalah brand wellness dan healthy aging yang mendampingi wanita berusia 35–55 tahun dalam membangun gaya hidup sehat, menjaga kesehatan metabolisme, serta menjalani transformasi tubuh secara terarah dan berkelanjutan.

Website ini hadir sebagai pusat profil brand, edukasi berbasis pemahaman sains, serta pintu masuk konsultasi personal. Produk pendukung nutrisi dan wellness diposisikan sebagai bagian dari solusi terpadu sesuai kebutuhan individu, dengan edukasi gaya hidup dan pendampingan jangka panjang sebagai inti komunikasi.

### 1.1 Enam Fokus Utama Layanan & Edukasi
1. **Fat Loss & Body Transformation** — Pengelolaan komposisi tubuh yang berfokus pada pengurangan lemak tubuh sambil mempertahankan massa otot.
2. **Metabolic Health** — Pemahaman dan dukungan terhadap efisiensi metabolisme tubuh yang berubah seiring bertambahnya usia.
3. **Healthy Aging & Longevity** — Pendekatan gaya hidup aktif untuk menjaga energi, vitalitas, dan kualitas hidup jangka panjang.
4. **Weight Management** — Pengelolaan berat badan melalui kebiasaan makan, aktivitas fisik, dan pola hidup yang realistis.
5. **Healthy Lifestyle Education** — Artikel dan panduan terstruktur seputar nutrisi, kebugaran, kualitas tidur, dan manajemen stres.
6. **Wellness & Nutritional Support** — Rekomendasi dukungan nutrisi harian yang disesuaikan melalui konsultasi personal.

### 1.2 Brand Positioning & Personality
- **Positioning:** International clinical-luxury wellness consultancy untuk wanita 35–55 tahun; terasa tenang, kredibel, personal, dan rapi secara visual.
- **Brand Personality:**
  - **Trustworthy:** Komunikasi jujur, berbasis edukasi, dan transparan terhadap batasan non-medis.
  - **Empowering:** Membantu wanita merasa memegang kendali atas kesehatan tubuhnya di setiap fase usia.
  - **Elegant:** Bahasa visual yang lapang, bersih, dan terkurasi tanpa elemen promosi yang bising.
  - **Science-Informed:** Menjelaskan prinsip metabolisme, protein, dan massa otot secara mudah dipahami.
  - **Inspiring:** Mendorong konsistensi kebiasaan sehat sebagai bagian dari kehidupan sehari-hari.

---

## 2. Compliance & Brand Guardrails (Non-Negotiable)

Aturan berikut wajib dipatuhi pada seluruh kode sumber, copywriting, metadata SEO, nama berkas aset, dan konten artikel:

1. **Zero Third-Party Brand Mention:**
   - Nama merek produk, suplemen, maupun perusahaan principal pihak ketiga dari foto referensi dilarang muncul di mana pun di dalam situs, kode, nama file gambar, alt text, CSS token, metadata, maupun dokumentasi proyek.
   - Seluruh identitas website merujuk secara eksklusif kepada brand **MY FAVORITE – AGE WELL TRANSFORMATION**.
   - Rekomendasi dukungan nutrisi hanya dibahas secara generik pada level konsultasi personal.

2. **Anti-MLM & Anti-Catalog Visual Rules:**
   - Situs dilarang menampilkan daftar harga eceran produk, keranjang belanja, diskon promosi, sistem poin/rekrutmen, atau tautan pendaftaran reseller.
   - Dilarang menampilkan foto kemasan produk bermerek ataupun foto *before-after* tubuh yang ekstrem.
   - Tata letak harus menyerupai studio/konsultasi wellness internasional, mengutamakan narasi edukasi, profil founder, dan ajakan konsultasi.

3. **Non-Medical & No-Weight-Loss-Guarantee Policy:**
   - Situs ini bersifat edukatif dan merupakan pendampingan gaya hidup (wellness coaching), bukan layanan praktik dokter, klinik medis, maupun apotek.
   - Dilarang memuat klaim diagnosis, pencegahan, perawatan, atau terapi medis terhadap penyakit apa pun.
   - Dilarang memberikan janji angka penurunan berat badan tertentu maupun tenggat waktu hasil yang pasti. Setiap respons tubuh bersifat individual.

4. **Non-Medical Wellness Disclaimer (Draft Wajib):**
   - **English (Footer & Global):**
     *"Disclaimer: Information, educational articles, and wellness guidance on MY FAVORITE are provided for general lifestyle education and nutritional support purposes. They do not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional before making significant changes to your diet, exercise, or supplementation routine. Individual results vary based on lifestyle consistency and personal health factors."*
   - **Bahasa Indonesia (Footer & Global):**
     *"Penafian: Seluruh informasi, artikel edukasi, dan panduan wellness di MY FAVORITE disusun untuk tujuan edukasi gaya hidup sehat serta dukungan nutrisi umum. Konten ini tidak menggantikan saran, diagnosis, maupun penanganan tenaga medis profesional. Konsultasikan dengan dokter atau tenaga kesehatan berkualifikasi sebelum melakukan perubahan pola makan, aktivitas fisik, atau asupan nutrisi secara signifikan. Hasil setiap individu bervariasi."*

---

## 3. Target Audience & User Personas

### 3.1 Segmen Utama
- **Demografi:** Wanita usia 35–55 tahun (profesional, eksekutif, pengusaha, dan ibu aktif).
- **Primary Persona (Age 40–52):** Mengalami perlambatan metabolisme, penumpukan lemak area tengah tubuh, dan penurunan energi meski merasa porsi makan sudah dijaga. Mencari panduan yang tenang, logis, dan tidak memaksa diet ekstrem.
- **Secondary Persona (Age 35–42):** Aktif bekerja dan mulai memprioritaskan pencegahan penurunan massa otot serta menjaga kebugaran agar tetap terlihat segar dan bertenaga dalam jangka panjang.

### 3.2 Pain Points & Motivasi
- **Pain Points:** Kelelahan mencoba diet jangka pendek yang mudah memicu berat badan naik kembali, kebingungan menyaring informasi nutrisi di media sosial, serta kurangnya pendampingan yang memahami perubahan hormon dan metabolisme wanita usia 35+.
- **Motivasi:** Ingin merasa lebih bugar, nyaman dengan komposisi tubuhnya, menjaga kekuatan otot hingga usia matang, dan memiliki pendamping konsultasi yang dapat dipercaya.

### 3.3 Implikasi UX & Aksesibilitas Audiens 35–55 Tahun
- **Keterbacaan Tipografi:** Ukuran body text minimal `16px` (`1rem`) pada mobile dan `17px–18px` pada desktop dengan `line-height` antara `1.6` hingga `1.75`.
- **Kontras Tinggi:** Seluruh teks utama dan sekunder wajib memenuhi rasio kontras minimum WCAG 2.1 AA (`>= 4.5:1`).
- **Ergonomi Interaksi:** Target klik/sentuh minimum `44px x 44px`, tanpa teks abu-abu terlalu tipis, dan struktur navigasi datar tanpa menu bersarang yang membingungkan.

---

## 4. Visual Direction & Preliminary Design Tokens

### 4.1 Resolusi Konflik Palet Warna
Brief awal mengusulkan kombinasi *ivory, champagne, beige, soft gold, dan dark brown*. Namun berdasarkan arahan terbaru klien melalui WhatsApp (*"Warna nya begini aja ya"* dengan referensi kemasan bernuansa abu-abu matte dan aksen mint-teal), **palet utama resmi ditetapkan menggunakan Cool Matte Slate Grey + Signature Mint-Teal + Crisp White + Deep Charcoal**. Pendekatan *minimalist, clean, clinical-luxury international wellness* tetap dipertahankan sehingga tampil modern dan meyakinkan.

### 4.2 Preliminary Color Tokens
| Token Name | Hex Value | Peran & Penggunaan |
| :--- | :--- | :--- |
| `--color-canvas` | `#FFFFFF` | Latar utama halaman agar terasa bersih dan lapang |
| `--color-canvas-subtle` | `#F5F7F8` | Latar antar-seksi (alternating bands) dan blok artikel |
| `--color-surface-mist` | `#E9EDEF` | Permukaan card lembut dan badge kategori |
| `--color-slate` | `#7A8086` | Aksen Matte Cool Slate Grey sesuai referensi klien |
| `--color-slate-deep` | `#596066` | Variasi slate gelap untuk elemen dekoratif dan label netral |
| `--color-accent` | `#2EBFA5` | Signature Mint-Teal untuk tombol CTA utama, highlight aktif, dan fokus |
| `--color-accent-hover` | `#239B85` | Kondisi hover/active tombol Mint-Teal dengan kontras lebih kuat |
| `--color-accent-tint` | `#E6F7F4` | Latar lembut untuk callout, pill badge, dan kotak disclaimer |
| `--color-ink` | `#1E2428` | Deep Charcoal untuk judul dan teks utama (kontras tinggi di atas putih) |
| `--color-ink-muted` | `#4B535A` | Teks paragraf sekunder, metadata artikel, dan label form |
| `--color-border` | `#DDE3E6` | Garis pemisah tipis antar elemen dan border input form |

> **Catatan Aksesibilitas CTA:** Untuk teks di atas tombol `--color-accent` (`#2EBFA5`), gunakan `#102A26` (teks gelap kontras tinggi) atau gunakan `--color-accent-hover` / `#1D7E6D` apabila memakai teks putih `#FFFFFF` agar rasio kontras tetap memenuhi WCAG AA. Detail final dikunci di `docs/DESIGN-SYSTEM.md` saat tahap implementasi.

### 4.3 Tipografi & Pedoman Visual
- **Display / Heading Font:** Editorial serif modern yang berwibawa dan elegan (kandidat: `Cormorant Garamond` atau `Lora`), dikemas lokal via `@fontsource`.
- **Body / UI Font:** Clean humanist/geometric sans-serif berkarakter jernih (kandidat: `Plus Jakarta Sans` atau `Inter`) untuk kenyamanan membaca paragraf edukasi dan angka tabular.
- **Pedoman Fotografi & Imagery:**
  - Gunakan foto personal branding founder yang natural dan berwibawa, foto konsultasi tatap muka/daring, gaya hidup sehat (aktivitas ringan, persiapan makanan utuh seimbang), serta ritual hidrasi atau nutrisi harian di gelas/wadah netral tanpa label merek apa pun.
  - Komposisi foto menggunakan pencahayaan alami, warna kulit realistis, dan tone yang harmonis dengan palet putih/abu-abu/mint.

---

## 5. Information Architecture, Routing & Bilingual (i18n) Spec

Situs menggunakan arsitektur **Hybrid Multi-Page Astro**: Homepage sebagai halaman flagship komprehensif (bagian A–H, Form Konsultasi, Footer), ditambah direktori **Healthy Aging Journal** khusus untuk membaca daftar dan detail artikel SEO.

### 5.1 Peta Rute Resmi (EN & ID)
| Halaman / Tujuan | Rute English (Default) | Rute Bahasa Indonesia | Catatan |
| :--- | :--- | :--- | :--- |
| **Homepage Flagship** | `/` | `/id/` | Memuat Section A–J lengkap |
| **About Us** | `/#about` | `/id/#about` | Smooth scroll ke bagian About |
| **Our Approach** | `/#approach` | `/id/#approach` | Smooth scroll ke 4 Pilar Pendekatan |
| **Wellness Programs** | `/#programs` | `/id/#programs` | Smooth scroll ke daftar program |
| **Contact / Consultation** | `/#consultation` | `/id/#consultation` | Smooth scroll ke form konsultasi WA |
| **Healthy Aging Index** | `/healthy-aging` | `/id/healthy-aging` | Daftar seluruh artikel + filter topik |
| **Article Detail** | `/healthy-aging/[slug]` | `/id/healthy-aging/[slug]` | Halaman artikel penuh dari Content Collection |

### 5.2 Spesifikasi Astro i18n & Language Switcher (`EN | ID`)
- **Konfigurasi Astro:** `i18n: { defaultLocale: 'en', locales: ['en', 'id'], routing: { prefixDefaultLocale: false } }`.
- **Perilaku Switcher di Navbar & Footer:**
  1. Pada Homepage: beralih antara `/` dan `/id/` sambil mempertahankan anchor hash jika pengguna sedang berada di seksi tertentu.
  2. Pada Index Blog: beralih langsung antara `/healthy-aging` dan `/id/healthy-aging`.
  3. Pada Halaman Artikel: mencocokkan field `translationKey` pada frontmatter Markdown agar `/healthy-aging/fat-loss-for-women-over-35` mengarah tepat ke `/id/healthy-aging/fat-loss-wanita-usia-35-ke-atas` (fallback ke index blog locale tujuan bila artikel padanan tidak tersedia).
- **Konsistensi Navigasi Lintas Halaman:** Ketika pengguna mengklik tautan anchor seperti `Our Approach` dari dalam halaman `/healthy-aging/[slug]`, tautan mengarah ke `/#approach` (untuk EN) atau `/id/#approach` (untuk ID).

---

## 6. Functional Requirements & Copywriting Blueprint (Section A–J)

Seluruh naskah di bawah ini telah disusun mengikuti standar anti-slop copywriting dan bebas klaim medis.

### A. NAVBAR (Sticky Minimal Header)
- **Komponen Kiri:** Wordmark/logo `MY FAVORITE` dengan sub-tag kecil `AGE WELL TRANSFORMATION`.
- **Menu Tengah (6 Item Wajib):**
  - **EN:** `Home` | `About Us` | `Our Approach` | `Wellness Programs` | `Healthy Aging` | `Contact`
  - **ID:** `Beranda` | `Tentang Kami` | `Pendekatan` | `Program Wellness` | `Healthy Aging` | `Kontak`
- **Komponen Kanan:** Language Switcher `EN | ID` + Tombol CTA `BOOK A CONSULTATION` (EN) / `JADWALKAN KONSULTASI` (ID) yang mengarah ke `#consultation`.
- **Mobile Navigation:** Menu drawer bersih dengan target sentuh >= `44px`, menampilkan ke-6 menu, switcher `EN | ID`, dan tombol CTA utama.

### B. HERO SECTION
- **Headline EN (Exact from Brief):**
  `Age Well. Feel Strong. Live Better.`
- **Subheadline EN (Exact from Brief):**
  `Discover a smarter approach to fat loss, metabolic health, and healthy aging through personalized wellness guidance.`
- **Primary CTA EN (Exact from Brief):**
  `START YOUR WELLNESS JOURNEY` (mengarah ke `#consultation`)
- **Secondary Micro-Link EN:**
  `Explore Our Approach` (mengarah ke `#approach`)

- **Adaptasi Bahasa Indonesia:**
  - **Headline ID:** `Menua dengan Sehat. Tetap Kuat. Hidup Lebih Bermakna.`
  - **Subheadline ID:** `Temukan pendekatan terstruktur untuk pengelolaan lemak tubuh, kesehatan metabolisme, dan penuaan sehat melalui pendampingan wellness yang personal.`
  - **Primary CTA ID:** `MULAI PERJALANAN WELLNESS ANDA`
  - **Secondary Micro-Link ID:** `Pelajari Pendekatan Kami`

- **Alternatif Headline & CTA untuk Review Klien (Opsional):**
  - *Opsi Variasi EN (Transformation Angle):* `"Stronger Metabolism. Confident Aging After 35."` / CTA: `"BOOK YOUR PERSONAL SESSION"`
  - *Opsi Variasi ID (Direct Clarity Angle):* `"Kelola Lemak Tubuh dan Metabolisme dengan Lebih Terarah."` / CTA: `"KONSULTASI PERSONAL SEKARANG"`

### C. ABOUT MY FAVORITE (`#about`)
- **Eyebrow:** `ABOUT MY FAVORITE` (EN) / `TENTANG MY FAVORITE` (ID)
- **Heading EN:** `Personalized Wellness Built for Women Navigating Midlife Changes`
- **Body Copy EN:**
  `MY FAVORITE helps women aged 35 to 55 build sustainable health habits, support metabolic function, and feel confident as their bodies evolve. Many women find that strict calorie cutting and exhausting workouts stop working in their late thirties and forties. We focus on long-term body composition, practical daily nutrition, and structured personal guidance so you can stay energetic, steady, and strong for years to come.`
- **Heading ID:** `Pendampingan Wellness yang Dirancang untuk Perubahan Tubuh Wanita Usia 35 ke Atas`
- **Body Copy ID:**
  `MY FAVORITE mendampingi wanita usia 35 hingga 55 tahun untuk membangun kebiasaan hidup sehat, menjaga fungsi metabolisme, dan merasa nyaman dengan tubuhnya di setiap tahap usia. Memasuki usia akhir tiga puluhan dan empat puluhan, pola diet ketat sering kali membuat tubuh terasa lelah tanpa hasil yang bertahan lama. Kami mengutamakan perbaikan komposisi tubuh jangka panjang, edukasi nutrisi praktis, serta pendampingan personal agar Anda tetap bugar dan bertenaga setiap hari.`

### D. OUR APPROACH (`#approach`) — 4 Pilar Utama
- **Section Heading EN:** `Four Pillars of Sustainable Body Transformation`
- **Section Heading ID:** `Empat Pilar Transformasi Kesehatan Jangka Panjang`

| Pilar | Judul EN | Copy EN | Judul ID | Copy ID |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Fat Loss & Body Transformation** | `Prioritize reducing excess body fat while protecting lean muscle mass so your physique stays firm, balanced, and functional.` | **Fat Loss & Transformasi Tubuh** | `Fokus pada penurunan lemak tubuh sambil menjaga massa otot agar bentuk tubuh tetap proporsional, kencang, dan kuat.` |
| **02** | **Metabolic Health** | `Support steady daily energy, balanced blood sugar habits, and efficient nutrient utilization as natural metabolic rhythms shift.` | **Kesehatan Metabolisme** | `Mendukung kestabilan energi harian dan efisiensi kerja metabolisme yang mulai melambat secara alami seiring bertambahnya usia.` |
| **03** | **Healthy Aging** | `Adopt realistic movement, sleep hygiene, and recovery routines that preserve mobility, skin vitality, and daily resilience.` | **Healthy Aging** | `Menerapkan pola gerak, kualitas tidur, dan pemulihan tubuh untuk menjaga vitalitas, kelenturan fisik, dan kebugaran jangka panjang.` |
| **04** | **Nutrition & Wellness Support** | `Pair everyday whole-food planning with targeted nutritional support selected specifically for your individual routine.` | **Dukungan Nutrisi & Wellness** | `Memadukan pola makan harian bergizi seimbang dengan rekomendasi dukungan nutrisi yang disesuaikan dengan kebutuhan pribadi Anda.` |

### E. OUR WELLNESS PROGRAMS (`#programs`)
Bagian ini menampilkan **3 Program Pendampingan Terstruktur** (tanpa daftar harga barang atau nuansa katalog). Klik tombol CTA pada kartu program akan membawa pengguna ke `#consultation` sekaligus mengisi pilihan *Tujuan Konsultasi* secara otomatis.

1. **Program 01 — Metabolic Reset & Weight Management Foundation**
   - **Cocok Untuk:** Wanita usia 35–55 yang mengalami berat badan sulit turun atau energi mudah turun di siang hari.
   - **Fokus & Manfaat (EN):** `Initial lifestyle assessment, practical macronutrient awareness, daily hydration targets, and structured 1-on-1 check-ins.`
   - **Fokus & Manfaat (ID):** `Pemetaan gaya hidup awal, penataan komposisi gizi harian, pola hidrasi, serta evaluasi rutin secara personal.`
   - **CTA:** `Inquire About Metabolic Program` (EN) / `Tanyakan Program Metabolisme` (ID)

2. **Program 02 — Lean Body & Fat Loss Transformation**
   - **Cocok Untuk:** Wanita yang ingin menurunkan persentase lemak tubuh secara sehat sambil mempertahankan kekuatan dan massa otot.
   - **Fokus & Manfaat (EN):** `Protein-prioritized meal structure, strength-friendly activity planning, and personalized nutritional support guidance.`
   - **Fokus & Manfaat (ID):** `Pengaturan asupan protein seimbang, panduan aktivitas penjaga otot, dan dukungan nutrisi terukur sesuai rutinitas harian.`
   - **CTA:** `Inquire About Transformation Program` (EN) / `Tanyakan Program Transformasi` (ID)

3. **Program 03 — Healthy Aging & Vitality Mentoring**
   - **Cocok Untuk:** Wanita yang sudah memiliki kebiasaan dasar cukup baik namun ingin menjaga vitalitas, stamina, dan penuaan sehat jangka panjang.
   - **Fokus & Manfaat (EN):** `Long-term longevity habits, sleep and stress rhythm alignment, and ongoing lifestyle mentoring.`
   - **Fokus & Manfaat (ID):** `Pembentukan kebiasaan longevity jangka panjang, penyelarasan ritme tidur serta stres, dan pendampingan gaya hidup berkelanjutan.`
   - **CTA:** `Inquire About Vitality Mentoring` (EN) / `Tanyakan Program Healthy Aging` (ID)

### F. WHY MY FAVORITE (`#why-my-favorite`)
Menampilkan 5 keunggulan utama sesuai brief:

1. **Personalized Wellness Approach / Pendekatan Wellness Personal**
   - EN: `Every recommendation begins with your current routine, schedule, and health priorities.`
   - ID: `Setiap panduan disusun mengikuti jadwal kerja, kebiasaan makan, dan kondisi tubuh Anda saat ini.`
2. **Holistic Lifestyle Guidance / Panduan Gaya Hidup Menyeluruh**
   - EN: `Nutrition, daily movement, rest, and stress habits are addressed together as one connected routine.`
   - ID: `Pola makan, aktivitas fisik, kualitas istirahat, dan pengelolaan stres ditata sebagai satu kesatuan harian.`
3. **Focus on Long-Term Wellness / Fokus Kesehatan Jangka Panjang**
   - EN: `Build habits you can maintain comfortably in your forties, fifties, and beyond.`
   - ID: `Membangun kebiasaan sehat yang nyaman dijalani secara konsisten hingga usia matang.`
4. **Nutrition and Lifestyle Education / Edukasi Nutrisi dan Gaya Hidup**
   - EN: `Understand the reasoning behind food choices and metabolic care so you stay confident making daily decisions.`
   - ID: `Memahami alasan di balik pilihan nutrisi dan perawatan metabolisme agar Anda mandiri dalam mengambil keputusan harian.`
5. **Supportive Consultation / Konsultasi yang Mendukung**
   - EN: `Receive calm, judgment-free personal guidance and regular check-ins as you progress.`
   - ID: `Pendampingan personal yang ramah, mendengarkan tanpa menghakimi, dan hadir mendampingi progres Anda.`

### G. FOUNDER / PERSONAL BRANDING (`#founder`)
Menampilkan profil founder sebagai figur terpercaya di balik brand. Seluruh data spesifik disiapkan melalui satu berkas konfigurasi terpusat (`src/data/site.ts`) agar mudah diperbarui klien:
- **Elemen UI Wajib:**
  - Foto portrait profesional founder (rasio `4:5`, pencahayaan lembut, tone natural).
  - `[CLIENT INPUT]` Nama Lengkap Founder & Gelar/Sertifikasi (jika ada).
  - `[CLIENT INPUT]` Cerita Singkat & Latar Belakang Founder.
  - `[CLIENT INPUT]` Filosofi Wellness Founder.
  - `[CLIENT INPUT]` Alasan Membangun MY FAVORITE – AGE WELL TRANSFORMATION.
  - Highlight Quote singkat dari Founder.
- **Draft Copy Placeholder (EN / ID):** Disediakan kalimat pengantar netral bertanda `[Draft Placeholder — Ganti dengan kisah asli Founder di src/data/site.ts]`.

### H. EDUCATION / HEALTHY AGING JOURNAL (`#healthy-aging` & `/healthy-aging/[slug]`)
- **Homepage Preview:** Menampilkan judul seksi, pengantar singkat, 3 kartu artikel pilihan (*featured*), dan tombol `View All Articles` (`/healthy-aging`) / `Lihat Semua Artikel` (`/id/healthy-aging`).
- **Halaman Indeks Edukasi:** Filter kategori interaktif ringan (*All*, *Fat Loss*, *Metabolic Health*, *Healthy Aging*, *Nutrition*, *Muscle Mass*), menampilkan seluruh artikel beserta waktu baca dan ringkasan.
- **5 Artikel SEO Wajib (Masing-masing versi EN & ID = 10 berkas konten):**

| # | Slug EN | Judul EN | Slug ID | Judul ID | Fokus & Sudut Bahasan (Non-Medis) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `fat-loss-for-women-over-35` | *Fat Loss for Women Over 35: Why Sustainable Habits Matter* | `fat-loss-wanita-usia-35-ke-atas` | *Fat Loss untuk Wanita Usia 35+: Mengapa Kebiasaan Berkelanjutan Lebih Efektif* | Mengapa defisit kalori ekstrem kontraproduktif di usia 35+, peran protein & aktivitas harian dalam menjaga komposisi tubuh. |
| 2 | `how-to-support-metabolic-health` | *How to Support Metabolic Health Naturally Each Day* | `cara-mendukung-kesehatan-metabolisme` | *Cara Mendukung Kesehatan Metabolisme Secara Alami Setiap Hari* | Memahami faktor gaya hidup yang memengaruhi metabolisme (tidur cukup, hidrasi, jalan kaki rutin, manajemen stres, kecukupan nutrisi). |
| 3 | `healthy-aging-for-women` | *Healthy Aging for Women: Building Strength and Vitality* | `healthy-aging-untuk-wanita` | *Healthy Aging untuk Wanita: Menjaga Kekuatan dan Vitalitas Tubuh* | Konsep menua dengan bugar melalui pemeliharaan fungsi otot, kepadatan aktivitas, asupan mikronutrien seimbang, dan kualitas pemulihan. |
| 4 | `nutrition-and-weight-management` | *Nutrition and Weight Management Through Nutrient Quality* | `nutrisi-dan-manajemen-berat-badan` | *Nutrisi dan Manajemen Berat Badan: Kualitas Gizi di Atas Angka Kalori* | Kualitas nutrisi, keseimbangan piring makan (protein, serat, lemak sehat), rasa kenyang lebih lama, dan peran dukungan nutrisi praktis. |
| 5 | `maintaining-muscle-mass` | *Maintaining Muscle Mass as You Age: The Foundation of Mobility* | `menjaga-massa-otot-seiring-usia` | *Menjaga Massa Otot Seiring Bertambahnya Usia sebagai Fondasi Kebugaran* | Hubungan massa otot dengan pembakaran energi basal, postur tubuh, latihan beban ringan, serta kecukupan protein harian. |

- **Struktur Wajib Halaman Detail Artikel:**
  - Breadcrumb (`Home > Healthy Aging > [Judul]`)
  - Kategori, Tanggal Terbit, Estimasi Waktu Baca (`readingTime`)
  - Body artikel terstruktur (`H2`, `H3`, poin ringkas)
  - Kotak ajakan lembut di akhir artikel (*"Want personalized guidance for your goals?"* → tombol menuju `#consultation`)
  - *Non-Medical Wellness Disclaimer* khusus artikel.

### I. CONSULTATION & CONTACT SECTION (`#consultation` — Zero-Backend WhatsApp Flow)
Seluruh tombol CTA (`BOOK A CONSULTATION`, `START YOUR WELLNESS JOURNEY`, dan CTA Program) mengarah ke bagian ini atau melakukan *pre-fill* fokus program.

- **Form Fields:**
  1. **Full Name / Nama Lengkap** (text, required)
  2. **Age Range / Rentang Usia** (select: `Under 35`, `35–44`, `45–55`, `55+`)
  3. **Primary Wellness Goal / Fokus Tujuan** (select: `Fat Loss & Body Transformation`, `Metabolic Health`, `Healthy Aging & Longevity`, `Weight Management`, `Nutrition & Wellness Support`)
  4. **Preferred Consultation Time or Note / Catatan atau Preferensi Waktu** (textarea, optional)

- **Alur Interaksi Client-Side (Zero Backend):**
  1. Saat form disubmit, validasi field wajib secara inline menggunakan pesan error aksesibel (`aria-invalid` & `aria-live="polite"`).
  2. Susun template pesan terstruktur sesuai bahasa aktif (**EN** atau **ID**):
     - **Template EN:**
       `Hello MY FAVORITE team, I would like to book a personal wellness consultation.`
       `Name: {name}`
       `Age Range: {ageRange}`
       `Primary Goal: {goal}`
       `Notes: {notes}`
     - **Template ID:**
       `Halo tim MY FAVORITE, saya ingin menjadwalkan konsultasi wellness personal.`
       `Nama: {name}`
       `Rentang Usia: {ageRange}`
       `Fokus Tujuan: {goal}`
       `Catatan: {notes}`
  3. Encode pesan dan buka `https://wa.me/{whatsappNumber}?text={encodedMessage}` melalui tab baru (`window.open(..., '_blank', 'noopener,noreferrer')`).
  4. **Fallback Popup-Blocker:** Segera tampilkan panel konfirmasi berisi tautan langsung `<a>` bertuliskan *"Open WhatsApp Directly"* / *"Buka WhatsApp Langsung"* serta tombol *"Copy Message"* / *"Salin Pesan"* agar pengguna tetap dapat melanjutkan jika browser memblokir popup otomatis.

- **Direct Contact Card:** Menampilkan nomor WhatsApp terformat, alamat email konsultasi, jam operasional respons konsultasi, dan tautan media sosial dari `src/data/site.ts`.

### J. FOOTER
- **Kolom 1:** Identitas brand `MY FAVORITE – AGE WELL TRANSFORMATION` + deskripsi singkat positioning.
- **Kolom 2:** Quick Links (Home, About Us, Our Approach, Wellness Programs, Healthy Aging, Contact).
- **Kolom 3:** Informasi Kontak & Jam Layanan Konsultasi + Language Switcher `EN | ID`.
- **Bagian Bawah (Full Width):** *Non-Medical Wellness Disclaimer* sesuai bahasa aktif + baris hak cipta `© 2026 MY FAVORITE – AGE WELL TRANSFORMATION. All rights reserved.`

---

## 7. Technical & SEO Specification (Astro JS)

### 7.1 Astro Content Collections Schema
Menggunakan Astro Content Layer (`src/content.config.ts`) dengan koleksi `articles` (Markdown) tervalidasi Zod:
```ts
{
  title: z.string(),
  description: z.string().max(165),
  locale: z.enum(['en', 'id']),
  translationKey: z.string(),
  category: z.enum([
    'fat-loss',
    'metabolic-health',
    'healthy-aging',
    'nutrition',
    'muscle-mass'
  ]),
  publishedAt: z.coerce.date(),
  updatedAt: z.coerce.date().optional(),
  readingTime: z.string(),
  coverImage: image(),
  coverAlt: z.string(),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
}
```
- Konvensi direktori konten: `src/content/articles/en/*.md` dan `src/content/articles/id/*.md`.

### 7.2 SEO, Metadata & Structured Data
- **Tag Head Wajib di `BaseLayout.astro`:** `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<link rel="alternate" hreflang="en">`, `<link rel="alternate" hreflang="id">`, `<link rel="alternate" hreflang="x-default">`, serta OpenGraph (`og:title`, `og:description`, `og:image`, `og:locale`) dan Twitter Card.
- **Sitemap & Indexing:** Integrasi `@astrojs/sitemap` dengan konfigurasi `i18n` serta berkas `public/robots.txt` yang menunjuk ke `sitemap-index.xml`.
- **JSON-LD Schema:**
  - `Organization` & `ProfessionalService` (non-medical wellness consultancy) di Homepage.
  - `Article` + `BreadcrumbList` di setiap halaman detail artikel `/healthy-aging/[slug]` dan `/id/healthy-aging/[slug]`.

### 7.3 Media Optimization & JavaScript Boundary
- Seluruh gambar lokal diimpor melalui `astro:assets` (`<Image />` / `<Picture />`) untuk konversi otomatis ke WebP/AVIF, dimensi eksplisit (`width`/`height`) pencegah CLS, dan `loading="eager"` khusus gambar Hero above-the-fold.
- **Zero-JS by Default:** Tidak memuat library UI framework tambahan (tanpa React/Vue/Svelte). Seluruh interaktivitas dijalankan menggunakan HTML/CSS semantik dan skrip TypeScript vanilla minimal untuk:
  1. Toggle menu navigasi mobile.
  2. Filter kategori artikel pada halaman indeks blog.
  3. Auto-fill dropdown program + builder pesan form konsultasi WhatsApp.

---

## 8. Non-Functional Requirements & Quality Targets

1. **Performance (Lighthouse Mobile & Desktop):**
   - Performance >= `95`, Accessibility >= `95`, Best Practices >= `95`, SEO = `100`.
   - Total JavaScript payload di browser di bawah `15 KB` (gzipped).
2. **Accessibility (WCAG 2.1 AA):**
   - Struktur landmark HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), urutan heading berjenjang (`H1` tunggal per halaman), visible `:focus-visible` ring berwarna `#2EBFA5`, serta kepatuhan `prefers-reduced-motion: reduce`.
3. **Responsive Breakpoints:**
   - Diuji bersih pada lebar layar `360px`, `390px`, `768px`, `1024px`, `1280px`, dan `1440px` tanpa *horizontal overflow*.
4. **Automated Compliance Verification:**
   - Sebelum rilis produksi, jalankan pemeriksaan statis (search check) terhadap seluruh folder `src/` untuk memastikan tidak ada merek produk pihak ketiga yang tercantum dan tidak ada frasa klaim pengobatan penyakit.

---

## 9. Client Asset & Configuration Dependencies

Seluruh data bisnis dan aset milik klien dipusatkan di `src/data/site.ts` dan `src/assets/` agar dapat diganti sekali tanpa menyentuh template UI:

| Item Dependensi | Sumber Sementara (Fase Build Awal) | Lokasi Konfigurasi | Aksi Klien Sebelum Live |
| :--- | :--- | :--- | :--- |
| **Nomor WhatsApp Resmi** | Placeholder nomor dummy (`6281200000000`) | `src/data/site.ts` | Isi nomor WhatsApp aktif format internasional tanpa `+` |
| **Email & Sosmed Kontak** | Placeholder email/handle (`hello@myfavoritewellness.example`) | `src/data/site.ts` | Perbarui dengan kanal resmi klien |
| **Profil & Bio Founder** | Placeholder terstruktur bertanda `[CLIENT INPUT]` | `src/data/site.ts` | Kirim nama lengkap, kredensial, cerita singkat, filosofi, dan quote |
| **Foto Founder & Lifestyle** | Foto stok kurasi bebas label merek pihak ketiga | `src/assets/images/` | Ganti dengan foto pemotretan resmi founder & konsultasi |
| **Domain Produksi** | `https://myfavoritewellness.example` | `astro.config.mjs` (`site`) | Isi domain produksi asli untuk `canonical` & `sitemap` |

---

## 10. Acceptance Criteria & Next Milestones

### 10.1 Acceptance Criteria Keseluruhan Proyek
- [ ] Nol penyebutan merek produk pihak ketiga di seluruh halaman, URL, kode, aset, dan metadata.
- [ ] Nol klaim medis, nol janji penurunan berat badan pasti, dan nol tampilan katalog/harga/MLM.
- [ ] Seluruh Section A–J tampil utuh pada `/` (EN) dan `/id/` (ID) menggunakan palet Cool Matte Slate Grey + Signature Mint-Teal + Crisp White + Deep Charcoal.
- [ ] 5 artikel edukasi wajib tersedia lengkap dalam Bahasa Inggris dan Bahasa Indonesia melalui Astro Content Collections, terhubung dua arah via `translationKey`.
- [ ] Seluruh tombol CTA membuka atau mengarahkan ke form konsultasi `#consultation` yang menghasilkan tautan WhatsApp valid dengan pesan terisi otomatis beserta fallback tombol manual.
- [ ] Build produksi `astro build` berhasil tanpa galat TypeScript maupun broken links, dan lolos checklist uji manual responsif + aksesibilitas.

### 10.2 Roadmap Tahapan Kerja
1. **Tahap 1 — PRD (`docs/PRD.md`)** *(Dokumen ini — Menunggu Persetujuan Kenzo)*
2. **Tahap 2 — `$project-bootstrap`** — Inisialisasi proyek Astro 5 + Tailwind v4 + Bun serta scaffolding workspace AI (`.agents/rules`, `.agents/skills`, `AGENTS.md`, `docs/PROJECT-STRUCTURE.md`, `docs/DESIGN-SYSTEM.md`, dan sistem tracking perubahan).
3. **Tahap 3 — Technical Plan (`docs/plans/PLAN*.md`)** — Penyusunan fase eksekusi rinci, diagram Mermaid, dan penetapan mode eksekusi.
4. **Tahap 4 — Implementasi & Verifikasi** — Pembangunan layout, komponen, konten bilingual EN/ID, uji statis/build, dan panduan pengujian UI manual.
