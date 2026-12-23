---
title: AI English Tutor
summary: Aplikasi belajar bahasa Inggris berbasis AI, dengan speech recognition, penilaian pengucapan, kurikulum adaptif, dan permainan kata.
category: AI · EdTech
role: Backend Developer
period: Agu 2026 – Sekarang
status: Live, internal
stack: [Laravel, Laravel AI, Google Speech, React, Inertia.js]
tags: [Laravel, AI, React]
featured: true
order: 2
highlights:
  - Speech-to-text dan penilaian pengucapan
  - Evaluasi jawaban lisan dan tulisan dengan LLM
  - Level kurikulum, unit, dan skenario latihan
  - Item review dengan spaced repetition
  - Permainan teka-teki silang dan sambung kata
  - Pencatatan pemakaian untuk mengontrol biaya AI
---

## Masalah

Pelajar perlu latihan berbicara, bukan hanya membaca. Memberi masukan yang berguna soal pengucapan dan jawaban biasanya butuh tutor manusia, dan itu sulit diperbesar skalanya.

## Yang saya bangun

- **Pipeline suara**: audio ditranskrip dengan **Google Speech** lalu dibandingkan dengan teks yang diharapkan untuk menilai pengucapan.
- **Evaluasi AI**: jawaban dinilai oleh LLM lewat **Laravel AI**, dengan halaman prompt testing di CMS untuk menyetel prompt dengan aman.
- **Materi belajar**: level kurikulum, unit, skenario latihan, dan item review dengan spaced repetition, semuanya dikelola dari CMS.
- **Permainan**: teka-teki silang dan sambung kata untuk setiap level.
- **Pencatatan pemakaian**: setiap panggilan AI dicatat per user sehingga biayanya terlihat dan batasnya bisa diterapkan.

## Hasil

Sudah live untuk penggunaan internal: pelajar berlatih berbicara dan langsung mendapat umpan balik AI tanpa menunggu tutor.
