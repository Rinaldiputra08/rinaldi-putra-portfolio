---
title: KlikFilm Ticketing & Merchandise
summary: Two services for a streaming platform, cinema ticketing with partner showtime sync and a merchandise store, each with its own API and CMS.
category: Ticketing · E-commerce
role: Backend Developer (API + CMS)
period: 2026
status: Live, internal
stack: [Laravel, Inertia.js, React, MySQL, REST API]
tags: [Laravel, React, Payments]
featured: true
order: 3
highlights:
  - Showtime sync from cinema partners
  - Film matching across partner catalogues
  - Orders, promos and payment notifications
  - Partner invoices and order adjustments
  - Product catalogue with options and variants
  - Cart, member addresses and shipping rates
---

## The problem

The streaming platform wanted its users to buy cinema tickets and official merchandise without leaving the app, which meant pulling showtimes from several cinema partners and running a store, as two independent services.

## What I built

**Ticketing service**

- Scheduled **sync runs** that import cinemas, studios and showtimes from partner APIs, with city aliases and attribute mapping to normalize each partner's data.
- **Film matching** that suggests merges when partners list the same film under different names.
- Orders with an event history, promos, payment notifications, order adjustments and **partner invoices**.
- Member features: watchlist, favourite cinemas and film reminders.

**Merchandise service**

- Product catalogue with categories, images, **options and variants**.
- Cart, member profiles and addresses, and shipping-rate calculation.

Both services have a public REST API for the app and a React (Inertia) CMS for the operations team.

## Result

Both services are live. The operations team runs cinema partners, showtimes, orders and the product catalogue from the CMS instead of by hand.
