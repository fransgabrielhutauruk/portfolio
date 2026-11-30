# 02. Sistem Desain & Wireframe (Seamless Dark Flow Edition)

Dokumen ini menetapkan panduan visual dan mekanisme interaksi untuk tema **Full Dark Mode + Aksen Hijau Emerald** pada profil **Full-Stack Developer**.

---

## 1. Mekanisme Utama: "Seamless Dark Flow & Downward-Only Scroll Reveal"

Setiap section mengalir secara vertikal dalam dokumen normal tanpa efek tumpang-tindih (*sticky stacking*), dipisahkan oleh garis gradien emerald tipis (`.section-divider`) agar transisi antar-bagian terasa bersih, lapang, dan konsisten di Desktop maupun Mobile.

- Saat pengunjung melakukan *scroll* ke bawah, judul, subjudul, dan kartu section muncul secara bertahap melalui aksi `use:reveal` (`IntersectionObserver`), sementara *watermark* latar belakang bergerak dengan efek kedalaman halus (`.watermark-parallax`). Saat *scroll* kembali ke atas, konten tetap statis dan siap diputar ulang pada *scroll* ke bawah berikutnya.
- Untuk menjaga pemisahan visual dalam mode gelap penuh (*Full Dark Mode*), warna latar tiap section dibuat **bergantian secara kontras halus** antara **Deep Obsidian (`#09090b`)**, **Rich Charcoal (`#11141b`)**, dan **Deep Emerald-Black (`#07120e` / `#0c1110`)**.

---

## 2. Palet Warna (Full Dark Mode + Emerald Green)

| Elemen | Kode Warna / Class Tailwind | Kegunaan |
| :--- | :--- | :--- |
| **Section Obsidian** | `#09090b` (`bg-[#09090b]`) | Hero & Keahlian (`/CAPABILITIES`) |
| **Section Charcoal** | `#11141b` / `#0d1016` | Proyek Unggulan (`/SELECTED WORK`) & Kontak/CTA |
| **Section Emerald-Black** | `#0c1110` / `#07120e` / `#0b1110` | Tentang (`/ABOUT`), Pengalaman (`/EXPERIENCE`), & Sertifikasi |
| **Aksen Utama (Emerald)** | `#10b981` (`emerald-500`) / `#34d399` (`emerald-400`) | Titik status aktif, garis aksen, *hover state*, & badge |
| **Watermark Background Text** | `rgba(255,255,255,0.032)` | Teks raksasa di belakang judul section (`ABOUT`, `EXPERIENCE`, `PROJECTS`, `CAPABILITIES`, `CREDENTIALS`) |
| **Teks Utama & Sekunder** | `#f4f4f5` (`zinc-100`) & `#a1a1aa` (`zinc-400`) | Tipografi kontras tinggi dan deskripsi |

---

## 3. Spesifikasi Tiap Section

### Section 1: Hero Section (`#hero`)
```text
+-------------------------------------------------------------------------+
|  [● Tersedia untuk Proyek / Full-Time]   Work [04]  Skills [04]  Exp    [Hubungi Saya ↗]
|                                                                         |
|      F R A N S   D E V E L O P E R                                      |
|   (Outline Stroke)     (Solid White/Emerald Fill)                       |
|                                                                         |
|                           +-------------------+                         |
|                           |   Foto Cutout     |                         |
|  Full-Stack Developer     |   Close-up        |     [ GitHub    ]       |
|  Spesialis ekosistem      |   (Grayscale ->   |     [ LinkedIn  ]       |
|  Laravel & UI modern      |    Color Hover)   |     [ WhatsApp  ]       |
|                           |                   |     [ Unduh CV  ]       |
|  [ Mari Berkolaborasi ↗ ] +-------------------+                         |
+-------------------------------------------------------------------------+
```
- **Navbar Atas**:
  - Kiri: Pill badge `[● Tersedia untuk Kerja / Proyek]` dengan titik hijau menyala.
  - Tengah: Menu navigasi dengan angka superscript (`Work [04]`, `Skills [04]`, `Experience [05]`, `Contact`).
  - Kanan: Tombol pil `[Mari Bicara ↗]` (dengan aksen hijau emerald).
