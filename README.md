# Sagar Mohanty — Tutoring Website

Lead-generation site for one-on-one math tutoring (Calculus, Statistics & Probability, Linear Algebra).

Built with **Next.js 16**, **Tailwind v4**, **TypeScript**. Deployed on Vercel.

## Local development

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # production build
```

## Stack

- Next.js 16 App Router (static export friendly)
- Tailwind CSS v4 with custom warm-mentor design tokens
- Fraunces (serif) + Inter (sans) from Google Fonts
- **Desmos Calculator API** — graphing & limits (`components/DesmosCalculator.tsx`)
- **GeoGebra** — 3D vectors / linear algebra (iframe)
- **Plotly.js** — distribution explorer (`components/DistributionExplorer.tsx`)
- **Pyodide + SymPy** — in-browser symbolic solver (`components/SymbolicSolver.tsx`)
- **Wolfram Alpha** — prefilled query shortcuts (no embed)

## Content placeholders to swap

Search for these as you replace stub content:

- `Photo placeholder` in `components/Hero.tsx` — drop a real photo at `public/sagar.jpg` and swap the gradient block.
- `PLACEHOLDER` testimonials in `components/SocialProof.tsx` (each has a `// TODO: replace`).
- The Desmos preset graphs in `components/HowITeach.tsx` are illustrative — Sagar can author his own and swap `expressions` arrays.

## Contact constants

Defined in `components/Booking.tsx`, `components/Footer.tsx`, `components/WhatsAppFloat.tsx`:

```ts
const WHATSAPP = "917381501874";
const EMAIL = "mohantysagar1998@gmail.com";
```

The phone number is **never rendered as text** publicly — it only lives inside the `wa.me/` link target.

## Deploy

Pushing to `main` auto-deploys via Vercel.
