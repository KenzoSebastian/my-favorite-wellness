# Siklus Hidup Dokumentasi — MY FAVORITE – AGE WELL TRANSFORMATION

- **Pelacakan Tugas (`.changelog/` + `laporan.md`):**
  - Setiap tugas perubahan kode mencatat 1 entri terpadu di `.changelog/YYYY-MM-DD_<nama_tugas>.md` (YAML frontmatter + tanggal/jam `Asia/Jakarta` WIB + identitas AI agent aktual) dan memperbarui checkpoint di `laporan.md`.
  - Terapkan batas maksimal 5 checkpoint aktif terbaru di `laporan.md`; checkpoint lama yang sudah disetujui dipindahkan ke tabel arsip ringkas.
  - Status awal setelah implementasi dan verifikasi adalah `IMPLEMENTED — AWAITING APPROVAL`.
- **Sinkronisasi Saat Persetujuan:**
  - Setelah pengguna menyetujui hasil fase/tugas, perbarui entri `.changelog/` dan `laporan.md` menjadi `COMPLETED ✅` dengan timestamp persetujuan WIB.
  - Periksa dan sinkronkan `docs/PROJECT-STRUCTURE.md` (serta `docs/DESIGN-SYSTEM.md` bila ada perubahan token/komponen UI) agar 100% sesuai kondisi aktual di disk.
  - Berikan tepat 1 rekomendasi perintah `git add . && git commit -m "..."` 1 baris dalam Bahasa Inggris, tanpa mengeksekusi `git commit` atau `git push` otomatis.
- **Rencana Kerja:** Dokumen perencanaan teknis disimpan di `docs/plans/PLAN<NAMA_UPPERCASE>.md` (dilarang di root proyek).
- **Zero Duplication:** Aturan baru hanya ditulis di 1 berkas paling spesifik dalam `.agents/rules/`; jaga `AGENTS.md` tetap ramping (`<= 45` baris).
