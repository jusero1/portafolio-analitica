[![Español](https://img.shields.io/badge/lang-Espa%C3%B1ol-0F172A?style=for-the-badge)](./README.md)
[![English](https://img.shields.io/badge/lang-English-06B6D4?style=for-the-badge)](./README.en.md)

[![Deploy](https://github.com/jusero1/portafolio-analitica/actions/workflows/deploy.yml/badge.svg)](https://github.com/jusero1/portafolio-analitica/actions/workflows/deploy.yml)
[![React](https://img.shields.io/badge/React-19-06B6D4)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](./LICENSE)

# portafolio-analitica

> El hub del portafolio: índice, narrativa y sitio web. Sin código de análisis —
> cada tarjeta enlaza a su repositorio satélite y a su demo.

Sitio bilingüe (ES/EN) que presenta el portafolio de analítica de riesgo de
crédito y retención como un solo flujo, no como temas sueltos.

## Enfoque

El portafolio responde dos preguntas del negocio financiero — *¿a quién le presto
y en qué condiciones?* y *¿a quién estoy a punto de perder?* — y ubica cada
proyecto en una capa del ciclo de vida del modelo:

```
Datos → Modelo → Decisión de política → Monitoreo
```

## Proyectos

| Proyecto | Capa | Eje | Estado |
|---|---|---|---|
| [credit-scoring](https://github.com/jusero1/credit-scoring) | Modelo | Riesgo de crédito | Disponible |
| [riskkit](https://github.com/jusero1/riskkit) | Base | Transversal | Librería |
| churn-prediction-uplift | Modelo | Retención | En construcción |
| collections-analytics | Decisión | Riesgo de crédito | En construcción |
| health-network-analytics | Modelo + Decisión | Salud | En construcción |
| sql-riesgo-cobranza | Datos | Riesgo de crédito | En construcción |
| model-monitoring-psi | Monitoreo | Riesgo y retención | En construcción |

El contenido de las tarjetas vive en `src/data/projects.{es,en}.json`; los textos
de interfaz en `src/i18n/locales/{es,en}.json`. Nunca texto de contenido en el JSX.

## Stack técnico

React 19 + Vite + Tailwind v4. i18n propio y ligero (contexto), con rutas por
idioma (`/es`, `/en`) y `hreflang` para indexación. Tema oscuro slate-950 con
acento cyan y tipografía Inter. `localStorage` se usa **solo** para la preferencia
de idioma.

El `base` de Vite y el `basename` del router se derivan de un **único lugar**
(`vite.config.js`), de modo que no pueden desincronizarse y romper las rutas en
producción.

## Desarrollo

```bash
make setup       # npm install
make web-dev     # servidor de desarrollo (Vite)
make web-build   # build de producción + copia index.html → 404.html
make web-preview # previsualizar el build
```

## Despliegue

GitHub Pages vía `.github/workflows/deploy.yml` en cada push a `main`. El paso
`postbuild` copia `index.html` a `404.html` para que el enrutado del lado del
cliente funcione al entrar directo a una ruta o refrescar.

## Estructura

```
portafolio-analitica/
├── index.html                 # hreflang + fuente Inter
├── vite.config.js             # base del repo (única fuente de verdad)
├── src/
│   ├── main.jsx · App.jsx      # router con basename e idioma en la ruta
│   ├── i18n/                   # contexto + locales/{es,en}.json
│   ├── data/                   # projects.{es,en}.json (contenido)
│   ├── components/             # Navbar, Hero, LayerFlow, ProjectCard, …
│   └── pages/                  # Home, NotFound
└── .github/workflows/deploy.yml
```
