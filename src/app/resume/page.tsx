import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { PrintResumeButton } from "@/components/PrintResumeButton";
import { focusAreas } from "@/data/focus";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Harikrishnan V — Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning.",
  alternates: {
    canonical: "/resume",
  },
  openGraph: {
    type: "profile",
    title: "Resume | HARI.DEV",
    description:
      "Resume of Harikrishnan V — AI/ML enthusiast and full stack developer.",
    url: "/resume",
  },
  twitter: {
    card: "summary",
    title: "Resume | HARI.DEV",
    description:
      "Resume of Harikrishnan V — AI/ML enthusiast and full stack developer.",
  },
};

function SectionLabel({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#52621f]"
    >
      {children}
    </h2>
  );
}

const linkedinLabel = profile.linkedin.replace(/^https?:\/\/(www\.)?/, "");
const githubLabel = profile.github.url.replace(/^https?:\/\/(www\.)?/, "");

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background text-foreground print:bg-white">
      <header className="border-b border-white/[0.06] print:hidden">
        <div className="container-page flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-3">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-md"
            aria-label="HARI.DEV — back to portfolio"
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
              href="/"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/10 px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back
            </Link>
            <PrintResumeButton />
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="container-page py-10 sm:py-14 print:py-0"
      >
        <article className="resume-sheet mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-[#f4f1e8] text-zinc-900 shadow-[0_35px_120px_-45px_rgba(0,0,0,0.8)] print:max-w-none print:rounded-none print:bg-white print:shadow-none">
          <div aria-hidden="true" className="h-1.5 bg-[#c4f36b]" />

          <header className="border-b border-zinc-900/15 px-7 py-8 sm:px-10 sm:py-10">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-zinc-600">
              Curriculum Vitae
            </p>

            <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-[2.7rem] font-semibold leading-[0.95] tracking-[-0.055em] sm:text-6xl">
                  Harikrishnan V
                  <span className="text-[#52621f]">.</span>
                </h1>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-600">
                  {profile.role}
                </p>
              </div>

              <address className="grid gap-2 text-[13px] not-italic text-zinc-700 lg:text-right">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-zinc-950 lg:justify-end"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-zinc-950 lg:justify-end"
                >
                  <FaLinkedinIn
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {linkedinLabel}
                </a>
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-zinc-950 lg:justify-end"
                >
                  <SiGithub
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {githubLabel}
                </a>
              </address>
            </div>
          </header>

          <div className="grid gap-9 px-7 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
            <section aria-labelledby="resume-profile" className="break-inside-avoid">
              <SectionLabel id="resume-profile">Profile</SectionLabel>
              <p className="mt-4 max-w-2xl text-[15px] leading-7 text-zinc-700">
                Computer Science and Engineering undergraduate specializing in
                Artificial Intelligence and Machine Learning at KGiSL Institute
                of Technology. I enjoy turning ideas into functional digital
                experiences, with project work spanning AI/ML, full-stack
                development, software engineering, data science, and embedded
                systems.
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-7 text-zinc-700">
                My approach is simple: understand the problem, build something
                useful, and keep learning through each experiment.
              </p>
            </section>

            <section
              aria-labelledby="resume-education"
              className="break-inside-avoid lg:border-l lg:border-zinc-900/10 lg:pl-8"
            >
              <SectionLabel id="resume-education">Education</SectionLabel>
              <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.02em]">
                {profile.education.institution}
              </h3>
              <div className="mt-3 space-y-1.5 text-[13px] leading-5 text-zinc-700">
                <p>{profile.education.degree}</p>
                <p>{profile.education.department}</p>
                <p>{profile.education.specialization}</p>
              </div>
              <p className="mt-4 inline-flex rounded-full border border-[#52621f]/25 bg-[#52621f]/[0.07] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#52621f]">
                {profile.education.status}
              </p>
            </section>
          </div>

          <section
            aria-labelledby="resume-skills"
            className="border-t border-zinc-900/15 px-7 py-8 sm:px-10 sm:py-10"
          >
            <SectionLabel id="resume-skills">Technical Skills</SectionLabel>
            <div className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {skillCategories.map((category) => (
                <div key={category.id} className="break-inside-avoid">
                  <h3 className="text-[12px] font-semibold text-zinc-900">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-5 text-zinc-700">
                    {category.techs.map((tech) => tech.name).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="resume-projects"
            className="border-t border-zinc-900/15 px-7 py-8 sm:px-10 sm:py-10"
          >
            <SectionLabel id="resume-projects">Selected Projects</SectionLabel>
            <div className="mt-2 divide-y divide-zinc-900/10">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="break-inside-avoid py-5 first:pt-4 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[14px] font-semibold tracking-[-0.01em]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 max-w-3xl text-[12.5px] leading-5 text-zinc-700">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[10px] leading-5 text-zinc-600">
                      {project.stack.join(" · ")}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.id}`}
                        className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#52621f] transition-colors hover:text-zinc-950"
                      >
                        Details
                        <ArrowUpRight
                          className="h-3 w-3"
                          aria-hidden="true"
                        />
                      </Link>
                      {project.github ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#52621f] transition-colors hover:text-zinc-950"
                        >
                          Repository
                          <ArrowUpRight
                            className="h-3 w-3"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="grid gap-9 border-t border-zinc-900/15 px-7 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
            <section
              aria-labelledby="resume-focus"
              className="break-inside-avoid"
            >
              <SectionLabel id="resume-focus">Areas of Interest</SectionLabel>
              <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {focusAreas.map((area) => (
                  <div key={area.id}>
                    <h3 className="text-[12.5px] font-semibold text-zinc-900">
                      {area.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-5 text-zinc-700">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              aria-labelledby="resume-links"
              className="break-inside-avoid lg:border-l lg:border-zinc-900/10 lg:pl-8"
            >
              <SectionLabel id="resume-links">Find Me Online</SectionLabel>
              <div className="mt-4 grid gap-2 text-[12.5px]">
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-zinc-950"
                >
                  <SiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-700 transition-colors hover:text-zinc-950"
                >
                  <FaLinkedinIn className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 break-all text-zinc-700 transition-colors hover:text-zinc-950"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Email
                </a>
              </div>
            </section>
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-900/15 px-7 py-4 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500 sm:px-10">
            <span>HARI.DEV / Resume</span>
            <span>{profile.name}</span>
          </footer>
        </article>
      </main>
    </div>
  );
}
