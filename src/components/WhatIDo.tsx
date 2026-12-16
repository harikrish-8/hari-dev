import type { ReactNode } from "react";
import { Database, MonitorSmartphone, Server } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { focusAreas, type FocusArea } from "@/data/focus";
import { cn } from "@/lib/utils";

const CARD_SPANS = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
] as const;

/* -------------------------------------------------------------------------- */
/*  Bespoke visuals for each focus area                                       */
/* -------------------------------------------------------------------------- */

function NeuralVisual() {
  const inputs = [24, 52, 86, 116];
  const hiddenA = [34, 70, 106];
  const hiddenB = [24, 58, 94, 126];
  const output = 68;

  return (
    <div className="relative h-36 overflow-hidden rounded-2xl border border-white/[0.06] bg-black/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(196,243,107,0.12),transparent_60%)]"
      />
      <div className="absolute left-3.5 top-3 z-10 flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-zinc-500">
        <span className="h-1 w-1 rounded-full bg-accent" />
        neural network · learning in progress
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 420 144"
        className="absolute inset-0 h-full w-full"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {inputs.flatMap((y1, i) =>
          hiddenA.map((y2, j) => (
            <line
              key={`a-${i}-${j}`}
              x1="46"
              y1={y1}
              x2="158"
              y2={y2}
              stroke={i === 1 && j === 1 ? "rgba(196,243,107,0.45)" : "rgba(255,255,255,0.075)"}
              strokeWidth="1"
            />
          )),
        )}
        {hiddenA.flatMap((y1, i) =>
          hiddenB.map((y2, j) => (
            <line
              key={`b-${i}-${j}`}
              x1="158"
              y1={y1}
              x2="282"
              y2={y2}
              stroke={i === 1 && j === 2 ? "rgba(196,243,107,0.4)" : "rgba(255,255,255,0.06)"}
              strokeWidth="1"
            />
          )),
        )}
        {hiddenB.map((y, i) => (
          <line
            key={`c-${i}`}
            x1="282"
            y1={y}
            x2="380"
            y2={output}
            stroke={i === 2 ? "rgba(196,243,107,0.55)" : "rgba(255,255,255,0.07)"}
            strokeWidth="1"
          />
        ))}

        {inputs.map((y, i) => (
          <circle
            key={`i-${i}`}
            cx="46"
            cy={y}
            r="4.5"
            fill="#111114"
            stroke={i === 1 ? "rgba(196,243,107,0.65)" : "rgba(255,255,255,0.22)"}
            strokeWidth="1.2"
          />
        ))}
        {hiddenA.map((y, i) => (
          <circle
            key={`ha-${i}`}
            cx="158"
            cy={y}
            r="5.5"
            fill={i === 1 ? "#C4F36B" : "#111114"}
            stroke={i === 1 ? "#C4F36B" : "rgba(255,255,255,0.22)"}
            strokeWidth="1.2"
          />
        ))}
        {hiddenB.map((y, i) => (
          <circle
            key={`hb-${i}`}
            cx="282"
            cy={y}
            r="5"
            fill={i === 2 ? "#C4F36B" : "#111114"}
            stroke={i === 2 ? "#C4F36B" : "rgba(255,255,255,0.22)"}
            strokeWidth="1.2"
          />
        ))}
        <circle
          cx="380"
          cy={output}
          r="9"
          fill="rgba(196,243,107,0.16)"
          stroke="#C4F36B"
          strokeWidth="1.3"
        />
        <circle cx="380" cy={output} r="3.5" fill="#C4F36B" />
      </svg>
    </div>
  );
}

