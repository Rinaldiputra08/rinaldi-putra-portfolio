---
title: Film Rights & Revenue Platform
summary: Internal system for a film company to manage licensing contracts, distribution rights, release schedules and automated revenue sharing.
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
    label: Films managed
highlights:
  - Contracts, licensors, markets and license periods
  - Acquired-rights payments and film costs
  - Revenue schemes with automatic revenue-share calculation
  - Recoup pools across groups of films
  - Release and streaming-home schedules
  - Roles, permissions, impersonation and audit log
---

## The problem

Film licensing deals were tracked in spreadsheets: who holds which rights, in which market, for how long, what was paid, and how revenue is split once a film earns money. The calculations were manual, slow and easy to get wrong.

## What I built

- **Rights catalogue**: films, cast, directors, genres, licensors and contracts, with acquired rights per market, platform and license period.
- **Costs and payments**: film costs by category and the payment schedule for acquired rights.
- **Revenue engine**: configurable revenue schemes, revenue entries per film and an automatic calculation of each party's share, stored with a detailed breakdown.
- **Recoup pools**: groups of films whose costs are recouped together before profit is shared.
- **Scheduling**: release schedules and the streaming app's home-page banners on a calendar view.
- **Admin CMS** in React (Inertia): role-based access, user impersonation for support, an activity log on every change, PDF exports and file storage on S3.

## Result

The finance and acquisition teams manage the rights, costs and revenue of more than 500 films in one system instead of spreadsheets, and revenue-share reports are generated automatically.
