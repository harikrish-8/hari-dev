import type { ReactNode } from "react";
import { Lock } from "lucide-react";
import type { ProjectId } from "@/data/projects";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Shared shell                                                              */
/* -------------------------------------------------------------------------- */

function PreviewShell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "project-preview-inner relative aspect-[16/11] w-full origin-center touch-none select-none overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0b0e] shadow-[0_26px_70px_-32px_rgba(0,0,0,0.95)] sm:aspect-[16/10]",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-2 border-b border-white/[0.06] bg-white/[0.025] px-3">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <div className="mx-auto flex max-w-[70%] items-center gap-1.5 rounded-md border border-white/[0.05] bg-black/25 px-2.5 py-[3px] font-mono text-[8px] text-white/40">
          <Lock className="h-2 w-2 shrink-0" />
          <span className="truncate">{label}</span>
        </div>
        <div className="w-8 shrink-0" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-8">{children}</div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  01 — City Care                                                            */
/* -------------------------------------------------------------------------- */

const CITY_REPORTS = [
  { status: "Assigned", color: "#FFB454", width: "72%" },
  { status: "Resolved", color: "var(--project)", width: "94%" },
] as const;

function CityCarePreview() {
  return (
    <PreviewShell label="citycare.app / dashboard">
      <div className="flex h-full bg-[#07100c] text-white">
        {/* Sidebar */}
        <aside className="hidden w-[15%] shrink-0 flex-col border-r border-white/[0.05] bg-black/20 p-2.5 sm:flex">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-[var(--project)] text-[8px] font-bold text-[#07100c]">
              C
            </span>
            <span className="text-[8px] font-semibold tracking-[0.08em]">
              CITYCARE
            </span>
          </div>

          <div className="mt-3 space-y-1">
            {["Overview", "Reports", "Map", "Analytics"].map((label, i) => (
              <div
                key={label}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[7px]",
                  i === 0
                    ? "bg-[var(--project)]/15 text-[var(--project)]"
                    : "text-white/35",
                )}
              >
                <span
                  className={cn(
                    "h-1 w-1 rounded-full",
                    i === 0 ? "bg-[var(--project)]" : "bg-white/20",
                  )}
                />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-1.5 border-t border-white/[0.05] pt-2">
            <span className="h-4 w-4 rounded-full bg-[var(--project)]/30" />
            <span className="text-[6.5px] leading-tight text-white/45">
              Ward officer
            </span>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:gap-2.5 sm:p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-semibold leading-none sm:text-[11px]">
                Waste operations
              </p>
              <p className="mt-1 text-[7px] text-white/40">
                Live overview · every ward connected
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--project)] px-2 py-1 text-[7px] font-semibold text-[#07100c]">
              <span className="h-1 w-1 rounded-full bg-[#07100c]" />
              New report
            </span>
          </div>

          {/* Status bars */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {[
              { label: "Open reports", width: "58%", value: "Live" },
              { label: "Assigned", width: "74%", value: "In field" },
              { label: "Resolved", width: "90%", value: "On track" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2 py-1.5"
              >
                <p className="truncate text-[6.5px] uppercase tracking-[0.08em] text-white/40">
                  {stat.label}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <span className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="block h-full rounded-full bg-[var(--project)]/85"
                      style={{ width: stat.width }}
                    />
                  </span>
                  <span className="hidden text-[6px] font-medium text-[var(--project)] sm:inline">
                    {stat.value}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Map + recent reports */}
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-2">
            <div className="relative col-span-3 overflow-hidden rounded-xl border border-white/[0.06] bg-[#08140f]">
              <div className="absolute inset-0 bg-grid-fine opacity-40" />

              <div className="absolute left-2 top-2 z-10 flex items-center gap-1 rounded-full border border-white/[0.07] bg-black/40 px-2 py-1 text-[6.5px] text-white/60">
                <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
                Ward map
              </div>

              <svg
                viewBox="0 0 220 150"
                className="absolute inset-0 h-full w-full"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
              >
                <path
                  d="M-10 108 C40 72, 65 122, 110 86 S190 52, 235 76"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="6"
                />
                <path
                  d="M42 -10 C56 36, 80 58, 72 162"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="5"
                />
                <path
                  d="M150 -10 C140 42, 176 82, 160 162"
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="4"
                />
                <path
                  d="M22 140 C60 92, 92 102, 130 70 S180 56, 212 38"
                  stroke="var(--project)"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M70 20 C95 48, 110 64, 130 70 S165 96, 186 122"
                  stroke="var(--project)"
                  strokeOpacity="0.3"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                />
              </svg>

              {[
                { left: "27%", top: "52%" },
                { left: "60%", top: "46%" },
                { left: "82%", top: "80%" },
              ].map((pin) => (
                <span
                  key={`${pin.left}-${pin.top}`}
                  className="absolute z-10 grid h-4 w-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#07100c] bg-[var(--project)]"
                  style={{
                    left: pin.left,
                    top: pin.top,
                    boxShadow:
                      "0 0 0 4px color-mix(in srgb, var(--project) 20%, transparent)",
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#07100c]" />
                </span>
              ))}

              <div className="absolute bottom-2 left-2 z-10 flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/40 px-2 py-1 font-mono text-[6px] uppercase tracking-[0.12em] text-white/45">
                <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
                Resolution evidence attached
              </div>
            </div>

            <div className="col-span-2 flex min-w-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.025] p-2">
              <div className="flex items-center justify-between gap-1">
                <p className="text-[7.5px] font-medium text-white/70">
                  Recent reports
                </p>
                <span className="text-[6.5px] text-[var(--project)]">
                  View all
                </span>
              </div>

              <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5">
                {CITY_REPORTS.map((report) => (
                  <div
                    key={report.status}
                    className="rounded-lg border border-white/[0.05] bg-white/[0.02] p-1.5"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="h-1.5 w-1/2 rounded-full bg-white/15" />
                      <span
                        className="rounded-full px-1.5 py-[2px] text-[5.5px] font-medium"
                        style={{
                          color: report.color,
                          backgroundColor: `color-mix(in srgb, ${report.color} 14%, transparent)`,
                        }}
                      >
                        {report.status}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-1">
                      <span className="h-1 w-2/5 rounded-full bg-white/[0.08]" />
                      <span
                        className="h-1 rounded-full bg-[var(--project)]/40"
                        style={{ width: report.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  02 — LeetTracker                                                          */
/* -------------------------------------------------------------------------- */

const LEADERBOARD = [
  { rank: "01", width: "88%", highlight: true },
  { rank: "02", width: "72%", highlight: false },
  { rank: "03", width: "61%", highlight: false },
  { rank: "04", width: "48%", highlight: false },
] as const;

const DIFFICULTY = [
  { label: "Easy", width: "84%" },
  { label: "Medium", width: "66%" },
  { label: "Hard", width: "46%" },
] as const;

function LeetTrackerPreview() {
  return (
    <PreviewShell label="leettracker.app / analytics">
      <div className="flex h-full flex-col gap-2 bg-[#100d08] p-2.5 text-white sm:gap-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-[var(--project)] font-mono text-[8px] font-bold text-[#171006]">
              L
            </span>
            <span className="text-[9px] font-semibold tracking-[0.06em]">
              LEETTRACKER
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[6.5px] text-white/40">
            <span className="rounded-md bg-[var(--project)]/15 px-1.5 py-1 font-medium text-[var(--project)]">
              Analytics
            </span>
            <span className="hidden rounded-md px-1.5 py-1 sm:inline">
              Leaderboard
            </span>
            <span className="hidden rounded-md px-1.5 py-1 sm:inline">
              Reports
            </span>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-5 gap-2">
          {/* Progress card */}
          <div className="col-span-2 flex min-w-0 flex-col justify-between rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5">
            <div>
              <p className="text-[6.5px] uppercase tracking-[0.12em] text-white/40">
                Class progress
              </p>
              <p className="mt-0.5 text-[8.5px] font-semibold text-white/85">
                Problem solving
              </p>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <div
                className="relative h-14 w-14 shrink-0 rounded-full sm:h-[4.2rem] sm:w-[4.2rem]"
                style={{
                  background:
                    "conic-gradient(var(--project) 0deg 258deg, rgba(255,255,255,0.07) 258deg 360deg)",
                }}
              >
                <div className="absolute inset-[5px] grid place-items-center rounded-full bg-[#120e09]">
                  <div className="text-center">
                    <span className="block text-[10px] font-semibold leading-none text-white/90">
                      72%
                    </span>
                    <span className="mt-0.5 block text-[5px] uppercase tracking-[0.14em] text-white/35">
                      sample
                    </span>
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                {DIFFICULTY.map((row) => (
                  <div key={row.label}>
                    <div className="mb-1 flex items-center justify-between text-[6px] text-white/45">
                      <span>{row.label}</span>
                      <span className="h-1 w-1 rounded-full bg-white/20" />
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <span
                        className="block h-full rounded-full bg-[var(--project)]"
                        style={{ width: row.width, opacity: 0.9 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="col-span-3 flex min-w-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[7.5px] font-medium text-white/70">
                Leaderboard
              </p>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--project)]/25 bg-[var(--project)]/10 px-1.5 py-[2px] text-[5.5px] uppercase tracking-[0.12em] text-[var(--project)]">
                <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
                Live
              </span>
            </div>

            <div className="mt-2 flex flex-1 flex-col justify-between gap-1">
              {LEADERBOARD.map((row) => (
                <div
                  key={row.rank}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-1.5 py-1",
                    row.highlight
                      ? "border border-[var(--project)]/20 bg-[var(--project)]/[0.09]"
                      : "border border-transparent",
                  )}
                >
                  <span
                    className={cn(
                      "w-3 shrink-0 font-mono text-[6.5px]",
                      row.highlight
                        ? "text-[var(--project)]"
                        : "text-white/35",
                    )}
                  >
                    {row.rank}
                  </span>
                  <span
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 rounded-full",
                      row.highlight
                        ? "bg-[var(--project)]/70"
                        : "bg-white/15",
                    )}
                  />
                  <span
                    className="h-1.5 shrink-0 rounded-full bg-white/15"
                    style={{ width: `${34 - Number(row.rank) * 4}px` }}
                  />
                  <span className="hidden h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-white/[0.06] sm:block">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: row.width,
                        backgroundColor: row.highlight
                          ? "var(--project)"
                          : "rgba(255,255,255,0.2)",
                      }}
                    />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-1.5 flex items-center justify-between border-t border-white/[0.05] pt-1.5 text-[5.5px] uppercase tracking-[0.12em] text-white/30">
              <span>PDF reports</span>
              <span>QR access</span>
              <span className="hidden sm:inline">Dept. filters</span>
            </div>
          </div>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  03 — Lumina Webworks                                                      */
/* -------------------------------------------------------------------------- */

function LuminaPreview() {
  return (
    <PreviewShell label="luminawebworks.studio">
      <div className="relative flex h-full flex-col overflow-hidden bg-[#070a12] text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 82% 38%, rgba(143,184,255,0.20), transparent 52%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" />

        {/* Tiny nav */}
        <div className="relative flex h-8 shrink-0 items-center justify-between px-3 sm:px-4">
          <div className="flex items-baseline gap-1">
            <span className="text-[8.5px] font-semibold tracking-[0.16em]">
              LUMINA
            </span>
            <span className="font-mono text-[6px] uppercase tracking-[0.14em] text-[var(--project)]">
              webworks
            </span>
          </div>
          <div className="hidden items-center gap-3 text-[6.5px] text-white/40 sm:flex">
            <span>Work</span>
            <span>Services</span>
            <span>Studio</span>
          </div>
          <span className="rounded-full bg-[var(--project)] px-2 py-1 text-[6.5px] font-semibold text-[#081122]">
            Start a project
          </span>
        </div>

        {/* Hero */}
        <div className="relative grid min-h-0 flex-1 grid-cols-5 items-center gap-1.5 px-3 pb-1.5 sm:gap-2 sm:px-4">
          <div className="col-span-3 min-w-0">
            <p className="font-mono text-[6px] uppercase tracking-[0.22em] text-[var(--project)]">
              Digital studio
            </p>
            <p className="mt-1.5 font-serif text-[1.2rem] leading-[0.98] tracking-[-0.015em] sm:text-[1.7rem]">
              Websites with{" "}
              <em className="italic text-[var(--project)]">clarity.</em>
              <br />
              Apps with{" "}
              <em className="italic text-[var(--project)]">character.</em>
            </p>
            <p className="mt-2 max-w-[90%] text-[6.5px] leading-[1.55] text-white/45 sm:text-[7px]">
              A studio for thoughtful web and application development —
              showcased through clean pages, case studies, and a simple enquiry
              flow.
            </p>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="rounded-full bg-[var(--project)] px-2 py-1 text-[6.5px] font-semibold text-[#081122]">
                Start an enquiry
              </span>
              <span className="rounded-full border border-white/15 px-2 py-1 text-[6.5px] text-white/65">
                View work
              </span>
            </div>
          </div>

          {/* Abstract 3D-inspired form */}
          <div className="relative col-span-2 flex h-full items-center justify-center">
            <div className="absolute h-[88%] w-[88%] rounded-full border border-white/[0.06]" />
            <div className="absolute h-[118%] w-[118%] rounded-full border border-dashed border-white/[0.05]" />
            <div
              className="relative aspect-square w-[68%] rotate-[12deg] overflow-hidden rounded-[28%] border border-white/15"
              style={{
                background:
                  "radial-gradient(circle at 30% 22%, #e0ebff 0%, #8fb8ff 24%, #3e68d4 56%, #0e1830 84%)",
                boxShadow:
                  "0 22px 46px -14px rgba(143,184,255,0.5), inset -10px -12px 26px rgba(3,7,16,0.7)",
              }}
            >
              <div className="absolute left-[16%] top-[12%] h-[20%] w-[38%] rounded-full bg-white/40 blur-md" />
              <div className="absolute -right-5 top-1/2 h-[90%] w-[90%] -translate-y-1/2 rounded-full border border-white/20" />
              <div className="absolute -right-9 top-1/2 h-[124%] w-[124%] -translate-y-1/2 rounded-full border border-white/10" />
            </div>

            <div className="absolute bottom-1 right-0 hidden items-center gap-1.5 rounded-lg border border-white/10 bg-[#0b1120]/90 px-2 py-1.5 shadow-xl backdrop-blur sm:flex">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-[var(--project)]/20 text-[7px] text-[var(--project)]">
                ✓
              </span>
              <span className="text-[6px] leading-tight text-white/65">
                Enquiry received
                <span className="block text-[5px] text-white/35">
                  validation passed
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="relative flex h-6 shrink-0 items-center justify-between gap-2 border-t border-white/[0.06] px-3 font-mono text-[5.5px] uppercase tracking-[0.16em] text-white/35 sm:px-4 sm:text-[6px]">
          <span>Web · Apps · Case studies</span>
          <span className="text-[var(--project)]">Enquiries →</span>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  04 — MLflow Experiments                                                   */
/* -------------------------------------------------------------------------- */

const MODELS = [
  { name: "Logistic Regression", width: "58%", active: false },
  { name: "Random Forest", width: "76%", active: false },
  { name: "XGBoost", width: "90%", active: true },
] as const;

function MlflowPreview() {
  return (
    <PreviewShell label="mlflow / experiments">
      <div className="flex h-full flex-col gap-2 bg-[#100c0b] p-2.5 text-white sm:gap-2.5 sm:p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-[5px] bg-[var(--project)] text-[8px] font-bold text-[#190b08]">
              M
            </span>
            <span className="text-[9px] font-semibold tracking-[0.06em]">
              Experiments
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[6px] text-white/50">
            <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
            MLflow Tracking
          </span>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-5 gap-2">
          {/* Models */}
          <div className="col-span-2 flex min-w-0 flex-col rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5">
            <p className="text-[6.5px] uppercase tracking-[0.12em] text-white/40">
              Classification models
            </p>
            <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5">
              {MODELS.map((model, index) => (
                <div
                  key={model.name}
                  className={cn(
                    "rounded-lg border px-1.5 py-1.5",
                    model.active
                      ? "border-[var(--project)]/35 bg-[var(--project)]/[0.08]"
                      : "border-white/[0.05] bg-white/[0.02]",
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={cn(
                        "truncate text-[6.5px] font-medium",
                        model.active ? "text-white/90" : "text-white/60",
                      )}
                    >
                      {model.name}
                    </span>
                    <span
                      className={cn(
                        "h-1 w-1 shrink-0 rounded-full",
                        model.active ? "bg-[var(--project)]" : "bg-white/20",
                      )}
                    />
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: model.width,
                        backgroundColor: model.active
                          ? "var(--project)"
                          : `rgba(255,255,255,${0.28 - index * 0.05})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chart + chips */}
          <div className="col-span-3 flex min-w-0 flex-col gap-2">
            <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/[0.06] bg-white/[0.025] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[7px] font-medium text-white/70">
                  Evaluation curves
                </p>
                <div className="flex items-center gap-2 text-[5.5px] text-white/40">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
                    Train
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1 w-1 rounded-full bg-[#C4F36B]" />
                    Val
                  </span>
                </div>
              </div>

              <svg
                viewBox="0 0 210 80"
                className="mt-1.5 min-h-0 w-full flex-1"
                fill="none"
                preserveAspectRatio="none"
              >
                {[16, 34, 52, 70].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    x2="210"
                    y1={y}
                    y2={y}
                    stroke="rgba(255,255,255,0.055)"
                    strokeWidth="1"
                  />
                ))}
                <path
                  d="M2 68 C24 58, 38 42, 60 36 S98 22, 122 18 S168 10, 208 8"
                  stroke="var(--project)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M2 72 C28 66, 44 54, 66 48 S102 40, 126 34 S172 28, 208 24"
                  stroke="#C4F36B"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <circle cx="208" cy="8" r="2.6" fill="var(--project)" />
                <circle cx="208" cy="24" r="2.6" fill="#C4F36B" />
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full border border-[var(--project)]/25 bg-[var(--project)]/10 px-2 py-1 text-[6px] font-medium text-[var(--project)]">
                SMOTETomek
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[6px] text-white/55">
                Class imbalance
              </span>
              <span className="hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[6px] text-white/55 sm:inline">
                Run comparison
              </span>
            </div>
          </div>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  05 — Doctor Prescription Interpreter                                      */
/* -------------------------------------------------------------------------- */

const OCR_LINES = ["82%", "68%", "91%", "54%", "74%"] as const;

function PrescriptionPreview() {
  return (
    <PreviewShell label="prescription.ai / ocr concept">
      <div className="relative flex h-full gap-2 overflow-hidden bg-[#07100c] p-2.5 text-white sm:gap-3 sm:p-3">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 18% 22%, rgba(142,214,162,0.16), transparent 56%), radial-gradient(ellipse at 82% 86%, rgba(142,214,162,0.08), transparent 52%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />

        <div className="relative flex min-w-0 flex-[1.08] flex-col">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-[5px] border border-[var(--project)]/35 bg-[var(--project)]/15 font-serif text-[9px] italic text-[var(--project)]">
                Rx
              </span>
              <span className="truncate text-[8px] font-semibold tracking-[0.04em] text-white/85 sm:text-[9px]">
                Prescription Reader
              </span>
            </div>
            <span className="hidden shrink-0 rounded-full border border-[var(--project)]/25 bg-[var(--project)]/[0.08] px-1.5 py-1 font-mono text-[5.5px] uppercase tracking-[0.12em] text-[var(--project)] min-[420px]:inline">
              Image input
            </span>
          </div>

          <div className="relative mt-2 flex min-h-0 flex-1 items-center justify-center px-1">
            <div className="relative h-[94%] w-[82%] -rotate-[1.5deg] overflow-hidden rounded-[5px] border border-black/20 bg-[#eee9dd] shadow-[0_18px_34px_-16px_rgba(0,0,0,0.9)]">
              <div className="relative h-full px-2.5 py-2 text-[#233027] sm:px-3 sm:py-2.5">
                <div className="flex items-center justify-between border-b border-[#233027]/15 pb-1.5">
                  <span className="font-serif text-[11px] italic leading-none text-[#233027]/75">
                    Rx
                  </span>
                  <span className="font-mono text-[4.5px] uppercase tracking-[0.16em] text-[#233027]/45 sm:text-[5px]">
                    handwritten sample
                  </span>
                </div>

                <svg
                  viewBox="0 0 180 128"
                  className="mt-2 h-[68%] w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 18 C22 13, 30 25, 45 17 S69 11, 83 20 S104 25, 121 15 S151 13, 171 20"
                    stroke="#354138"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <path
                    d="M9 40 C26 31, 39 49, 57 36 S88 31, 105 43 S139 38, 171 40"
                    stroke="#354138"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    opacity="0.58"
                  />
                  <path
                    d="M9 61 C23 54, 38 70, 55 58 S84 52, 101 64 S136 58, 171 62"
                    stroke="#354138"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    opacity="0.64"
                  />
                  <path
                    d="M9 83 C30 71, 44 92, 63 78 S95 73, 114 85 S148 78, 171 84"
                    stroke="#354138"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    opacity="0.54"
                  />
                  <path
                    d="M9 104 C24 96, 41 110, 59 99 S89 94, 107 105 S141 99, 171 103"
                    stroke="#354138"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <rect
                    x="6"
                    y="30"
                    width="168"
                    height="18"
                    rx="2"
                    stroke="#74c58d"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <rect
                    x="6"
                    y="72"
                    width="136"
                    height="18"
                    rx="2"
                    stroke="#74c58d"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <circle cx="166" cy="39" r="2" fill="#74c58d" />
                  <circle cx="134" cy="81" r="2" fill="#74c58d" />
                </svg>

                <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between border-t border-[#233027]/15 pt-1.5">
                  <span className="font-mono text-[4.5px] uppercase tracking-[0.16em] text-[#233027]/45">
                    image preprocessing
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[4.5px] uppercase tracking-[0.12em] text-[#3d7b52]">
                    <span className="h-1 w-1 rounded-full bg-[#52a96d]" />
                    OCR ready
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className="project-scan-line absolute inset-x-2 h-px bg-gradient-to-r from-transparent via-[#69d98a] to-transparent shadow-[0_0_12px_2px_rgba(105,217,138,0.45)]"
                />
              </div>
            </div>

            <span className="absolute -bottom-0.5 right-0 rounded border border-white/[0.07] bg-[#0b1510]/90 px-1.5 py-[3px] font-mono text-[4.5px] uppercase tracking-[0.14em] text-white/35 backdrop-blur-sm sm:text-[5px]">
              Illustrative input
            </span>
          </div>
        </div>

        <div className="relative flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2 py-1.5">
            <span className="truncate text-[7px] font-medium text-white/75">
              OCR extraction
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[5px] uppercase tracking-[0.12em] text-[var(--project)]">
              <span className="pulse-soft h-1 w-1 rounded-full bg-[var(--project)]" />
              AI processing
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-white/[0.07] bg-[var(--project)]/[0.035] p-2 sm:p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[7px] font-medium text-white/65">
                Recognized text
              </p>
              <span className="font-mono text-[4.5px] uppercase tracking-[0.12em] text-white/30">
                preview
              </span>
            </div>

            <div className="mt-2 flex flex-1 flex-col justify-center gap-1.5">
              {OCR_LINES.map((width, index) => (
                <div key={width} className="flex items-center gap-1.5">
                  <span
                    className="h-1 shrink-0 rounded-full bg-[var(--project)]/45"
                    style={{ width: `${3 + (index % 3) * 2}px` }}
                  />
                  <span className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <span
                      className="block h-full rounded-full bg-white/15"
                      style={{ width }}
                    />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1">
              <span className="rounded border border-[var(--project)]/20 bg-[var(--project)]/[0.07] px-1 py-1 text-center font-mono text-[4.5px] uppercase tracking-[0.08em] text-[var(--project)]">
                Digital text
              </span>
              <span className="rounded border border-white/[0.06] bg-white/[0.025] px-1 py-1 text-center font-mono text-[4.5px] uppercase tracking-[0.08em] text-white/45">
                Regional language
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2 py-1.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[4.5px] uppercase tracking-[0.1em]">
              <span className="text-white/35">Image quality</span>
              <span className="text-[var(--project)]/75">enhanced</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <span className="block h-full w-[72%] rounded-full bg-[var(--project)]/70" />
            </div>
          </div>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  06 — Simplex Text Transmission Using Li-Fi Technology                     */
/* -------------------------------------------------------------------------- */

function LifiPreview() {
  return (
    <PreviewShell label="lifi / simplex text link">
      <div className="relative flex h-full flex-col gap-1.5 overflow-hidden bg-[#0c0a07] p-2.5 text-white sm:gap-2 sm:p-3">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 15% 42%, rgba(255,196,91,0.18), transparent 48%), radial-gradient(ellipse at 82% 44%, rgba(255,196,91,0.08), transparent 48%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />

        <div className="relative flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="grid h-4 w-4 place-items-center rounded-[5px] border border-[var(--project)]/35 bg-[var(--project)]/15 font-mono text-[7px] font-bold text-[var(--project)]">
              L
            </span>
            <span className="text-[8px] font-semibold tracking-[0.05em] text-white/85 sm:text-[9px]">
              Simplex Li-Fi Link
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--project)]/25 bg-[var(--project)]/[0.08] px-1.5 py-1 font-mono text-[5px] uppercase tracking-[0.12em] text-[var(--project)]">
            <span className="h-1 w-1 rounded-full bg-[var(--project)]" />
            One-way
          </span>
        </div>

        <div className="relative grid min-h-0 flex-1 grid-cols-[1fr_0.55fr_1fr] items-stretch gap-1.5 sm:gap-2">
          <div className="flex min-w-0 flex-col rounded-xl border border-white/[0.07] bg-white/[0.025] p-1.5 sm:p-2">
            <p className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-[var(--project)]/75 sm:text-[5px]">
              Transmitter
            </p>
            <div className="relative mt-1 flex min-h-0 flex-1 items-center justify-center">
              <div className="rounded-lg border border-[var(--project)]/20 bg-[#171006] p-1.5 shadow-[0_0_22px_-6px_rgba(255,196,91,0.55)]">
                <div className="grid grid-cols-3 gap-1">
                  {Array.from({ length: 9 }, (_, index) => (
                    <span
                      key={index}
                      className="project-led-pulse h-2 w-2 rounded-[2px] bg-[var(--project)] sm:h-2.5 sm:w-2.5"
                      style={{ animationDelay: `${index * 0.11}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-1 flex items-center justify-between gap-1 rounded border border-white/[0.05] bg-black/20 px-1 py-1 font-mono text-[4px] uppercase tracking-[0.08em] text-white/35 sm:text-[4.5px]">
              <span>Text</span>
              <span className="text-[var(--project)]/60">→</span>
              <span>0101</span>
            </div>
            <p className="mt-1 text-center text-[5.5px] font-medium text-white/55 sm:text-[6px]">
              LED panel
            </p>
          </div>

          <div className="relative flex min-w-0 flex-col items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-x-[-12%] top-1/2 h-10 -translate-y-1/2 blur-md sm:h-14"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,196,91,0.22), rgba(255,196,91,0.05))",
                clipPath: "polygon(0 40%, 100% 2%, 100% 98%, 0 60%)",
              }}
            />
            <svg
              viewBox="0 0 100 54"
              className="relative h-12 w-full sm:h-16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 26 C27 17, 55 17, 98 26"
                stroke="var(--project)"
                strokeOpacity="0.3"
                strokeWidth="1"
                strokeDasharray="3 4"
                className="project-signal-dash"
              />
              <path
                d="M9 19 L24 26 L9 33"
                stroke="var(--project)"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
              <path
                d="M52 20 L67 26 L52 32"
                stroke="var(--project)"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              <circle cx="8" cy="26" r="2.4" fill="var(--project)" />
              <circle cx="92" cy="26" r="2.2" fill="var(--project)" fillOpacity="0.65" />
            </svg>
            <span className="relative mt-1 rounded-full border border-[var(--project)]/20 bg-[#0c0a07]/80 px-1.5 py-1 text-center font-mono text-[4px] uppercase leading-tight tracking-[0.1em] text-[var(--project)]/70 sm:text-[4.5px]">
              Visible
              <br />
              light
            </span>
          </div>

          <div className="flex min-w-0 flex-col rounded-xl border border-white/[0.07] bg-white/[0.025] p-1.5 sm:p-2">
            <p className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-[var(--project)]/75 sm:text-[5px]">
              Receiver
            </p>

            <div className="mt-1 flex min-h-0 flex-1 items-center gap-1.5">
              <div className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15 bg-black/35 sm:h-9 sm:w-9">
                <span className="h-2.5 w-2.5 rounded-full border border-[var(--project)]/60 bg-[var(--project)]/20 sm:h-3 sm:w-3" />
                <span
                  aria-hidden="true"
                  className="absolute inset-[-3px] rounded-full border border-[var(--project)]/20"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-[-6px] rounded-full border border-[var(--project)]/10"
                />
              </div>

              <div className="relative min-w-0 flex-1 rounded-md border border-white/10 bg-[#111318] px-1 py-1.5">
                <div className="absolute inset-x-1 top-0 flex -translate-y-1/2 justify-between">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className="h-1 w-0.5 rounded-full bg-white/25"
                    />
                  ))}
                </div>
                <p className="text-center font-mono text-[5px] font-semibold tracking-[0.08em] text-white/65 sm:text-[6px]">
                  ESP32
                </p>
                <div className="mt-1 h-px bg-white/[0.06]" />
                <p className="mt-0.5 text-center font-mono text-[3.8px] uppercase tracking-[0.08em] text-[var(--project)]/60 sm:text-[4.2px]">
                  decode
                </p>
                <div className="absolute inset-x-1 bottom-0 flex translate-y-1/2 justify-between">
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className="h-1 w-0.5 rounded-full bg-white/25"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[4px] uppercase tracking-[0.06em] text-white/35 sm:text-[4.5px]">
              <span>LDR</span>
              <span className="text-[var(--project)]/50">→</span>
              <span>ESP32</span>
            </div>
          </div>
        </div>

        <div className="relative flex h-[19%] min-h-[2.35rem] shrink-0 items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.025] px-2 py-1.5">
          <div className="relative h-full w-12 shrink-0 rounded-md border border-white/10 bg-[#050505] p-1 sm:w-16">
            <div className="h-full rounded-[2px] border border-white/[0.06] bg-[#09100b] px-1 py-1">
              <div className="h-1 w-2/3 rounded-full bg-[var(--project)]/40" />
              <div className="mt-1 h-0.5 w-full rounded-full bg-white/10" />
              <div className="mt-1 h-0.5 w-4/5 rounded-full bg-white/[0.07]" />
            </div>
            <span className="absolute -bottom-1 left-1/2 h-0.5 w-7 -translate-x-1/2 rounded-full bg-white/15 sm:w-9" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[6px] font-medium text-white/65 sm:text-[7px]">
              Received text on laptop
            </p>
            <p className="mt-0.5 truncate font-mono text-[4.5px] uppercase tracking-[0.1em] text-white/30 sm:text-[5px]">
              ESP32 → USB serial → terminal
            </p>
          </div>
          <span className="hidden shrink-0 rounded border border-[var(--project)]/20 bg-[var(--project)]/[0.07] px-1.5 py-1 font-mono text-[4.5px] uppercase tracking-[0.1em] text-[var(--project)]/70 min-[420px]:inline">
            Output
          </span>
        </div>
      </div>
    </PreviewShell>
  );
}

/* -------------------------------------------------------------------------- */
/*  Export                                                                    */
/* -------------------------------------------------------------------------- */

const PREVIEWS: Record<ProjectId, () => ReactNode> = {
  "city-care": CityCarePreview,
  "doctor-prescription-interpreter": PrescriptionPreview,
  leettracker: LeetTrackerPreview,
  "lumina-webworks": LuminaPreview,
  "lifi-text-transmission": LifiPreview,
  "mlflow-experiments": MlflowPreview,
};

export function ProjectPreview({ id }: { id: ProjectId }) {
  const Preview = PREVIEWS[id];
  return <Preview />;
}
