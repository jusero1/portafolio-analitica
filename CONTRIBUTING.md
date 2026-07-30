# Contributing

This is a personal portfolio, so contributions are limited to the author. The
guidelines below document the working conventions for consistency across the
hub and its satellites.

## Conventions

- **Languages:** code, variables, functions, branches and commit messages in
  English. `README.md` in Spanish, `README.en.md` in English — update both in the
  same commit.
- **Commits:** Conventional Commits with scope, e.g. `feat(hub): add project card`.
- **Content vs. interface:** project content goes in
  `src/data/projects.{es,en}.json`; interface strings in
  `src/i18n/locales/{es,en}.json`. Never hardcode content text in JSX.
- **Styling:** Tailwind utilities only, no per-component CSS.
- **Routing base:** the deploy base lives only in `vite.config.js`; the router
  reads it via `import.meta.env.BASE_URL`. Do not duplicate it.

## Local setup

```bash
make setup     # npm install
make web-dev   # dev server
make web-build # production build (also writes 404.html)
```
