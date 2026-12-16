import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Layers3,
  Target,
  Telescope,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { ProjectPreview } from "@/components/ProjectPreview";
import { profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: "article",
      title: `${project.title} | HARI.DEV`,
      description: project.description,
      url: `/projects/${project.id}`,
    },
    twitter: {
      card: "summary",
      title: `${project.title} | HARI.DEV`,
      description: project.description,
    },
  };
}

function DetailLabel({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-[var(--project)]">
        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
        {children}
      </h2>
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) {
    notFound();
  }

  const projectIndex = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const hasLongTitle = project.title.length > 38;

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ "--project": project.color } as CSSProperties}
    >
      <header className="border-b border-white/[0.06]">
        <div className="container-page flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-3">
          <Link
            href="/"
            aria-label="HARI.DEV — back to portfolio"
            className="group inline-flex items-center gap-2.5 rounded-md"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-[3px] bg-accent shadow-[0_0_16px_rgba(196,243,107,0.45)] transition-transform duration-300 group-hover:rotate-45"
            />
            <span className="font-mono text-[15px] font-semibold tracking-[0.08em] text-foreground">
              HARI<span className="text-accent">.</span>DEV
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/#projects"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All projects
            </Link>
            <Link
              href={profile.resumeUrl}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/40 hover:text-foreground"
            >
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container-page pb-16 pt-10 sm:pb-24 sm:pt-14">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--project)]">
                Project {project.number} / {projects.length.toString().padStart(2, "0")}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-[var(--project)]/35" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                {project.category}
              </span>
            </div>

            <h1
              className={cn(
                "mt-6 max-w-[20ch] text-balance font-medium leading-[0.98] tracking-[-0.045em] text-foreground",
                hasLongTitle
                  ? "text-[2.15rem] sm:text-[2.9rem] lg:text-[3.15rem]"
                  : "text-[2.55rem] sm:text-[3.4rem] lg:text-[3.8rem]",
              )}
            >
              {project.title}
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-base sm:leading-8">
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] leading-4 text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.context ? (
              <dl className="mt-7 grid gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 sm:grid-cols-2">
                {project.context.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[13px] leading-5 text-zinc-300">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <SiGithub className="h-4 w-4" aria-hidden="true" />
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex min-h-12 items-center rounded-full border border-white/[0.08] bg-white/[0.025] px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Concept project · no public repository
                </span>
              )}
              <Link href="/#contact" className="btn btn-secondary">
                Discuss a project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="project-card group relative overflow-hidden rounded-[26px] border border-line bg-[#0c0c0f] p-3 sm:p-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-[0.16] blur-[90px]"
                style={{ backgroundColor: "var(--project)" }}
              />
              <div className="relative">
                <ProjectPreview id={project.id} />
              </div>
              <div className="relative mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                  Illustrative concept preview
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                  Not a production screenshot
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <section
            aria-labelledby="project-overview"
            className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <DetailLabel icon={Telescope}>Overview</DetailLabel>
            <h2 id="project-overview" className="sr-only">
              Project overview
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-zinc-300 sm:text-base sm:leading-8">
              {project.overview}
            </p>
          </section>

          <section
            aria-labelledby="project-motivation"
            className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-5"
          >
            <DetailLabel icon={Layers3}>Motivation</DetailLabel>
            <h2 id="project-motivation" className="sr-only">
              Project motivation
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-zinc-300">
              {project.motivation}
            </p>
          </section>

          <section
            aria-labelledby="project-objective"
            className="relative overflow-hidden rounded-[24px] border border-[var(--project)]/25 bg-[var(--project)]/[0.055] p-6 sm:p-8 lg:col-span-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[var(--project)]/10 blur-[70px]"
            />
            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[var(--project)]/25 bg-[var(--project)]/10 text-[var(--project)]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="project-objective"
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--project)]"
                >
                  Objective
                </h2>
                <p className="mt-3 max-w-4xl text-[16px] leading-7 text-zinc-200 sm:text-[17px] sm:leading-8">
                  {project.objective}
                </p>
              </div>
            </div>
          </section>

          <section
            aria-labelledby="project-features"
            className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
          >
            <DetailLabel icon={Check}>Key features</DetailLabel>
            <h2 id="project-features" className="sr-only">
              Key features
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3.5 py-3 text-[13.5px] leading-5 text-zinc-300"
                >
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-[var(--project)]/25 bg-[var(--project)]/10 text-[var(--project)]">
                    <Check className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="project-stack"
            className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-5"
          >
            <DetailLabel icon={Wrench}>Technologies</DetailLabel>
            <h2 id="project-stack" className="sr-only">
              Technologies used
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.025] px-3 py-2 font-mono text-[11px] leading-4 text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-6 border-t border-white/[0.06] pt-5 text-[13px] leading-6 text-zinc-500">
              Core tools and concepts used across the project.
            </p>
          </section>

          {project.process ? (
            <section
              aria-labelledby="project-process"
              className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-12"
            >
              <DetailLabel icon={Cpu}>Working process</DetailLabel>
              <h2 id="project-process" className="sr-only">
                Working process
              </h2>
              <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.process.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--project)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[14px] font-medium text-zinc-200">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-5 text-zinc-500">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {project.hardware ? (
            <section
              aria-labelledby="project-hardware"
              className="rounded-[24px] border border-line bg-surface p-6 sm:p-8 lg:col-span-12"
            >
              <DetailLabel icon={Cpu}>Hardware components</DetailLabel>
              <h2 id="project-hardware" className="sr-only">
                Hardware components
              </h2>
              <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {project.hardware.map((component) => (
                  <div
                    key={component}
                    className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3 text-[13px] text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--project)]"
                    />
                    {component}
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {project.note ? (
            <aside
              aria-label="Project scope note"
              className="rounded-[24px] border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6 lg:col-span-12"
            >
              <p className="max-w-4xl text-[13px] leading-6 text-zinc-400">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
                  Scope note
                </span>
                <span className="mt-2 block">{project.note}</span>
              </p>
            </aside>
          ) : null}
        </div>

        <nav
          aria-label="Project navigation"
          className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all projects
          </Link>

          <Link
            href={`/projects/${nextProject.id}`}
            className="group inline-flex items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 text-sm transition-colors hover:border-[var(--project)]/35 hover:bg-white/[0.04] sm:max-w-sm"
          >
            <span>
              <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                Next project
              </span>
              <span className="mt-1 block font-medium text-zinc-200">
                {nextProject.title}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--project)] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </nav>
      </main>
    </div>
  );
}
