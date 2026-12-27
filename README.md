<div align="center">

<img src="docs/readme-hero.svg" alt="Aritra Pal — Software Developer, AI Explorer, Creative Editor" width="100%">

[![Live Portfolio](https://img.shields.io/badge/EXPLORE_PORTFOLIO-E04F33?style=for-the-badge&logo=vercel&logoColor=white)](https://aritra-portfolio.vercel.app)
[![GitHub](https://img.shields.io/badge/GITHUB-18181C?style=for-the-badge&logo=github&logoColor=F4F4F2)](https://github.com/aritrapal888)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-18181C?style=for-the-badge&logo=linkedin&logoColor=F4F4F2)](https://www.linkedin.com/in/aritra-pal-a30b9b369/)

![React 19](https://img.shields.io/badge/React-19-09090B?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript 7](https://img.shields.io/badge/TypeScript-7-09090B?style=flat-square&logo=typescript&logoColor=3178C6)
![Vite 8](https://img.shields.io/badge/Vite-8-09090B?style=flat-square&logo=vite&logoColor=B7A4FF)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-09090B?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Three.js](https://img.shields.io/badge/Three.js-3D-09090B?style=flat-square&logo=threedotjs&logoColor=F4F4F2)

</div>

---

## 01 / The Portfolio

A personal portfolio documenting my work across software development, artificial intelligence, and creative video editing.

Built with an architectural, editorial visual language, it brings together an immersive 3D introduction, project case studies, interactive experiences, and a dedicated creative archive.

**Live:** [aritra-portfolio.vercel.app](https://aritra-portfolio.vercel.app)

## 02 / Visual Identity

The interface draws from a dark studio aesthetic: obsidian backgrounds, restrained vermilion accents, and crisp ivory typography.

<table>
  <tr>
    <td align="center"><img src="https://singlecolorimage.com/get/09090B/72x36" width="72" height="36" alt="Obsidian swatch"><br><code>#09090B</code><br>Obsidian</td>
    <td align="center"><img src="https://singlecolorimage.com/get/111114/72x36" width="72" height="36" alt="Surface swatch"><br><code>#111114</code><br>Surface</td>
    <td align="center"><img src="https://singlecolorimage.com/get/18181C/72x36" width="72" height="36" alt="Raised swatch"><br><code>#18181C</code><br>Raised</td>
    <td align="center"><img src="https://singlecolorimage.com/get/E04F33/72x36" width="72" height="36" alt="Vermilion swatch"><br><code>#E04F33</code><br>Vermilion</td>
    <td align="center"><img src="https://singlecolorimage.com/get/F4F4F2/72x36" width="72" height="36" alt="Ivory swatch"><br><code>#F4F4F2</code><br>Ivory</td>
  </tr>
</table>

The visual rhythm moves between immersive dark sections and lighter editorial sections to balance atmosphere and readability.

## 03 / What's Inside

- **Immersive 3D Hero** — Scroll-choreographed introduction with a procedural mineral crystal, glass enclosure, and animated topographic terrain.
- **About & Education** — Background and academic information.
- **Technical Skills** — Technology domains presented through a structured, data-driven interface.
- **Project Showcase** — Project case studies with category filtering, image galleries, and detail views.
- **AI Exploration / AI Lab** — AI models, coding agents, and prompting workflows.
- **Creative Archive** — Video-editing work on the dedicated `/creative` route.
- **Interactive 3D Showroom** — Browser-based vehicle models loaded from local GLB assets.
- **Experience & Contact** — Activities and contact information.

## 04 / Selected Projects

| Project | Focus |
|---|---|
| [MatchVision](https://github.com/aritrapal888/matchVISION) | AI & Computer Vision |
| [Aero Atlas](https://github.com/aritrapal888/aeroAtlas_) | 3D & Simulation |
| [maitri](https://github.com/aritrapal888/maitri) | Mobile & Spatial Systems |
| [Data Vortex A'26](https://github.com/aritrapal888/Data-Vortex) | Data Science & NLP |
| [FUNBOARD](https://github.com/aritrapal888/hack4haldia) | Full-Stack & Real-Time |
| [SETU](https://github.com/aritrapal888/SETU---TEJAS-INDIA-HACKATHON) | Full-Stack Development |
| KARIGAR | Digital Platform |
| Genetic Algorithm String Evolution | Algorithms & Experimentation |

The portfolio includes collaborative work. Project presence should not be read as a claim of sole authorship.

## 05 / Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build & Styling | Vite 8, Tailwind CSS 4 |
| Motion & Icons | Framer Motion, Lucide React |
| 3D | Three.js, React Three Fiber, React Three Drei |

The codebase also uses data-driven content modules, reusable components, lazy-loaded experiences, custom CSS design tokens, and Browser History API routing.

This is a client-side application; it does not require a dedicated project backend or database to run.

## 06 / Run Locally

### Prerequisites

- Node.js (compatible with the installed Vite version)
- npm

### Installation

```bash
git clone https://github.com/aritrapal888/Aritra-Portfolio.git
cd Aritra-Portfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Preview the production build locally |

## 07 / Project Structure

```text
Aritra-Portfolio/
├── public/
│   ├── images/projects/
│   ├── models/cars/
│   └── Aritra-Pal-Resume.pdf
├── docs/
│   └── PROJECT_CONTEXT.md
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── pages/
│   │   ├── sections/
│   │   ├── three/
│   │   └── ui/
│   ├── data/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## 08 / Deployment

The live portfolio is hosted on Vercel.

| Setting | Value |
|---|---|
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |

The app includes a client-side `/creative` route. If deploying to another static host, configure SPA fallback so direct visits to that route serve the application entry point.

## 09 / 3D Asset Attribution

The interactive showroom uses locally stored GLB vehicle models. Attribution details are recorded in [`public/models/cars/ATTRIBUTION.md`](public/models/cars/ATTRIBUTION.md).

Please consult that file before reusing the models; creator/licence metadata is not fully verified for every asset.

## 10 / Connect

**Aritra Pal**  
B.Tech Computer Science & Engineering (AI & ML)  
Haldia Institute of Technology · 2025–2029

- Email: [aritrapal.bnk@gmail.com](mailto:aritrapal.bnk@gmail.com)
- GitHub: [@aritrapal888](https://github.com/aritrapal888)
- LinkedIn: [Aritra Pal](https://www.linkedin.com/in/aritra-pal-a30b9b369/)

---

<div align="center">

**Designed in obsidian and vermilion. Built with curiosity.**

</div>
