"use client";

import { useState, type CSSProperties } from "react";
import { Check, GitBranch, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const LINES = [
  { text: "initializing hari.dev", tone: "base" },
  { text: "loading developer profile...", tone: "base" },
  { text: "AI/ML modules: ready", tone: "success" },
  { text: "full-stack environment: ready", tone: "success" },
  { text: "creativity: unlimited", tone: "highlight" },
  { text: "status: building something meaningful", tone: "live" },
] as const;

export function Terminal() {
  const [runId, setRunId] = useState(0);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0c0d10]/[0.94] shadow-[0_36px_90px_-36px_rgba(0,0,0,0.9),0_0_0_1px_rgba(0,0,0,0.35)] backdrop-blur-md">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.025] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3f3f46]" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-zinc-500">
          <TerminalIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>hari@dev — zsh</span>
        </div>

        <button
          type="button"
          onClick={() => setRunId((value) => value + 1)}
          aria-label="Replay terminal animation"
          title="Replay animation"
          className="rounded-md p-1 text-zinc-500 transition-colors hover:bg-white/5 hover:text-accent motion-reduce:hidden"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Terminal body */}
      <div
        key={runId}
        role="img"
        aria-label="Terminal animation: initializing hari.dev; loading developer profile; AI/ML modules ready; full-stack environment ready; creativity unlimited; status: building something meaningful."
        className="min-h-[252px] px-5 py-5 font-mono text-[11.5px] leading-[1.95] sm:min-h-[272px] sm:px-6 sm:py-6 sm:text-[13px]"
      >
        <div
          className="terminal-line flex flex-wrap items-center gap-x-1.5 text-zinc-300"
          style={{ "--line": 0 } as CSSProperties}
        >
          <span className="text-accent">hari@dev</span>
          <span className="text-zinc-600">:</span>
          <span className="text-[#9cc2ff]">~/portfolio</span>
          <span className="text-zinc-500">$</span>
          <span className="text-zinc-100">./init --profile</span>
        </div>

        <div className="mt-2 space-y-0.5 sm:mt-2.5">
          {LINES.map((line, index) => (
            <div
              key={line.text}
              className="terminal-line flex items-start gap-2.5 sm:gap-3"
              style={{ "--line": index + 1 } as CSSProperties}
            >
              <span className="shrink-0 text-accent/65" aria-hidden="true">
                &gt;
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1",
                  line.tone === "base" && "text-zinc-400",
                  line.tone === "success" && "text-zinc-100",
                  line.tone === "highlight" && "text-zinc-100",
                  line.tone === "live" && "text-zinc-100",
                )}
              >
                {line.tone === "highlight" ? (
                  <>
                    creativity:{" "}
                    <span className="font-semibold text-accent">
                      unlimited
                    </span>
                  </>
                ) : (
                  line.text
                )}
              </span>

              {line.tone === "success" ? (
                <Check
                  className="mt-1.5 h-3.5 w-3.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
              ) : null}

              {line.tone === "live" ? (
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent pulse-soft" />
              ) : null}
            </div>
          ))}

          <div
            className="terminal-line flex items-center gap-1.5 pt-1"
            style={{ "--line": LINES.length + 1 } as CSSProperties}
          >
            <span className="text-accent">hari@dev</span>
            <span className="text-zinc-600">:</span>
            <span className="text-[#9cc2ff]">~/portfolio</span>
            <span className="text-zinc-500">$</span>
            <span className="terminal-caret" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Editor-style status bar */}
      <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-2 font-mono text-[9.5px] text-zinc-500 sm:text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-accent/90">
          <GitBranch className="h-3 w-3" aria-hidden="true" />
          main
        </span>
        <span className="flex items-center gap-3">
          <span>TypeScript</span>
          <span className="hidden sm:inline">UTF-8</span>
          <span>Ln 24, Col 8</span>
        </span>
      </div>
    </div>
  );
}
