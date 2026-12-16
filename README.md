# HARI.DEV — Harikrishnan V Portfolio

A dark-first, production-ready personal portfolio for **Harikrishnan V (Hari)**, an AI/ML enthusiast and full stack developer.

## Highlights

- **10 complete sections**: Navigation, Hero, About, Tech Stack, Featured Projects, What I Do, Education, GitHub / Developer Profile, Contact, and Footer.
- **Printable resume**: `/resume` is a standalone, print-friendly resume built from the same verified profile, skills, and project data. The navbar links to it and the page includes a Print / Save PDF action.
- **Interactive hero terminal** that types a short developer intro, with a replay control and reduced-motion support.
- **Six featured projects** spanning full-stack, AI/ML, analytics, studio websites, and embedded Li-Fi communication, each with a dedicated detail page.
- **Custom project concept previews** built in CSS for City Care, Doctor Prescription Interpreter, LeetTracker, Lumina Webworks, the Li-Fi mini-project, and MLflow Experiments — labeled as concept previews rather than fabricated screenshots.
- **Live GitHub data**: profile stats come from the public GitHub API and the contribution heatmap comes from `github-contributions-api.jogruber.de`, with graceful loading and offline fallbacks.
- **Honest contact form**: validates inputs, posts to a configured endpoint when available, falls back to a prefilled `mailto:` when an email address is set, and otherwise prepares/copies the message without pretending it was sent.
- **Accessible and responsive**: mobile-first layouts, semantic landmarks, skip link, keyboard-operable mobile menu with focus trap, visible focus states, reduced-motion handling, and metadata/Open Graph images.
- **Truthful content**: no invented work experience, dates, CGPA, awards, certifications, statistics, email addresses, or LinkedIn URLs.

## Tech Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) (`motion/react`)
- [Lucide React](https://lucide.dev)
- [React Icons](https://react-icons.github.io/react-icons/)

## Getting Started

Requires Node.js **20.9 or newer**.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create an optimized production build
npm run start    # Serve the production build
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check the project
```

## Configuration

### 1. Personal data (`src/data/profile.ts`)

Everything editable lives in central data files:

| File | What it controls |
| --- | --- |
| `src/data/profile.ts` | Name, brand, hero/about copy, education, navigation, GitHub username, and contact links |
| `src/data/skills.ts` | Tech stack categories, icons, and brand accents |
| `src/data/projects.ts` | Featured project descriptions, features, stacks, links, and accent colors |
| `src/data/focus.ts` | "What I Do" focus areas |

The current contact configuration is:

```ts
email: "harikrishnangold08@gmail.com",
linkedin: "https://www.linkedin.com/in/harikrishnan-v-2k08",
resumeUrl: "/resume",
```

If these are removed, the contact section falls back to an explicit **Coming soon** state rather than dead links.

### 2. Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production only | Canonical URL for metadata, sitemap, robots, and social cards. Falls back to `http://localhost:3000` in development. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional | JSON endpoint for the contact form. Receives `POST` with `{ name, email, subject, message }` and a JSON `Content-Type`; must return a 2xx status. |

Any form service or API route that accepts that payload works (for example Formspree, Basin, or your own route handler). If the endpoint is unreachable or returns a non-2xx response, the form shows an error and keeps the user's input.

### Contact form behavior

1. **Endpoint configured** — sends the message and shows a success state only after a 2xx response.
2. **No endpoint, email set** — opens the email app with the subject and body prefilled; states clearly that nothing is sent until the user presses send there.
3. **Neither configured** — prepares and copies the message, clearly states that nothing was sent automatically, and links to GitHub.

### GitHub section

- Live profile stats: `https://api.github.com/users/harikrish-8`
- Live contribution graph: `https://github-contributions-api.jogruber.de/v4/harikrish-8?y=last`
- Avatar: `/public/images/hari-avatar.png` (fetched from the public GitHub profile)

Both requests run in the browser. While loading, skeletons are shown; if either API fails, that card shows an honest fallback without invented numbers. Change the username in `src/data/profile.ts` to use another account.

## Project Structure

```text
src/
├── app/
│   ├── globals.css           # Design tokens, utilities, component styles, motion rules
│   ├── layout.tsx            # Fonts, metadata, skip link
│   ├── page.tsx              # Section composition
│   ├── resume/
│   │   └── page.tsx          # Standalone printable resume
│   ├── projects/
│   │   └── [id]/
│   │       └── page.tsx      # Static project detail pages
│   ├── not-found.tsx         # Styled 404
│   ├── icon.svg              # Favicon
│   ├── opengraph-image.tsx   # Generated Open Graph image
│   ├── twitter-image.tsx     # Generated Twitter card
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── Navbar.tsx            # Fixed navigation + mobile focus-trapped menu
│   ├── Hero.tsx              # Hero composition
│   ├── Terminal.tsx          # Interactive CSS terminal
│   ├── About.tsx
│   ├── TechStack.tsx
│   ├── Projects.tsx
│   ├── ProjectPreview.tsx    # CSS concept previews
│   ├── WhatIDo.tsx
│   ├── Education.tsx
│   ├── GitHub.tsx            # Live GitHub profile + contributions
│   ├── Contact.tsx           # Validated contact form
│   ├── Footer.tsx
│   ├── ScrollProgress.tsx
│   ├── Reveal.tsx
│   ├── SectionHeading.tsx
│   └── PrintResumeButton.tsx
├── data/
│   ├── profile.ts
│   ├── skills.ts
│   ├── projects.ts
│   └── focus.ts
└── lib/
    ├── use-reduced-motion.ts
    └── utils.ts
```

## Design System

- **Background**: `#09090B` with `#111114` / `#151519` surfaces
- **Text**: `#F4F4F5` primary, `#A1A1AA` secondary
- **Accent**: `#C4F36B` with `#D7FF8A` hover
- **Borders**: `#27272A`
- **Typography**: Geist (sans), Geist Mono (code/labels), Instrument Serif (italic display accents)
- Project accents: City Care `#86E6A8`, Doctor Prescription Interpreter `#8ED6A2`, LeetTracker `#FFB454`, Lumina Webworks `#8FB8FF`, Li-Fi Text Transmission `#FFC45B`, MLflow Experiments `#FF8E7A`

Motion uses transform/opacity-only reveals and is disabled or reduced when `prefers-reduced-motion: reduce` is set.

## Deployment

1. Push the project to your Git provider.
2. Import it into [Vercel](https://vercel.com) or any Next.js-compatible host.
3. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_CONTACT_ENDPOINT`) in the host's environment settings.
4. Deploy, then verify the contact form against the live endpoint and confirm the canonical URL in the page metadata.

`NEXT_PUBLIC_*` values are inlined into the client bundle at build time, so redeploy after changing them.
