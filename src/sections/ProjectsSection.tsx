import { MoveUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";

function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-3xl scroll-mt-20 border-t border-[var(--card-border)] py-16">
      <SectionHeader
        eyebrow="Projects"
        title="Things I've built."
        intro="Capstone, team and personal work."
      />

      <div className="mt-14 border-t border-[var(--card-border)]">
        {projects.map((project) => (
          <article key={project.name} className="border-b border-[var(--card-border)] py-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-sm font-medium">{project.name}</h3>
              <span className="font-mono text-xs text-[var(--text-faint)]">
                {project.type}
              </span>
            </div>

            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--card-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} live`}
                  className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--text-primary)]"
                >
                  view live <MoveUpRight size={11} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
