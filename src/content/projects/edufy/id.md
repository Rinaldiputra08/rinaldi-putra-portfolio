---
title: Edufy LMS
summary: Platform belajar multi-organisasi dengan kelas live, try-out, penilaian tugas otomatis, kursus video, dan pembayaran online.
category: EdTech · LMS
role: Backend Developer (API + CMS)
period: 2022 – 2023
status: Live
stack: [Laravel, MySQL, Zoom SDK, Xendit, Pusher, Firebase, FFmpeg, OpenAI]
tags: [Laravel, Payments, Realtime, AI]
featured: true
order: 4
highlights:
  - Pembuatan soal otomatis dengan AI dari dokumen
  - Multi-organisasi dengan CMS super admin
  - Kelas live Zoom langsung di browser, tanpa instal aplikasi
  - Bank soal, try-out, dan penilaian otomatis
  - Pipeline pengolahan video untuk e-learning
  - Pembayaran Xendit, promo, donasi, dan invoice
  - Editor sertifikat yang menghasilkan PDF
metrics:
  - value: '3'
    label: Sekolah pengguna
---

## Masalah

Sekolah dan lembaga kursus membutuhkan satu platform untuk menjalankan kelas secara online: menjadwalkan sesi, mengajar live, memberi tugas dan ujian, menjual kursus, dan memantau perkembangan tiap siswa, dengan data tiap organisasi tetap terpisah.

## Yang saya bangun

Saya memegang backend dan sisi admin platform ini:

- **Inti multi-organisasi**: organisasi, guru, siswa, kelas, dan jadwal, dengan role dan permission per organisasi serta CMS super admin di atasnya.
- **Kelas live**: meeting **Zoom** yang tertanam di web, jadi siswa bergabung dari browser tanpa instal Zoom, ditambah chat dan notifikasi realtime lewat **Pusher** dan **Firebase**.
- **Mesin penilaian**: bank soal, try-out, tugas, kerja kelompok, dan roleplay. Penilaian berjalan di background job, dan jawaban dicek dengan fuzzy matching serta spelling check berbasis **OpenAI**.
- **Kursus video**: video yang di-upload diolah dengan **FFmpeg / Bento4** sebelum ditayangkan ke siswa.
- **Pembayaran**: integrasi **Xendit** di balik payment interface, dengan promo, donasi, invoice, dan laporan transaksi.
- **Sertifikat**: editor sertifikat berbasis canvas di CMS yang menghasilkan PDF untuk siswa.

## Struktur kode

Kode disusun dengan Action class, repository, dan DTO, dengan abstract class dan interface untuk layanan eksternal (pembayaran, video meeting, penilaian), sehingga penyedia layanan bisa diganti tanpa mengubah logika bisnis. Proses berat seperti penilaian, pendaftaran siswa, dan email berjalan di queue.

## Hasil

Platform ini sudah live dan dipakai 3 sekolah untuk menjalankan kelas dari awal sampai akhir, mulai dari kelas live sampai ujian dan sertifikat.
