---
title: Film Rights & Revenue Platform
summary: Sistem internal perusahaan film untuk mengelola kontrak lisensi, hak distribusi, jadwal tayang, dan perhitungan bagi hasil otomatis.
category: Media · Internal tools
role: Backend Developer (API + CMS)
period: Jan 2026 – Sep 2026
status: Live, internal
stack: [Laravel, Inertia.js, React, MySQL, Redis, AWS S3]
tags: [Laravel, React, Finance]
featured: true
order: 1
metrics:
  - value: '500+'
    label: Film dikelola
highlights:
  - Kontrak, licensor, market, dan periode lisensi
  - Pembayaran hak siar dan biaya film
  - Skema revenue dengan perhitungan bagi hasil otomatis
  - Recoup pool untuk kelompok film
  - Jadwal rilis dan banner halaman utama aplikasi streaming
  - Role, permission, impersonate, dan audit log
---

## Masalah

Kesepakatan lisensi film dicatat di spreadsheet: siapa memegang hak apa, di market mana, berapa lama, berapa yang sudah dibayar, dan bagaimana pendapatan dibagi saat film menghasilkan uang. Perhitungannya manual, lambat, dan rawan salah.

## Yang saya bangun

- **Katalog hak siar**: film, pemain, sutradara, genre, licensor, dan kontrak, dengan hak yang dibeli per market, platform, dan periode lisensi.
- **Biaya dan pembayaran**: biaya film per kategori dan jadwal pembayaran hak siar.
- **Mesin revenue**: skema revenue yang bisa dikonfigurasi, pencatatan pendapatan per film, dan perhitungan otomatis bagian tiap pihak lengkap dengan rinciannya.
- **Recoup pool**: kelompok film yang biayanya dikembalikan bersama sebelum keuntungan dibagi.
- **Penjadwalan**: jadwal rilis dan banner halaman utama aplikasi streaming dalam tampilan kalender.
- **CMS admin** dengan React (Inertia): akses berbasis role, fitur impersonate untuk support, activity log di setiap perubahan, export PDF, dan penyimpanan file di S3.

## Hasil

Tim finance dan akuisisi mengelola hak, biaya, dan pendapatan lebih dari 500 film dalam satu sistem, bukan lagi di spreadsheet, dan laporan bagi hasil dibuat otomatis.
