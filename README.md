# 📰 The Paper Portfolio

> An editorial broadsheet-inspired personal portfolio for **Md. Emrul Hossain** — combining a unified resume, curated web & desktop projects, cybersecurity practice, and documentary photography.

![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

---

## Preview

<p align="center">
  <img src="docs/preview.png" alt="The Paper Portfolio broadsheet homepage" width="100%" />
</p>

---

## Features

- **Editorial Broadsheet Design** — Tactile newsprint textures paired with `UnifrakturMaguntia`, `Antonio`, `Lora`, and `IBM Plex Mono` typography.
- **Multi-Page App Router Layout** — Dedicated routes for Home (`/`), Selected Work (`/work`), Unified Resume (`/resume`), Documentary Photography (`/hobby`), and Contact (`/contact`).
- **Paper-Sheet Page Transitions** — Smooth custom transitions managed through `PaperTransitionContext.tsx`.
- **Interactive Project Showcase** — Filterable showcase across Web Apps, Systems, and Security projects.
- **Security Hardening Utilities** — External URL validation and tests (`lib/security.ts`, `lib/portfolio-logic.test.ts`).

## Project Structure

```text
.
├── app/
│   ├── contact/        # Contact page
│   ├── hobby/          # Documentary photography showcase
│   ├── resume/         # Unified resume view
│   ├── work/           # Project gallery
│   ├── layout.tsx      # Broadsheet fonts & shared chrome
│   └── page.tsx        # Front page hero
├── components/         # BroadsheetHeader, FrontPageHero, ProjectsSection, ResumeSection, PhotographySection, SiteFooter
├── docs/
│   └── preview.png     # Portfolio screenshot
├── lib/                # Portfolio data, logic utilities, security helpers & tests
└── public/             # Paper textures, project previews, and media assets
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Author

**Md. Emrul Hossain** — [@6emrulhossain9](https://github.com/6emrulhossain9)
