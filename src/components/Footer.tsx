import { cacheLife } from "next/cache";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { navigation, profile } from "@/data/profile";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function GithubMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0b0e]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid mask-grid opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.055] blur-[130px]"
      />

      <div className="container-page relative">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5">
            <a
              href="#home"
              aria-label="HARI.DEV — back to top"
              className="group inline-flex items-center gap-2.5 rounded-md"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[3px] bg-accent shadow-[0_0_16px_rgba(196,243,107,0.45)] transition-transform duration-300 group-hover:rotate-45"
              />
              <span className="font-mono text-[17px] font-semibold tracking-[0.08em] text-foreground">
                HARI<span className="text-accent">.</span>DEV
              </span>
            </a>

            <p className="mt-5 max-w-sm font-serif text-[1.9rem] leading-[1.12] tracking-[-0.012em] text-foreground">
              {profile.tagline}
            </p>

            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              {profile.role} — exploring ideas at the intersection of
              intelligent systems and thoughtful interfaces.
            </p>

            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-compact group mt-7"
            >
              <GithubMark className="h-4 w-4" />
              @{profile.github.username}
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="lg:col-span-3 lg:col-start-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Explore
            </p>
            <nav aria-label="Footer" className="mt-5">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5">
                {navigation.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="link-underline inline-block text-sm text-zinc-300 transition-colors duration-300 hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
              Get in touch
            </p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
              Have an idea, a question, or a project worth building? The inbox
              is open.
            </p>
            <a
              href="#contact"
              className="link-underline mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none relative select-none overflow-hidden"
        >
          <p className="text-center text-[18.5vw] font-semibold leading-[0.76] tracking-[-0.075em] text-white/[0.038]">
            HARI.DEV
          </p>
        </div>

        <div className="relative flex flex-col gap-5 border-t border-white/[0.06] py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              © {year} {profile.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Built with Next.js, TypeScript &amp; Tailwind CSS
            </p>
          </div>

          <a
            href="#home"
            className="group inline-flex items-center gap-3 self-start font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400 transition-colors duration-300 hover:text-accent sm:self-auto"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/[0.1] bg-white/[0.03] transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
