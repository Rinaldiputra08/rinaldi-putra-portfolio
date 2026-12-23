---
title: Platform Royalti Musik
summary: Sistem royalti untuk label musik yang mengubah pendapatan dari platform streaming menjadi laporan royalti untuk artis dan komposer, dengan approval biaya dan portal analitik untuk partner.
category: Musik · Keuangan
role: Backend Developer
period: 2024 (4 bulan)
status: Live, internal
stack: [Laravel, Orchid, MySQL, Blade]
tags: [Laravel, Finance]
featured: true
order: 5
highlights:
  - Lagu, artis, komposer, dan partner
  - Pendapatan per platform streaming, dengan kurs mata uang
  - Biaya lagu, biaya platform, dan biaya tertunggak
  - Advance royalti yang dipotong dari pendapatan berikutnya
  - Alur approval untuk biaya dan advance
  - Laporan royalti, ringkasan, dan laporan konsolidasi
---

## Masalah

Label musik menerima pendapatan dari banyak platform streaming (DSP) dalam mata uang berbeda. Setiap artis dan komposer harus menerima laporan royalti yang akurat setelah dipotong biaya dan advance, dan partner terus menanyakan angkanya.

## Yang saya bangun

- **Katalog**: lagu yang terhubung dengan artis, komposer, dan partner yang menaungi mereka.
- **Pendapatan dan biaya**: pendapatan per platform dengan **kurs mata uang**, input pendapatan manual, serta biaya lagu, biaya platform, dan biaya tertunggak.
- **Advance royalti**: uang muka untuk artis dipotong dari pendapatan mereka berikutnya.
- **Alur approval**: biaya dan advance harus disetujui approver yang ditunjuk sebelum masuk ke laporan.
- **Laporan**: laporan royalti, ringkasan royalti, laporan biaya, dan laporan konsolidasi, ditambah metrik pendapatan di dashboard admin.
- **Portal partner**: partner login untuk melihat analitik per lagu, artis, komposer, dan platform, serta mengunduh laporan royalti mereka sendiri.

## Hasil

Artis, komposer, dan partner mendapatkan laporan royalti dan analitik dari portal, tanpa harus bertanya ke tim finance label.
