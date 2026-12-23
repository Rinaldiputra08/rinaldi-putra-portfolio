---
title: KlikFilm Ticketing & Merchandise
summary: Dua layanan untuk platform streaming, tiket bioskop dengan sinkron jadwal dari mitra dan toko merchandise, masing-masing dengan API dan CMS sendiri.
category: Ticketing · E-commerce
role: Backend Developer (API + CMS)
period: 2026
status: Live, internal
stack: [Laravel, Inertia.js, React, MySQL, REST API]
tags: [Laravel, React, Payments]
featured: true
order: 3
highlights:
  - Sinkron jadwal tayang dari mitra bioskop
  - Pencocokan film antar katalog mitra
  - Order, promo, dan notifikasi pembayaran
  - Invoice mitra dan penyesuaian order
  - Katalog produk dengan opsi dan varian
  - Keranjang, alamat member, dan ongkos kirim
---

## Masalah

Platform streaming ingin penggunanya bisa membeli tiket bioskop dan merchandise resmi tanpa keluar dari aplikasi. Artinya perlu menarik jadwal tayang dari beberapa mitra bioskop dan menjalankan toko online, sebagai dua layanan yang terpisah.

## Yang saya bangun

**Layanan tiket**

- **Sync terjadwal** yang mengambil data bioskop, studio, dan jadwal tayang dari API mitra, dengan alias kota dan pemetaan atribut untuk menyeragamkan data tiap mitra.
- **Pencocokan film** yang menyarankan penggabungan saat mitra mencantumkan film yang sama dengan nama berbeda.
- Order dengan riwayat event, promo, notifikasi pembayaran, penyesuaian order, dan **invoice mitra**.
- Fitur member: watchlist, bioskop favorit, dan pengingat film.

**Layanan merchandise**

- Katalog produk dengan kategori, gambar, **opsi, dan varian**.
- Keranjang, profil dan alamat member, serta perhitungan ongkos kirim.

Kedua layanan punya REST API untuk aplikasi dan CMS React (Inertia) untuk tim operasional.

## Hasil

Kedua layanan sudah live. Tim operasional mengelola mitra bioskop, jadwal tayang, order, dan katalog produk dari CMS, bukan lagi secara manual.
