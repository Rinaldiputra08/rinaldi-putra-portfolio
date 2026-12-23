---
title: Cinetica Cinema Platform
summary: Ticketing and point-of-sale platform for small independent cinemas, with a cloud CMS, an offline-first box office and live audience data for production houses.
category: Ticketing · POS
role: Backend Developer (API + CMS)
period: Oct 2024 – Feb 2025 # TODO: confirm
status: Pilot, not launched
stack: [Laravel, MySQL, Laravel WebSockets, REST API]
tags: [Laravel, Realtime]
featured: true
order: 6
highlights:
  - Theaters, screens, seat plans and seat pricing
  - Shows, films, producers, distributors and ratings
  - Local POS server per cinema that keeps selling offline
  - Shift-based cashier login for the box office
  - Live audience numbers for production houses
  - Roles and permissions for cinema and POS staff
---

## The problem

Small local cinemas in Indonesia often sell tickets by hand or with old desktop software, and film producers have no live view of how many people watch their films. The idea was one affordable platform that a small cinema can run on a weak internet connection.

## What I built

- **Cloud API and CMS**: theaters, screens, seat plans with seat pricing, shows, films, cast, producers, production houses, distributors and age ratings, with publish states and role-based access.
- **Local POS backend**: a Laravel server that runs inside each cinema, so the box office keeps selling tickets when the internet drops, and **syncs** films, shows and sales with the cloud.
- **Box office support**: cashier accounts with shift start and end, used by the desktop box office app for tickets, food and beverages and gift cards.
- **Realtime data**: audience numbers pushed over **WebSockets** so production houses can follow ticket sales as they happen.

## Result

The platform was completed up to a pilot but was not launched commercially.
