import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Single source of truth for the deploy path. The GitHub Pages URL is
// https://jusero1.github.io/<REPO_NAME>/, so the app is served under
// `/<REPO_NAME>/`. The router reads this same value via import.meta.env.BASE_URL
// (see src/main.jsx), so base and router basename can never drift apart.
const REPO_NAME = "portafolio-analitica";

export default defineConfig({
  base: `/${REPO_NAME}/`,
  plugins: [react(), tailwindcss()],
});
