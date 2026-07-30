import { useI18n } from "../i18n/index.jsx";
import LanguageToggle from "./LanguageToggle.jsx";

const GITHUB_URL = "https://github.com/jusero1";

export default function Navbar() {
  const { t } = useI18n();
  const links = [
    { href: "#focus", label: t("nav.focus") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#about", label: t("nav.about") },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-base/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-bold text-heading">
          <span className="grid size-7 place-items-center rounded-md bg-accent text-sm text-base">
            js
          </span>
          <span className="tracking-tight">jusero1</span>
        </a>

        <div className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-heading"
            >
              {link.label}
            </a>
          ))}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-heading"
          >
            {t("nav.code")}
          </a>
        </div>

        <LanguageToggle />
      </nav>
    </header>
  );
}
