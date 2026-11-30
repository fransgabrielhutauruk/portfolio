# 01. Rencana Proyek & Arsitektur (Seamless Dark Flow Edition)

Dokumen ini merangkum strategi perencanaan, *positioning*, dan arsitektur teknis untuk web portfolio **Frans** sebagai **Fresh Graduate Full-Stack Developer** dengan antarmuka **Seamless Dark Flow & Scroll-Triggered Reveal** beraksen Emerald.

---

## 1. Tujuan & Positioning Utama

- **Target Audiens**: HRD / Technical Recruiter, Engineering Manager, dan calon klien *freelance* di **Indonesia**.
- **Bahasa Pengantar**: Bahasa Indonesia dengan istilah teknis/header standar industri (`/SELECTED WORK`, `/CAPABILITIES`, `/EXPERIENCE`).
- **Positioning Keahlian**: **Full-Stack Web Developer** dengan spesialisasi utama pada ekosistem **PHP & Laravel** (Laravel, Livewire/Inertia, Vue/React, MySQL/PostgreSQL), serta menguasai teknologi frontend modern (**SvelteKit & Tailwind CSS**).
- **Gaya Antarmuka**: **Seamless Dark Flow & Scroll-Triggered Reveal** dalam balutan **Full Dark Mode + Aksen Hijau Emerald**. Antar section mengalir alami dipisahkan *hairline emerald divider* dengan animasi masuk saat *scroll* ke bawah.

---

## 2. Tech Stack Web Portfolio

| Komponen | Teknologi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Framework** | **SvelteKit (Svelte 5)** + TypeScript | Sangat ringan, reaktivitas *runes* Svelte 5 dan Svelte *actions* memudahkan pembuatan interaksi *scroll-triggered reveal*, *carousel* proyek/sertifikasi, dan komponen modular. |
| **Styling** | **Tailwind CSS v4** | Mendukung penuh tata letak responsif, efek *outline stroke text*, *backdrop blur*, dan tema gelap beraksen Emerald. |
| **Ikon** | **Lucide Svelte** (`lucide-svelte`) | Ikon tajam untuk panah `↗`, sosial media, dan indikator interaktif. |
| **Manajemen Konten** | **Static TypeScript Data** (`src/lib/data/portfolio.ts`) | Seluruh proyek, kategori filter, keahlian, pengalaman, dan sertifikasi disimpan dalam satu file terstruktur tanpa perlu database eksternal. |
| **Deployment** | **Vercel** (`@sveltejs/adapter-vercel`) | *Zero-configuration deployment* langsung dari GitHub dan 100% gratis. |

---

## 3. Struktur Direktori Proyek

```text
frans-portfolio/
├── docs/                                    # Dokumentasi perencanaan, desain, & template konten
│   ├── 01-project-plan.md
│   ├── 02-design-system-and-wireframe.md
│   └── 03-content-template.md
├── static/                                  # Aset statis publik
│   ├── images/
│   │   ├── foto-profile.webp                # Foto profil cutout
│   │   └── projects/                        # Screenshot proyek & varian responsif
│   └── cv-frans.pdf                         # File CV terbaru untuk diunduh HRD
├── src/
│   ├── app.css                              # Konfigurasi Tailwind CSS, font, & utilitas animasi
│   ├── app.html                             # Template HTML utama & meta SEO
│   ├── lib/
│   │   ├── actions/
│   │   │   └── reveal.ts                    # Aksi Svelte IntersectionObserver (downward-only reveal)
│   │   ├── components/                      # Komponen Section Modular
│   │   │   ├── CursorDot.svelte             # Kursor interaktif khusus desktop
│   │   │   ├── Navbar.svelte                # Header navigasi floating pill + active section tracking
│   │   │   ├── HeroSection.svelte           # Section Hero: teks outline/solid + foto cutout + tombol sosial/CV
│   │   │   ├── AboutSection.svelte          # Section /ABOUT: profil singkat, pendidikan, bahasa, & bacaan
│   │   │   ├── ExperienceSection.svelte     # Section /EXPERIENCE: timeline pengalaman profesional
│   │   │   ├── WorkSection.svelte           # Section /SELECTED WORK: carousel proyek pilihan
│   │   │   ├── CapabilitiesSection.svelte   # Section /CAPABILITIES: daftar keahlian & tech stack interaktif
│   │   │   ├── CertificationsSection.svelte # Section /SERTIFIKASI: carousel sertifikasi & pelatihan
│   │   │   └── ContactSection.svelte        # Footer /MARI TERHUBUNG: CTA WhatsApp, salin email, sosial, & CV
│   │   └── data/
│   │       └── portfolio.ts                 # Pusat seluruh data teks, link, proyek, & sertifikasi
│   └── routes/
│       └── +page.svelte                     # Halaman utama penyusun seluruh section portfolio
├── svelte.config.js
├── package.json
└── tsconfig.json
```
