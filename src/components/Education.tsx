import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";

export function Education() {
  const { education } = profile;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-space relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 top-1/3 h-[440px] w-[440px] rounded-full bg-accent/[0.045] blur-[130px]"
      />

      <div className="container-page relative">
        <SectionHeading
          id="education-title"
          index="05"
          eyebrow="EDUCATION"
          title={
            <>
              The foundation behind the{" "}
              <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                builder.
              </em>
            </>
          }
        />

        <Reveal className="mt-14 lg:mt-16">
          <article className="relative overflow-hidden rounded-[32px] border border-line bg-surface">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/[0.075] blur-[100px]"
            />

            {/* Top strip */}
            <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] px-6 py-5 sm:px-10">
              <span className="pill border-accent/25 bg-accent/[0.06] text-accent">
                <span
                  aria-hidden="true"
                  className="pulse-soft h-1.5 w-1.5 rounded-full bg-accent"
                />
                {education.status}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                B.E. / CSE / AI &amp; ML
              </span>
            </div>

            <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
              {/* Institution & details */}
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                  Institution
                </p>
                <h3 className="mt-4 max-w-[16ch] text-balance text-[2rem] font-medium leading-[1.04] tracking-[-0.035em] text-foreground sm:text-[2.7rem] lg:text-[3rem]">
                  {education.institution}
                </h3>

                <p className="mt-5 max-w-xl text-[15px] leading-7 text-muted">
                  Undergraduate study in Computer Science and Engineering with a
                  specialization in Artificial Intelligence and Machine Learning
                  — the academic base behind everything I build.
                </p>

                <dl className="mt-8 grid gap-x-8 gap-y-6 border-t border-white/[0.07] pt-8 sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Degree
                    </dt>
                    <dd className="mt-2 text-[15px] leading-6 text-zinc-200">
                      {education.degree}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Status
                    </dt>
                    <dd className="mt-2 flex items-center gap-2 text-[15px] leading-6 text-zinc-200">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                      />
                      {education.status}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Department
                    </dt>
                    <dd className="mt-2 text-[15px] leading-6 text-zinc-200">
                      {education.department}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Specialization
                    </dt>
                    <dd className="mt-2 text-[15px] leading-6 text-zinc-200">
                      {education.specialization}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Degree card */}
              <div className="lg:col-span-5">
                <div className="relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0c0d10]/80 p-6 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full border border-white/[0.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-8 h-44 w-44 rounded-full border border-dashed border-accent/20"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                        Degree
                      </p>
                      <p className="mt-5 font-serif text-[5.2rem] leading-[0.8] tracking-[-0.02em] text-foreground sm:text-[6.4rem]">
                        B.E<span className="text-accent">.</span>
                      </p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-accent/25 bg-accent/[0.08] text-accent">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative mt-8 border-t border-white/[0.07] pt-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent/90">
                      Computer Science &amp; Engineering
                    </p>
                    <p className="mt-2 max-w-xs text-[15px] leading-6 text-zinc-300">
                      Specializing in Artificial Intelligence and Machine
                      Learning.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
