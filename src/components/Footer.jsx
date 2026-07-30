import { useI18n } from "../i18n/index.jsx";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/70 bg-base">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} jusero1 · {t("footer.rights")}
        </p>
        <p>{t("footer.built")}</p>
      </div>
    </footer>
  );
}
