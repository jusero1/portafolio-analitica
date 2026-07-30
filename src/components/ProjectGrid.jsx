import { useI18n } from "../i18n/index.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function ProjectGrid() {
  const { t, projects } = useI18n();

  return (
    <section id="projects" className="border-t border-border/70 bg-base">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-2xl font-bold tracking-tight text-heading sm:text-3xl">
          {t("projects.title")}
        </h2>
        <p className="mt-3 max-w-2xl text-body">{t("projects.subtitle")}</p>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
