---
title: AI English Tutor
summary: An English learning app powered by AI, with speech recognition, pronunciation scoring, an adaptive curriculum and word games.
category: AI · EdTech
role: Backend Developer
period: Aug 2026 – Present
status: Live, internal
stack: [Laravel, Laravel AI, Google Speech, React, Inertia.js]
tags: [Laravel, AI, React]
featured: true
order: 2
highlights:
  - Speech-to-text and pronunciation scoring
  - LLM evaluation of spoken and written answers
  - Curriculum levels, units and practice scenarios
  - Spaced-repetition review items
  - Crossword and word-chain games
  - Usage tracking for AI cost control
---

## The problem

Learners need to practice speaking, not only reading. Giving useful feedback on pronunciation and answers usually needs a human tutor, which does not scale.

## What I built

- **Speech pipeline**: audio is transcribed with **Google Speech** and compared against the expected text to score pronunciation.
- **AI evaluation**: answers are graded by an LLM through **Laravel AI**, with a prompt-testing screen in the CMS to tune prompts safely.
- **Learning content**: curriculum levels, units, practice scenarios and spaced-repetition review items, all managed from the CMS.
- **Games**: crossword puzzles and word-chain games generated for each level.
- **Usage tracking**: every AI call is recorded per user so costs stay visible and limits can be enforced.

## Result

Live for internal use: learners practise speaking and get AI feedback right away, without waiting for a human tutor.
