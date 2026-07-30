import { useI18n } from "../i18n/index.jsx";

/** The model-lifecycle flow: Data -> Model -> Decision -> Monitoring. */
export default function LayerFlow() {
  const { t } = useI18n();
  const steps = t("focus.steps"); // array of { name, desc }

  return (
    <section id="focus" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
        {t("focus.title")}
      </h2>
      <p className="mt-3 max-w-2xl text-body">{t("focus.subtitle")}</p>

      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step.name}
            className="relative rounded-xl border border-border bg-surface p-5"
          >
            <span className="text-xs font-bold text-accent">0{i + 1}</span>
            <h3 className="mt-1 text-lg font-semibold text-heading">
              {step.name}
            </h3>
            <p className="mt-1 text-sm text-muted">{step.desc}</p>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-accent lg:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