- **Tipografi Raksasa**: Nama depan menggunakan efek *outline stroke* transparan, dan nama belakang/role menggunakan *solid fill* tegas.
- **Foto Cutout Tengah Bawah**: Foto setengah badan tanpa latar belakang (*transparent PNG* atau bingkai menyatu) yang menampilkan efek *grayscale* dan berubah menjadi berwarna saat disentuh kursor.
- **Kiri Bawah**: Jabatan `Full-Stack Developer`, ringkasan 2 baris, dan tombol pil `[Lihat Karya ↗]`.
- **Kanan Bawah**: Deretan tombol pil vertikal untuk akses langsung ke `GitHub`, `LinkedIn`, `WhatsApp`, dan `Unduh CV`.

---

### Section 2: `/SELECTED WORK` — Proyek Unggulan (`#work`)
Menampilkan proyek Full-Stack terpilih dalam carousel horizontal interaktif:
- **Header**: Watermark raksasa `PROJECTS` di latar belakang + judul tegas `/SELECTED WORK` di tengah.
- **Bar Filter & Aksi**:
  - Kiri: Tab filter kategori (`Semua`, `Proyek Nyata / Skripsi`, `Eksplorasi`).
  - Kanan: Tombol pil `[Lihat GitHub ↗]`.
- **Grid 2 Kolom Kartu Proyek**:
  - Gambar *preview* aplikasi di bagian atas kartu dengan badge kategori di pojok kiri atas (`REAL PROJECT` / `FULL-STACK`).
  - Judul proyek tegas + deskripsi singkat fitur full-stack (1–2 kalimat).
  - Deretan *pill tags* *tech stack* di bawah (`Laravel 11`, `Livewire`, `MySQL`, `Tailwind`) serta tombol langsung menuju **Live Demo ↗** dan **Source Code ↗** di tab baru.

---

### Section 3: `/CAPABILITIES` — Keahlian & Tech Stack Full-Stack (`#capabilities`)
Menampilkan daftar keahlian teknis berbasis baris interaktif (*accordion*):
- **Header**: Watermark raksasa `CAPABILITIES` + judul `/KEAHLIAN & TECH STACK`.
- **Daftar Baris Interaktif (Accordion / Hover Bar)**:
  1. `01 / BACKEND & EKOSISTEM LARAVEL` (`PHP, Laravel, Livewire, Inertia.js, REST API, Auth & RBAC`)
  2. `02 / FRONTEND & INTERACTIVE UI` (`SvelteKit, Vue/React, Tailwind CSS, JavaScript/TypeScript`)
  3. `03 / DATABASE & ARSITEKTUR DATA` (`MySQL, PostgreSQL, Eloquent ORM, Perancangan ERD & Optimasi Query`)
  4. `04 / TOOLS, TESTING & DEPLOYMENT` (`Git & GitHub, Postman, Composer, Docker Dasar, Vercel, Linux/VPS`)
- **Interaksi**: Saat salah satu baris diklik/di-*hover*, baris tersebut membuka blok kontras gelap beraksen hijau emerald lengkap dengan penjelasan singkat, daftar badge *tech stack*, dan kartu visual!

---

### Section 4: `/EXPERIENCE` & `/CREDENTIALS` (`#experience` & `#certifications`)
Menampilkan riwayat pengalaman profesional serta sertifikasi resmi dengan latar **Deep Emerald-Black**:
- **Header**: Watermark raksasa `EXPERIENCE` / `CREDENTIALS` + judul `/EXPERIENCE` dan `/SERTIFIKASI & PELATIHAN`.
- **Daftar Timeline & Carousel**:
  - Menampilkan **Pengalaman Magang / Proyek** dalam timeline vertikal dan **Sertifikasi Resmi (BNSP, Udemy, Master.dev, HackerRank)** dalam carousel horizontal.
  - Kiri: Nama Institusi / Sertifikasi & Peran di bawahnya.
  - Kanan: Rentang waktu (`2024 – 2026`, dll.) + ikon tautan kredensial.

---

### Section 5: Call-to-Action & Kontak (`#contact`)
Menutup halaman sebagai footer interaksi langsung:
- **Tengah**:
  - Pill badge `[● Tersedia untuk Full-Time & Freelance]`
  - Judul besar: **`TERTARIK BERKOLABORASI?`** (atau `HAVE A PROJECT IN MIND?`)
  - Subjudul ajakan kerja sama untuk HRD / Klien.
  - Deretan tombol aksi langsung: **`[Chat WhatsApp ↗]`**, **`[Salin Email (1-Click Copy)]`**, dan **`[Unduh CV ↗]`**.
- **Bawah**: Tipografi raksasa nama Anda (`FRANS DEVELOPER`) di bagian dasar footer.
