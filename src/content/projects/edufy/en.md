---
title: Edufy LMS
summary: A multi-tenant learning platform with live classes, try-outs, auto-graded assignments, video courses and online payments.
category: EdTech · LMS
role: Backend Developer (API + CMS)
period: 2022 – 2023
status: Live
stack: [Laravel, MySQL, Zoom SDK, Xendit, Pusher, Firebase, FFmpeg, OpenAI]
tags: [Laravel, Payments, Realtime, AI]
featured: true
order: 4
highlights:
  - AI question generation from uploaded documents
  - Multi-organization setup with a super-admin CMS
  - Zoom live classes inside the browser, no app install
  - Question bank, try-outs and automatic scoring
  - Video processing pipeline for e-learning content
  - Xendit payments, promos, donations and invoices
  - Certificate editor that renders to PDF
metrics:
  - value: '3'
    label: Schools using it
---

## The problem

Schools and course providers needed one platform to run their classes online: schedule sessions, teach live, give assignments and exams, sell courses and track each student's progress, while every organization keeps its own data.

## What I built

I owned the backend and the admin side of the platform:

- **Multi-tenant core**: organizations, teachers, students, classes and schedules, with roles and permissions per organization and a super-admin CMS above them.
- **Live classes**: **Zoom** meetings embedded in the web app, so students join from the browser without installing Zoom, plus realtime chat and notifications through **Pusher** and **Firebase**.
- **Assessment engine**: a question bank, try-outs, assignments, group work and role-play tasks. Scoring runs in background jobs, and answers are checked with fuzzy matching and an **OpenAI**-based spelling check.
- **Video courses**: uploaded videos are processed with **FFmpeg / Bento4** before they are streamed to students.
- **Payments**: **Xendit** integration behind a payment interface, with promos, donations, invoices and transaction reports.
- **Certificates**: a canvas-based certificate editor in the CMS that generates PDFs for students.

## How it is structured

The code is organized in Action classes, repositories and DTOs, with abstract classes and interfaces for external services (payments, video meetings, scoring), so a provider can be swapped without touching business logic. Heavy work such as scoring, enrolment and email runs on queues.

## Result

The platform is live and used by 3 schools to run their classes end to end, from live lessons to exams and certificates.
