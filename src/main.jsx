import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import { I18nProvider } from "./i18n/index.jsx";
import "./index.css";

// The router basename comes from Vite's base (import.meta.env.BASE_URL), the
// single source of truth declared in vite.config.js. Trailing slash trimmed so
// react-router treats it as a clean prefix.
const basename = import.meta.env.BASE_URL.replace(/\/$/, "");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <I18nProvider>
        <App />
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
);
