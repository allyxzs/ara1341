# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1341 Classic Cinema Guide (Guia de Cinema
  Clássico), family 13xx Cultura, Memória & Futuro.
- Built-in catalog of 20 classics (1922–1973) with title, year,
  director, themes, moods, runtime, an original one-line story and
  three-act structure notes.
- Ranked recommendations by mood, themes, maximum runtime and era,
  a screening path for the evening (doors 19:00, intermissions) and
  an evening summary.
- CLI: `demo`, `recommend <request.json>`, `catalog`, `grafico`,
  `serve`, `--version`.
- Local API on 127.0.0.1:13410 (`/api/health`, `/api/demo`,
  `/api/catalog`, `POST /api/recommend`) and a trilingual velvet-red
  cinema room (EN default, PT, ES) with a saved language preference.
- Deterministic demo (fixed romantic request, 2026-12-17) and chart.
