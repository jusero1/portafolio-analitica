import { useNavigate } from "react-router-dom";

import { SUPPORTED_LANGS, useI18n } from "../i18n/index.jsx";

/** ES | EN toggle that swaps the language prefix in the URL. */
export default function LanguageToggle() {
  const { lang, setLang } = useI18n();
  const navigate = useNavigate();

  const switchTo = (next) => {
    setLang(next);
    navigate(`/${next}`);
  };

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-border bg-surface p-0.5 text-xs font-semibold"
    >
      {SUPPORTED_LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
              active
                ? "bg-accent text-base"
                : "text-muted hover:text-heading"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
