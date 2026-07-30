import { Link } from "react-router-dom";

import { DEFAULT_LANG, useI18n } from "../i18n/index.jsx";

export default function NotFound() {
  const { t, lang } = useI18n();
  const home = `/${lang ?? DEFAULT_LANG}`;

  return (
    <main className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <p className="text-6xl font-extrabold text-accent">
          {t("notFound.code")}
        </p>
        <h1 className="mt-4 text-2xl font-bold text-heading">
          {t("notFound.title")}
        </h1>
        <Link
          to={home}
          className="mt-8 inline-block rounded-lg bg-accent px-5 py-2.5 font-semibold text-base transition-opacity hover:opacity-90"
        >
          {t("notFound.back")}
        </Link>
      </div>
    </main>
  );
}
