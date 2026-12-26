# GravonLabs Website — Design System

> **Canonical Brand Reference:** See [BRAND_KIT.md](./BRAND_KIT.md) for the full cross-channel brand tokens shared across Website, YouTube (`@gravonlabs`), and LinkedIn.

## 1. Design Tokens (Synced with `src/index.css`)
- **Theme Mode:** Warm Paper light canvas with Deep Ink (`#0D1117`) contrast bands ("instrument panel" aesthetic)
- **Typography:**
  - Display: `Bricolage Grotesque` (Bold 700, tight tracking `-0.02em`)
  - Body: `Inter` (400–700)
  - Mono / Data: `JetBrains Mono` (400–600)
- **Surfaces:**
  - Light Background: `#F4F2ED` (Warm Paper) / `#ECE9E1` (Alt Paper)
  - Light Card Surface: `#FFFFFF`
  - Dark Section Canvas: `#0D1117` (Deep Ink) / `#161B24` (Raised Ink)
- **Brand Colors (GravonLabs Teal):**
  - Primary (light surface): `#0D9488` (hover `#0F766E`)
  - Luminous Accent (dark surface & logo mark): `#14B8A6`
  - Bright Highlight: `#2DD4BF`
- **Radii:** `--r-sm: 8px`, `--r-md: 12px`, `--radius-base: 14px`, `--r-lg: 20px`, `--r-full: 999px`

## 2. Core Pages & Funnel Architecture
1. **Home (`/`)**:
   - Top announcement banner (Free Live Workshop)
   - Hero ("Building & automating workflows with AI.") + `WorkflowAgentPanel`
   - Four Services (`App Development`, `Process Automation`, `AI Training`, `AI Agents`)
   - Proof / Selected Work, Workflow Approach, Who We Help
   - Contact & Call Booking (`#contact`)
2. **Free Resources & Guides (`/resources` & `/resources/:slug`)**:
   - Email-gated companion PDF guides and starter kits linked directly from YouTube video descriptions and LinkedIn posts (starting with the OpenClaw 24/7 WhatsApp AI Employee Guide).
3. **Free Workshop (`/workshop`)**:
   - Dedicated conversion landing page for *AI Automation for Beginners*.
4. **About (`/about`)**:
   - Founder credibility (20+ years enterprise banking & pharma engineering rigor).

## 3. Implementation Rules
- Always use the CSS custom properties in `src/index.css` — never introduce off-brand blues or arbitrary fonts.
- Keep animations crisp, subtle, and respectful of `prefers-reduced-motion` using `framer-motion` ease `[0.2, 0, 0, 1]`.
- Every form must submit to a real lead-capture endpoint (configured via `VITE_*` env vars) rather than relying solely on `mailto:`.
