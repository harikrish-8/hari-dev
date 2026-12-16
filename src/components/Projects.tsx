import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { ProjectPreview } from "@/components/ProjectPreview";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardVariant = "feature" | "stacked";

function ProjectCard({
  project,
  variant,
  reversed = false,
}: {
  project: Project;
  variant: ProjectCardVariant;
  reversed?: boolean;
}) {
  const isFeature = variant === "feature";
  const isLongTitle = project.title.length > 38;

  const content = (
    <div
      className={cn(
        "relative z-10 flex flex-col",
        isFeature
          ? cn(
              "order-1 p-7 sm:p-9 lg:col-span-5 lg:justify-center lg:p-10 xl:p-12",
              reversed && "lg:order-2",
            )
          : "flex flex-1 flex-col p-6 sm:p-7",
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className="font-mono text-[11px] font-medium tracking-[0.18em]"
          style={{ color: "var(--project)" }}
        >
          {project.number}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-white/[0.08]" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]">
          {project.category}
        </span>
      </div>

      <h3
        className={cn(
          "text-balance font-semibold uppercase leading-[0.98] tracking-[-0.035em] text-foreground",
          isFeature
            ? "mt-5 text-[2.05rem] sm:text-[2.5rem] lg:text-[2.65rem] xl:text-[2.9rem]"
            : isLongTitle
              ? "mt-5 text-[1.35rem] sm:text-[1.55rem]"
              : "mt-5 text-[1.65rem] sm:text-[1.95rem]",
        )}
      >
        {project.title}
      </h3>

      <p
        className={cn(
          "mt-4 leading-7 text-muted",
          isFeature ? "max-w-md text-[15px]" : "text-[14.5px]",
        )}
      >
        {project.description}
      </p>

      <div
        className={cn(
          "mt-6 border-t border-white/[0.06] pt-5",
          isFeature && "max-w-lg",
        )}
      >
        <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-zinc-500">
          What it does
        </p>
        <ul
          className={cn(
            "mt-3.5 grid grid-cols-1 gap-x-5 gap-y-2.5 min-[420px]:grid-cols-2",
            isFeature && "lg:grid-cols-1 xl:grid-cols-2",
          )}
        >
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-[13px] leading-5 text-zinc-300"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: "var(--project)" }}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] leading-4 text-zinc-400"
          >
            {tech}
          </span>
        ))}
      </div>

      <div
        className={cn(
          "flex flex-wrap items-center justify-between gap-3",
          isFeature ? "mt-7 lg:mt-8" : "mt-auto pt-7",
        )}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/projects/${project.id}`}
            aria-label={`View details for ${project.title}`}
            className="project-link inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-foreground"
          >
            <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
            View Details
            <ArrowUpRight
              aria-hidden="true"
              className="project-link-arrow h-4 w-4 shrink-0"
            />
          </Link>
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-transparent px-3 text-xs font-medium text-zinc-400 transition-colors hover:border-white/10 hover:bg-white/[0.03] hover:text-foreground"
            >
              <SiGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full border border-white/[0.06] bg-white/[0.02] px-3 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
              Concept project
            </span>
          )}
        </div>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600 sm:inline">
          Project {project.number} / {projects.length.toString().padStart(2, "0")}
        </span>
      </div>
    </div>
  );

  const preview = (
    <div
      className={cn(
        "relative overflow-hidden bg-[#0c0c0f]",
        isFeature
          ? cn(
              "order-2 flex items-center border-t border-line p-4 sm:p-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-8",
              reversed && "lg:order-1",
            )
          : "shrink-0 border-b border-line p-4 sm:p-5",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-[0.16] blur-[90px]"
        style={{ backgroundColor: "var(--project)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c0c0f] to-transparent"
      />

      <div className="relative w-full">
        <ProjectPreview id={project.id} />
      </div>

      <span className="absolute bottom-2.5 right-3.5 z-10 rounded-full border border-white/[0.06] bg-[#0c0c0f]/80 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/35 backdrop-blur-sm sm:bottom-3.5 sm:right-5">
        Concept preview
      </span>
    </div>
  );

  return (
    <article
      style={{ "--project": project.color } as CSSProperties}
      className={cn(
        "project-card group relative h-full overflow-hidden rounded-[28px] border border-line bg-surface",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 z-0 h-72 w-72 rounded-full opacity-0 blur-[100px] transition-opacity duration-500 group-hover:opacity-[0.14]"
        style={{ backgroundColor: "var(--project)" }}
      />

      <div
        className={cn(
          "relative z-10 h-full",
          isFeature ? "grid lg:grid-cols-12" : "flex flex-col",
        )}
      >
        {content}
        {preview}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-space relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[440px] w-[440px] rounded-full bg-accent/[0.045] blur-[130px]"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-title"
            index="03"
            eyebrow="SELECTED WORK"
            title={
              <>
                Ideas turned into{" "}
                <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                  applications.
                </em>
              </>
            }
          />
          <p className="max-w-sm text-sm leading-7 text-muted lg:pb-2 lg:text-right">
            Six builds spanning full-stack platforms, AI/ML concepts, analytics,
            studio websites, and embedded Li-Fi communication.
          </p>
        </div>

        <div className="mt-14 space-y-5 lg:mt-16 lg:space-y-6">
          <Reveal>
            <ProjectCard project={projects[0]} variant="feature" />
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            <Reveal delay={0.05} className="h-full">
              <ProjectCard project={projects[1]} variant="stacked" />
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <ProjectCard project={projects[2]} variant="stacked" />
            </Reveal>
          </div>

          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            <Reveal delay={0.05} className="h-full">
              <ProjectCard project={projects[3]} variant="stacked" />
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <ProjectCard project={projects[4]} variant="stacked" />
            </Reveal>
          </div>

          <Reveal>
            <ProjectCard project={projects[5]} variant="feature" reversed />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
