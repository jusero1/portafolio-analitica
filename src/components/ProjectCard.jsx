import { useI18n } from "../i18n/index.jsx";

const STATUS_STYLES = {
  live: "border-accent/40 bg-accent/10 text-accent-soft",
  library: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  planned: "border-border bg-surface-2 text-muted",
};

export default function ProjectCard({ project }) {
  const { t } = useI18n();
  const statusStyle = STATUS_STYLES[project.status] ?? STATUS_STYLES.planned;

  return (
    <article
      className={`flex flex-col rounded-2xl border bg-surface p-6 transition-colors hover:border-accent/50 ${
        project.featured ? "border-accent/40" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-mono text-lg font-semibold text-heading">
          {project.name}
        </h3>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyle}`}
        >
          {t(`projects.status.${project.status}`)}
        </span>
      </div>

      <p className="mt-2 text-xs font-medium uppercase tracking-wide text-accent">
        {project.layer} · {project.axis}
      </p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-body">
        {project.tagline}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-surface-2 px-2 py-1 text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex gap-3 text-sm font-semibold">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="text-heading underline-offset-4 hover:text-accent-soft hover:underline"
        >
          {t("projects.links.code")} ↗
        </a>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            {t("projects.links.demo")} ↗
          </a>
        )}
      </div>
    </article>
  );
}