function StackVisual() {
  const layers = [
    {
      label: "UI",
      note: "React · Next.js",
      icon: MonitorSmartphone,
      className: "w-[82%] self-start",
      accent: false,
    },
    {
      label: "API",
      note: "Django · FastAPI",
      icon: Server,
      className: "w-[92%] self-center",
      accent: true,
    },
    {
      label: "DATA",
      note: "SQL · models",
      icon: Database,
      className: "w-[78%] self-end",
      accent: false,
    },
  ];

  return (
    <div className="flex h-36 flex-col justify-center gap-2 rounded-2xl border border-white/[0.06] bg-black/25 p-3.5">
      {layers.map((layer) => {
        const LayerIcon = layer.icon;

        return (
          <div
            key={layer.label}
            className={cn(
              "flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-transform duration-300 group-hover:translate-x-0.5",
              layer.className,
              layer.accent
                ? "border-accent/25 bg-accent/[0.06]"
                : "border-white/[0.07] bg-white/[0.025]",
            )}
          >
            <LayerIcon
              aria-hidden="true"
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                layer.accent ? "text-accent" : "text-zinc-500",
              )}
            />
            <span className="font-mono text-[9.5px] tracking-[0.16em] text-zinc-300">
              {layer.label}
            </span>
            <span className="ml-auto truncate font-mono text-[9px] text-zinc-500">
              {layer.note}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function CodeVisual() {
  return (
    <div className="h-36 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0a0b0e] p-4 font-mono text-[10.5px] leading-[1.9] text-zinc-500">
      <div className="mb-2 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent/50" />
      </div>
      <p>
        <span className="text-[#9cc2ff]">function</span>{" "}
        <span className="text-zinc-200">buildIdea</span>(idea) {"{"}
      </p>
      <p className="pl-4">
        <span className="text-[#9cc2ff]">const</span> plan ={" "}
        <span className="text-accent">structure</span>(idea);
      </p>
      <p className="pl-4">
        <span className="text-[#9cc2ff]">return</span> ship(
        <span className="text-accent">plan</span>);
      </p>
      <p>{"}"}</p>
    </div>
  );
}

const BARS = [34, 52, 42, 66, 56, 78, 62, 88, 74, 100] as const;

function DataVisual() {
  return (
    <div className="relative h-36 overflow-hidden rounded-2xl border border-white/[0.06] bg-black/25 p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-zinc-500">
          <span className="h-1 w-1 rounded-full bg-[#FFB454]" />
          dataset → insight
        </span>
        <span className="rounded-full border border-white/[0.07] px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-zinc-500">
          exploratory
        </span>
      </div>

      <div className="absolute inset-x-4 bottom-3.5 top-11 flex items-end gap-2">
        {BARS.map((height, index) => (
          <span
            key={index}
            className="min-w-0 flex-1 rounded-t-[3px] transition-opacity duration-300 group-hover:opacity-95"
            style={{
              height: `${height}%`,
              backgroundColor:
                index === BARS.length - 1
                  ? "#C4F36B"
                  : index === BARS.length - 3
                    ? "rgba(196,243,107,0.42)"
                    : "rgba(255,255,255,0.11)",
            }}
          />
        ))}
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 360 80"
        className="pointer-events-none absolute inset-x-4 bottom-3.5 top-11 h-[calc(100%-3.625rem)] w-[calc(100%-2rem)]"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M2 64 C36 58, 48 48, 76 52 S124 40, 152 42 S202 24, 232 28 S292 8, 356 6"
          stroke="rgba(196,243,107,0.65)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="356" cy="6" r="2.5" fill="#C4F36B" />
      </svg>
    </div>
  );
}

const VISUALS: Record<FocusArea["id"], ReactNode> = {
  "ai-ml": <NeuralVisual />,
  "full-stack": <StackVisual />,
  "software-engineering": <CodeVisual />,
  "data-science": <DataVisual />,
};

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export function WhatIDo() {
  return (
    <section
      id="focus"
      aria-labelledby="focus-title"
      className="section-space relative overflow-hidden border-y border-white/[0.045] bg-[#0b0b0e]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[440px] w-[440px] rounded-full bg-accent/[0.05] blur-[130px]"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="focus-title"
            index="04"
            eyebrow="WHAT I DO"
            title={
              <>
                Curiosity,{" "}
                <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                  applied
                </em>{" "}
                across the stack.
              </>
            }
          />
          <p className="max-w-sm text-sm leading-7 text-muted lg:pb-2 lg:text-right">
            Four spaces I keep returning to — each one a different lens for
            solving problems and learning by building.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {focusAreas.map((area, index) => {
            const Icon = area.icon;
            const isFeatured = area.id === "ai-ml";

            return (
              <Reveal
                key={area.id}
                delay={index * 0.05}
                className={cn("h-full", CARD_SPANS[index])}
              >
                <article
                  className={cn(
                    "group relative flex h-full min-h-[330px] flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-6 transition-colors duration-300 hover:border-white/20 sm:p-8",
                    isFeatured && "border-accent/[0.18]",
                  )}
                >
                  {isFeatured ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(196,243,107,0.085),transparent_55%)]"
                    />
                  ) : null}

                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className={cn(
                        "grid h-11 w-11 place-items-center rounded-2xl border transition-colors duration-300",
                        isFeatured
                          ? "border-accent/30 bg-accent/10 text-accent"
                          : "border-white/[0.08] bg-white/[0.03] text-accent group-hover:border-accent/25",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-600 transition-colors duration-300 group-hover:text-accent">
                      {area.number}
                    </span>
                  </div>

                  <div className="relative mt-6 max-w-lg">
                    <h3 className="text-xl font-medium tracking-[-0.025em] text-foreground sm:text-2xl">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {area.description}
                    </p>
                  </div>

                  <div className="relative mt-auto flex flex-col gap-5 pt-8">
                    {VISUALS[area.id]}

                    <div className="flex flex-wrap gap-1.5">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/[0.07] bg-black/20 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-zinc-500"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
