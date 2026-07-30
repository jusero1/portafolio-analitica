[![Español](https://img.shields.io/badge/lang-Espa%C3%B1ol-0F172A?style=for-the-badge)](./README.md)
[![English](https://img.shields.io/badge/lang-English-06B6D4?style=for-the-badge)](./README.en.md)

[![Deploy](https://github.com/jusero1/portafolio-analitica/actions/workflows/deploy.yml/badge.svg)](https://github.com/jusero1/portafolio-analitica/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-06B6D4)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

# portafolio-analitica

> The portfolio hub: index, narrative and website. No analysis code — each card
> links to its satellite repository and its demo.

A bilingual (ES/EN) site that presents the credit-risk and retention analytics
portfolio as a single flow, not scattered topics.

## Focus

The portfolio answers two questions of the lending business — *who do I lend to,
and on what terms?* and *who am I about to lose?* — and places each project in a
layer of the model lifecycle:

```
Data → Model → Policy decision → Monitoring
```

## Projects

| Project | Layer | Axis | Status |
|---|---|---|---|
| [credit-scoring](https://github.com/jusero1/credit-scoring) | Model | Credit risk | Available |
| [riskkit](https://github.com/jusero1/riskkit) | Base | Cross-cutting | Library |
| churn-prediction-uplift | Model | Retention | In progress |
| collections-analytics | Decision | Credit risk | In progress |
| health-network-analytics | Model + Decision | Health | In progress |
| sql-riesgo-cobranza | Data | Credit risk | In progress |
| model-monitoring-psi | Monitoring | Risk & retention | In progress |

Card content lives in `src/data/projects.{es,en}.json`; interface strings in
`src/i18n/locales/{es,en}.json`. Never content text inside the JSX.

## Tech stack

React 19 + Vite + Tailwind v4. A small custom i18n (context), with
language-prefixed routes (`/es`, `/en`) and `hreflang` for indexing. Dark
slate-950 theme with a cyan accent and Inter typography. `localStorage` is used
**only** for the language preference.

Vite's `base` and the router `basename` derive from a **single place**
(`vite.config.js`), so they cannot drift apart and silently break routing in
production.

## Development

```bash
make setup       # npm install
make web-dev     # dev server (Vite)
make web-build   # production build + copy index.html → 404.html
make web-preview # preview the build
```

## Deployment

GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`. The
`postbuild` step copies `index.html` to `404.html` so client-side routing works
when entering a route directly or refreshing.

## Structure

```
portafolio-analitica/
├── index.html                 # hreflang + Inter font
├── vite.config.js             # repo base (single source of truth)
├── src/
│   ├── main.jsx · App.jsx      # router with basename and language in the path
│   ├── i18n/                   # context + locales/{es,en}.json
│   ├── data/                   # projects.{es,en}.json (content)
│   ├── components/             # Navbar, Hero, LayerFlow, ProjectCard, …
│   └── pages/                  # Home, NotFound
└── .github/workflows/deploy.yml
```
