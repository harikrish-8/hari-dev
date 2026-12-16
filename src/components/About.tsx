import { Quote } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

export function About() {
  const { about } = profile;
  const [lead, ...rest] = about.paragraphs;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-space relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/4 h-[420px] w-[420px] rounded-full bg-accent/[0.045] blur-[120px]"
      />

      <div className="container-page relative">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="A LITTLE ABOUT ME"
          title={
            <>
              Curiosity drives{" "}
              <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                everything
              </em>{" "}
              I build.
            </>
          }
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Philosophy card */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-7 sm:p-9">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-accent/[0.055] to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-3 select-none font-serif text-[11rem] leading-none text-white/[0.028]"
                >
                  &rdquo;
                </span>

                <div className="relative flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    Operating principle
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-accent/25 bg-accent/[0.08] text-accent">
                    <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <p className="relative mt-8 font-serif text-[2rem] leading-[1.14] tracking-[-0.012em] text-foreground sm:text-[2.4rem]">
                  &ldquo;{about.philosophy}&rdquo;
                </p>

                <div className="relative mt-9 flex items-center gap-3 border-t border-white/[0.06] pt-6">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-accent font-mono text-[11px] font-bold text-zinc-950">
                    HV
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      Builder · Learner · Explorer
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3 px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                <span className="h-1 w-1 rounded-full bg-accent/70" />
                <span>Always learning. Always building.</span>
              </div>
            </div>
          </Reveal>

          {/* Story */}
          <div className="lg:col-span-7">
            <Reveal delay={0.06} className="space-y-5">
              <p className="text-pretty text-[17px] leading-8 text-zinc-200 sm:text-lg sm:leading-9">
                {lead}
              </p>
              {rest.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty text-[15.5px] leading-7 text-muted sm:text-base sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal
              delay={0.1}
              className="mt-10 grid gap-x-6 gap-y-7 border-t border-line pt-8 sm:grid-cols-3"
            >
              {about.highlights.map((highlight) => (
                <div key={highlight.number} className="group">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                      {highlight.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-white/[0.08] transition-colors duration-300 group-hover:bg-accent/40"
                    />
                  </div>
                  <h3 className="mt-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-foreground">
                    {highlight.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {highlight.text}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
