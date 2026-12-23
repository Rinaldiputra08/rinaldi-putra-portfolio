---
title: Platform Bioskop Cinetica
summary: Platform tiket dan kasir (POS) untuk bioskop kecil independen, dengan CMS cloud, box office yang tetap jalan offline, dan data penonton live untuk production house.
category: Ticketing · POS
role: Backend Developer (API + CMS)
period: Okt 2024 – Feb 2025 # TODO: konfirmasi
status: Uji coba, belum dirilis
stack: [Laravel, MySQL, Laravel WebSockets, REST API]
tags: [Laravel, Realtime]
featured: true
order: 6
highlights:
  - Teater, studio, denah kursi, dan harga kursi
  - Jadwal tayang, film, produser, distributor, dan rating
  - Server POS lokal per bioskop yang tetap jualan saat offline
  - Login kasir berbasis shift untuk box office
  - Jumlah penonton live untuk production house
  - Role dan permission untuk staf bioskop dan kasir
---

## Masalah

Bioskop lokal kecil di Indonesia sering menjual tiket secara manual atau dengan software desktop lama, dan produser film tidak bisa melihat jumlah penonton filmnya secara langsung. Idenya adalah satu platform terjangkau yang bisa dijalankan bioskop kecil meski internetnya tidak stabil.

## Yang saya bangun

- **API dan CMS cloud**: teater, studio, denah kursi beserta harganya, jadwal tayang, film, pemeran, produser, production house, distributor, dan rating usia, dengan status publish dan akses berbasis role.
- **Backend POS lokal**: server Laravel yang berjalan di tiap bioskop, sehingga box office tetap bisa menjual tiket saat internet putus, lalu **menyinkronkan** film, jadwal, dan penjualan ke cloud.
- **Dukungan box office**: akun kasir dengan buka dan tutup shift, dipakai aplikasi box office desktop untuk tiket, makanan dan minuman, serta gift card.
- **Data realtime**: jumlah penonton dikirim lewat **WebSockets** sehingga production house bisa memantau penjualan tiket saat itu juga.

## Hasil

Platform ini selesai sampai tahap uji coba tetapi tidak dirilis secara komersial.
