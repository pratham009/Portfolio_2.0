# Pratham Vichare — Portfolio

A backend engineer's portfolio built like a system console: an interactive terminal in the
hero, live telemetry pulled from real project metrics, and a work log that treats API uptime
and CNC tolerances as the same discipline.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Running it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To build for production:

```bash
npm run build
npm run start
```

## Folder structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout — fonts, metadata
│   ├── page.tsx           # Assembles all sections in order
│   ├── globals.css        # Design tokens (color/font theme) + base styles
│   └── icon.svg            # Favicon
│
├── components/
│   ├── hero/
│   │   └── Hero.tsx                 # Hero section wrapping the terminal
│   ├── terminal/
│   │   ├── Terminal.tsx             # Interactive terminal UI (boot sequence, input, history)
│   │   └── commands.ts              # Command registry — add new commands here
│   ├── experience/
│   │   ├── ExperienceSection.tsx    # "Work log" section
│   │   └── ExperienceRow.tsx        # Single role card
│   ├── projects/
│   │   ├── ProjectsSection.tsx      # "Builds" section
│   │   └── ProjectCard.tsx          # Expandable project card
│   ├── skills/
│   │   ├── SkillsSection.tsx        # "Loadout" section
│   │   ├── SkillCategory.tsx        # Single skill group panel
│   │   └── Certifications.tsx       # Certifications list
│   ├── sections/
│   │   ├── TelemetryStrip.tsx       # Animated stats HUD strip (signature element)
│   │   ├── AboutSection.tsx         # Education + leadership/community
│   │   └── ContactSection.tsx       # Contact CTA, copy-to-clipboard email
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky nav with mobile menu
│   │   └── Footer.tsx
│   └── ui/
│       ├── SectionHeading.tsx        # Shared "$ cd ~/section" heading style
│       ├── Tag.tsx                   # Small stack/tech badge
│       └── BrandIcons.tsx            # GitHub/LinkedIn icons (inline SVG)
│
├── data/                  # ← EDIT THESE FILES to update content
│   ├── profile.ts          # Name, role, summary, contact info, boot sequence text
│   ├── experience.ts       # Work history
│   ├── projects.ts         # Project details
│   ├── skills.ts           # Skills, certifications, education, leadership
│   └── telemetry.ts        # The stats shown in the HUD strip
│
├── hooks/
│   └── useScrollReveal.ts  # Shared scroll-into-view animation hook
│
├── lib/
│   └── utils.ts             # cn() class-merging helper
│
└── fonts/
    ├── InterVariable.woff2  # Body font
    └── JetBrainsMono.ttf    # Display/mono font
```

## Updating content

Almost everything on the site is driven from `src/data/`. To update your work history,
projects, or contact info, you generally only need to edit those files — the components
will pick up the changes automatically.

To add a new terminal command, edit `src/components/terminal/commands.ts` and add a case
to the `runCommand` switch statement, then add the command name to `commandList` so it
shows up in tab-completion and the `help` output.

## Design notes

- **Color**: near-black base with a green undertone, an acid-lime "signal" accent for
  active/online states, and a copper accent — a direct nod to the copper foil transformer
  coil winding work on the resume.
- **Type**: JetBrains Mono for display/data, Inter for body copy.
- **Signature element**: the telemetry strip turns real numbers from the resume (99.8%
  uptime, 35% latency reduction, <50ms WebSocket latency, 700+ Discord members moderated)
  into a HUD-style readout — the throughline between backend engineering, precision
  manufacturing, and community leadership is "operating under tolerance."

## Deploying

This is a standard Next.js app — it deploys cleanly to Vercel, Netlify, or any Node host.
For Vercel: push to a GitHub repo, import it at vercel.com/new, no config needed.
