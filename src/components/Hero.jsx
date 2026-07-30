import { useI18n } from "../i18n/index.jsx";

const GITHUB_URL = "https://github.com/jusero1";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70"
    >
      {/* Soft cyan glow behind the headline. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent-soft">
          {t("hero.kicker")}
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl">
          {t("hero.title")}
        </h1>

        <div className="mt-8 flex flex-wrap gap-3">
          {[t("hero.questionA"), t("hero.questionB")].map((q) => (
            <span
              key={q}
              className="rounded-full border border-accent/30 bg-accent/5 px-4 py-2 text-sm font-medium text-accent-soft"
            >
              {q}
            </span>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-lg text-body">{t("hero.subtitle")}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-base transition-opacity hover:opacity-90"
          >
            {t("hero.ctaProjects")}
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-5 py-2.5 font-semibold text-heading transition-colors hover:bg-surface"
          >
            {t("hero.ctaGithub")}
          </a>
        </div>
      </div>
    </section>
  );
}
