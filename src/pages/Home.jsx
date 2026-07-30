import { useEffect } from "react";

import Hero from "../components/Hero.jsx";
import LayerFlow from "../components/LayerFlow.jsx";
import ProjectGrid from "../components/ProjectGrid.jsx";
import { useI18n } from "../i18n/index.jsx";

export default function Home() {
  const { t } = useI18n();

  // Keep the document title in sync with the active language.
  useEffect(() => {
    document.title = t("meta.title");
  }, [t]);

  return (
    <>
      <Hero />
      <LayerFlow />
      <ProjectGrid />
      <section id="about" className="border-t border-border/70">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            {t("about.title")}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-body">
            {t("about.body")}
          </p>
          <p className="mt-4 border-l-2 border-accent pl-4 text-sm text-muted">
            {t("about.note")}
          </p>
        </div>
      </section>
    </>
  );
}
