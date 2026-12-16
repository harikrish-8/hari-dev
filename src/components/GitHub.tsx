"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  GitCommitHorizontal,
  CircleAlert,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface GitHubStats {
  publicRepos: number;
  followers: number;
  following: number;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionSummary {
  totalLastYear: number;
  days: ContributionDay[];
  activeDays: number;
}

type LoadState = "loading" | "ready" | "error";

const GITHUB_USER_ENDPOINT = `https://api.github.com/users/${profile.github.username}`;
const CONTRIBUTIONS_ENDPOINT = `https://github-contributions-api.jogruber.de/v4/${profile.github.username}?y=last`;

/** Group daily contributions into Sunday-to-Saturday columns for the heatmap. */
function buildWeeks(days: ContributionDay[]): ContributionDay[][] {
  if (days.length === 0) return [];

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const byDate = new Map(sorted.map((day) => [day.date, day]));

  const first = new Date(`${sorted[0].date}T00:00:00Z`);
  const last = new Date(`${sorted[sorted.length - 1].date}T00:00:00Z`);

  const start = new Date(first);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const end = new Date(last);
  end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));

  const cells: ContributionDay[] = [];
  const cursor = new Date(start);

  while (cursor <= end) {
    const date = cursor.toISOString().slice(0, 10);
    cells.push(byDate.get(date) ?? { date, count: 0, level: 0 });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  const weeks: ContributionDay[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return weeks;
}

function formatDay(date: string) {
  const parsed = new Date(`${date}T00:00:00Z`);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function isContributionDay(value: unknown): value is ContributionDay {
  if (!value || typeof value !== "object") return false;
  const day = value as Record<string, unknown>;
  return (
    typeof day.date === "string" &&
    typeof day.count === "number" &&
    typeof day.level === "number"
  );
}

function Legend() {
  return (
    <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
      <span>Less</span>
      {[0, 1, 2, 3, 4].map((level) => (
        <span
          key={level}
          aria-hidden="true"
          data-level={level}
          className="contrib-cell h-[9px] w-[9px]"
        />
      ))}
      <span>More</span>
    </div>
  );
}

export function GitHubSection() {
  const [githubStats, setGithubStats] = useState<GitHubStats | null>(null);
  const [profileState, setProfileState] = useState<LoadState>("loading");
  const [contributions, setContributions] =
    useState<ContributionSummary | null>(null);
  const [contributionState, setContributionState] =
    useState<LoadState>("loading");

  useEffect(() => {
    const controller = new AbortController();

    const loadProfile = async () => {
      try {
        const response = await fetch(GITHUB_USER_ENDPOINT, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!response.ok) throw new Error("GitHub profile request failed");

        const data = (await response.json()) as Record<string, unknown>;
        if (
          typeof data.public_repos !== "number" ||
          typeof data.followers !== "number" ||
          typeof data.following !== "number"
        ) {
          throw new Error("Unexpected GitHub profile response");
        }

        if (!controller.signal.aborted) {
          setGithubStats({
            publicRepos: data.public_repos,
            followers: data.followers,
            following: data.following,
          });
          setProfileState("ready");
        }
      } catch {
        if (!controller.signal.aborted) setProfileState("error");
      }
    };

    const loadContributions = async () => {
      try {
        const response = await fetch(CONTRIBUTIONS_ENDPOINT, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Contribution request failed");

        const data = (await response.json()) as {
          total?: { lastYear?: unknown };
          contributions?: unknown;
        };

        const days = Array.isArray(data.contributions)
          ? data.contributions.filter(isContributionDay)
          : [];
        const totalLastYear = data.total?.lastYear;

        if (days.length === 0 || typeof totalLastYear !== "number") {
          throw new Error("Unexpected contribution response");
        }

        if (!controller.signal.aborted) {
          setContributions({
            totalLastYear,
            days,
            activeDays: days.filter((day) => day.count > 0).length,
          });
          setContributionState("ready");
        }
      } catch {
        if (!controller.signal.aborted) setContributionState("error");
      }
    };

    void Promise.allSettled([loadProfile(), loadContributions()]);

    return () => controller.abort();
  }, []);

  const weeks = useMemo(
    () => (contributions ? buildWeeks(contributions.days) : []),
    [contributions],
  );

  const mobileWeeks = weeks.slice(-25);

  return (
    <section
      id="github"
      aria-labelledby="github-title"
      className="section-space relative overflow-hidden border-y border-white/[0.045] bg-[#0b0b0e]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[460px] w-[460px] rounded-full bg-accent/[0.055] blur-[130px]"
      />

      <div className="container-page relative">
        <SectionHeading
          id="github-title"
          index="06"
          eyebrow="GITHUB / DEVELOPER PROFILE"
          title={
            <>
              CODE. COMMIT.{" "}
              <em className="font-serif font-normal italic tracking-[-0.015em] text-accent">
                REPEAT.
              </em>
            </>
          }
          description={`“${profile.github.description}”`}
        />

        <div className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          {/* Profile card */}
          <Reveal className="h-full lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-grid-fine opacity-60"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/[0.16] blur-[70px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-accent/[0.06] to-transparent"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="relative">
                  <div className="rounded-[22px] border border-white/[0.12] bg-[#0c0d10] p-1.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)]">
                    <Image
                      src="/images/hari-avatar.png"
                      alt={`${profile.name}'s GitHub avatar`}
                      width={88}
                      height={88}
                      className="h-[72px] w-[72px] rounded-[16px] sm:h-20 sm:w-20"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-[3px] border-surface bg-accent text-zinc-950"
                  >
                    <SiGithub className="h-3 w-3" />
                  </span>
                </div>

                <span className="pill">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  GitHub
                </span>
              </div>

              <div className="relative mt-7">
                <h3 className="text-2xl font-medium tracking-[-0.03em] text-foreground">
                  {profile.name}
                </h3>
                <p className="mt-1 font-mono text-sm text-accent">
                  @{profile.github.username}
                </p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-muted">
                  AI &amp; ML undergraduate, building in public — one experiment,
                  one repository, one lesson at a time.
                </p>
              </div>

              <div className="relative mt-7">
                {profileState === "ready" && githubStats ? (
                  <>
                    <div className="grid grid-cols-3 divide-x divide-white/[0.07] rounded-2xl border border-white/[0.07] bg-black/20">
                      {[
                        {
                          label: "Public repos",
                          value: githubStats.publicRepos,
                        },
                        { label: "Followers", value: githubStats.followers },
                        { label: "Following", value: githubStats.following },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="px-2 py-4 text-center sm:px-4"
                        >
                          <p className="text-2xl font-medium tracking-[-0.03em] text-foreground">
                            {stat.value}
                          </p>
                          <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-zinc-500 sm:text-[9px]">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2.5 text-right font-mono text-[8.5px] uppercase tracking-[0.16em] text-zinc-500">
                      Live from the GitHub API
                    </p>
                  </>
                ) : profileState === "loading" ? (
                  <div
                    aria-hidden="true"
                    className="grid grid-cols-3 gap-2"
                  >
                    {[0, 1, 2].map((item) => (
                      <div
                        key={item}
                        className="h-[76px] animate-pulse rounded-2xl border border-white/[0.05] bg-white/[0.025] motion-reduce:animate-none"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 rounded-2xl border border-white/[0.07] bg-black/20 px-4 py-3.5 text-xs leading-5 text-zinc-500">
                    <CircleAlert
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-zinc-500"
                    />
                    Live stats are unavailable right now. Visit the profile for
                    the latest numbers.
                  </div>
                )}
              </div>

              <div className="relative mt-auto pt-8">
                <a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary group w-full"
                >
                  Explore repositories
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                  <span>github.com/{profile.github.username}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 rounded-full bg-accent/70"
                    />
                    Open source
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contributions */}
          <Reveal delay={0.08} className="h-full lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-surface p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-accent/[0.05] blur-[90px]"
              />

              <div className="relative flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-accent">
                    <GitCommitHorizontal
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                      Contribution graph
                    </p>
                    <h3 className="mt-1 text-lg font-medium tracking-[-0.02em] text-foreground">
                      A year of commits
                    </h3>
                  </div>
                </div>

                <span className="pill">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      contributionState === "ready"
                        ? "pulse-soft bg-accent"
                        : "bg-zinc-600",
                    )}
                  />
                  {contributionState === "ready"
                    ? "Last 12 months"
                    : contributionState === "loading"
                      ? "Connecting…"
                      : "Offline"}
                </span>
              </div>

              {contributionState === "ready" && contributions ? (
                <>
                  <div className="relative mt-8 flex flex-wrap items-end justify-between gap-5">
                    <div>
                      <p className="font-serif text-[4.5rem] leading-[0.8] tracking-[-0.02em] text-foreground sm:text-[5.25rem]">
                        {contributions.totalLastYear}
                        <span className="text-accent">.</span>
                      </p>
                      <p className="mt-3 text-sm text-muted">
                        contributions in the last year
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-black/20 px-4 py-3 text-right">
                      <p className="text-2xl font-medium tracking-[-0.03em] text-foreground">
                        {contributions.activeDays}
                      </p>
                      <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-zinc-500">
                        Active days
                      </p>
                    </div>
                  </div>

                  <div className="relative mt-8 rounded-2xl border border-white/[0.06] bg-black/20 p-4 sm:p-5">
                    {/* Mobile: most recent 25 weeks */}
                    <div
                      role="img"
                      aria-label={`GitHub contribution heatmap for the last year: ${contributions.totalLastYear} contributions across ${contributions.activeDays} active days.`}
                      className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[3px] sm:hidden"
                    >
                      {mobileWeeks.flatMap((week) =>
                        week.map((day) => (
                          <span
                            key={day.date}
                            title={`${formatDay(day.date)}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                            data-level={day.level}
                            className="contrib-cell aspect-square w-full"
                          />
                        )),
                      )}
                    </div>

                    {/* Desktop: full year */}
                    <div
                      role="img"
                      aria-label={`GitHub contribution heatmap for the last year: ${contributions.totalLastYear} contributions across ${contributions.activeDays} active days.`}
                      className="hidden auto-cols-fr grid-flow-col grid-rows-7 gap-[3px] sm:grid"
                    >
                      {weeks.flatMap((week) =>
                        week.map((day) => (
                          <span
                            key={day.date}
                            title={`${formatDay(day.date)}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}
                            data-level={day.level}
                            className="contrib-cell aspect-square w-full"
                          />
                        )),
                      )}
                    </div>
                  </div>

                  <div className="relative mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                      Hover a square for details
                    </p>
                    <Legend />
                  </div>
                  <p className="relative mt-3 font-mono text-[8.5px] leading-4 tracking-[0.06em] text-zinc-500">
                    Live data via GitHub API and github-contributions-api.jogruber.de
                  </p>
                </>
              ) : contributionState === "loading" ? (
                <div
                  role="status"
                  aria-label="Loading GitHub contribution data"
                  className="relative mt-8 flex flex-1 flex-col"
                >
                  <div className="h-16 w-44 animate-pulse rounded-2xl bg-white/[0.05] motion-reduce:animate-none" />
                  <div className="mt-5 h-3 w-48 animate-pulse rounded-full bg-white/[0.04] motion-reduce:animate-none" />
                  <div className="mt-8 h-[104px] w-full animate-pulse rounded-2xl border border-white/[0.04] bg-white/[0.03] motion-reduce:animate-none sm:h-[124px]" />
                  <div className="mt-5 h-3 w-2/3 animate-pulse rounded-full bg-white/[0.04] motion-reduce:animate-none" />
                </div>
              ) : (
                <div className="relative mt-8 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-black/20 px-6 py-10 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-zinc-400">
                    <SiGithub className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-base font-medium text-foreground">
                    Live contribution data is taking a break.
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                    GitHub&apos;s public API isn&apos;t reachable right now. The
                    full, up-to-date graph lives on the profile.
                  </p>
                  <a
                    href={profile.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary group mt-5"
                  >
                    View contribution graph
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
