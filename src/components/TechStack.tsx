import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";

/** Bento spans at the lg breakpoint — three balanced rows of 12 columns. */
const CARD_SPANS: Record<string, string> = {
  languages: "lg:col-span-7",
  frontend: "lg:col-span-5",
  backend: "lg:col-span-4",
  "ai-ml": "lg:col-span-8",
  databases: "lg:col-span-5",
  tools: "lg:col-span-7",
};

const PIPELINE_STEPS = ["data", "train", "evaluate", "track"] as const;

export function TechStack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="section-space relative overflow-hidden border-y border-white/[0.045] bg-[#0b0b0e]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[460px] w-[460px] rounded-full bg-accent/[0.05] blur-[130px]"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="stack-title"
            index="02"
            eyebrow="MY TECH ARSENAL"
            title={
              <>
                Tools I use to bring{" "}
                <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                  ideas
                </em>{" "}
                to life.
              </>
            }
          />
          <p className="max-w-sm text-sm leading-7 text-muted lg:pb-2 lg:text-right">
            A working toolkit shaped by projects, experiments, and constant
            curiosity.{" "}
            <span className="text-zinc-300">Always learning — never finished.</span>
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            const isFeatured = category.id === "ai-ml";

            return (
              <Reveal
                key={category.id}
                delay={index * 0.045}
                className={cn("h-full", CARD_SPANS[category.id])}
              >
                <article
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-white/20 sm:p-7",
                    isFeatured && "border-accent/[0.16]",
                  )}
                >
                  {isFeatured ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(196,243,107,0.085),transparent_55%)]"
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-2 select-none font-serif text-[8.5rem] leading-none text-white/[0.028] transition-colors duration-500 group-hover:text-white/[0.045]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={cn(
                          "grid h-10 w-10 shrink-0 place-items-center rounded-xl border text-accent transition-colors duration-300",
                          isFeatured
                            ? "border-accent/30 bg-accent/10"
                            : "border-white/[0.08] bg-white/[0.03] group-hover:border-accent/25",
                        )}
                      >
                        <CategoryIcon className="h-[18px] w-[18px]" />
                      </span>
                      <div>
                        <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-100">
                          {category.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] text-muted">
                          {category.blurb}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-zinc-600">
                      {String(category.techs.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul
                    aria-label={`${category.title} technologies`}
                    className="relative mt-6 flex flex-wrap gap-2"
                  >
                    {category.techs.map((tech) => {
                      const TechIcon = tech.icon;

                      return (
                        <li key={tech.name}>
                          <span
                            className="tech-chip inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-2 text-[12.5px] font-medium text-zinc-300 transition-colors duration-200"
                            style={
                              { "--brand": tech.color } as CSSProperties
                            }
                          >
                            <span aria-hidden="true" className="inline-flex">
                              <TechIcon className="tech-icon h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors duration-200" />
                            </span>
                            {tech.name}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  {isFeatured ? (
                    <div className="relative mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-white/[0.06] pt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      {PIPELINE_STEPS.map((step, stepIndex) => (
                        <span
                          key={step}
                          className="inline-flex items-center gap-2.5"
                        >
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5",
                              stepIndex === 1 && "text-accent",
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                stepIndex === 1 ? "bg-accent" : "bg-zinc-600",
                              )}
                            />
                            {step}
                          </span>
                          {stepIndex < PIPELINE_STEPS.length - 1 ? (
                            <ArrowRight
                              aria-hidden="true"
                              className="h-3 w-3 text-zinc-700"
                            />
                          ) : null}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
