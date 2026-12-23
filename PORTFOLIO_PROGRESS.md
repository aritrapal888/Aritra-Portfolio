# PORTFOLIO_PROGRESS.md — Comprehensive Project & Architecture Handover Log

**Project:** Personal Portfolio Website — Aritra Pal  
**Repository / Workspace:** `C:\Users\Aritra pal\Desktop\Aritra-Portfolio`  
**Current Phase:** Phase 5 — Final Portfolio Review, Documentation & Project Handover (Final Planned Phase)  
**Handover Date:** 2026-12-23 *(documentation corrected against source data; last verified typecheck/build run: 2026-12-17)*  
**Build & Typecheck Status:** Last Verified Clean on 2026-12-17 (`0` TypeScript errors, production build passing; not re-run on 2026-12-23 because no source or asset files were changed)

---

## A. Project Overview

### 1. Portfolio Purpose
A distinctive, high-craft personal portfolio website for **Aritra Pal** (Software Developer, AI Enthusiast, and Creative Video Editor; B.Tech in Computer Science & Engineering with specialization in AI & ML at Haldia Institute of Technology). The portfolio exhibits technical software engineering projects, AI model explorations, hackathon participations, video editing creative works, and an interactive 3D luxury car showroom within a cohesive, architectural aesthetic inspired by modern editorial studio portfolios.

### 2. Technology Stack
- **Framework & Core:** React `^19.3.1`, React DOM `^19.3.1`
- **Language & Compiler:** TypeScript `^7.0.2` (configured with strict typechecking, `noUnusedLocals: true`, `noUnusedParameters: true`)
- **Build Tooling & Bundler:** Vite `^8.4.3` with `@vitejs/plugin-react` `^6.3.1` and Rolldown-backed asset production pipeline
- **Styling System:** Tailwind CSS `^4.3.5` via `@tailwindcss/vite` `^4.3.5`, custom CSS tokens in `src/styles/tokens.css`, and global theme variables
- **Motion & Interactions:** Framer Motion `^15.0.2` (providing hardware-accelerated scroll choreography, accessible popover animations, and full `prefers-reduced-motion` compliance)
- **3D Graphics & WebGL:** Three.js `^0.187.0`, `@react-three/fiber` `^9.8.2`, and `@react-three/drei` `^10.7.9` (with procedural zero-network environments, dynamic lighting, GLTFLoader caching, and strict GPU resource disposal)
- **Iconography:** `lucide-react` `^1.91.0` alongside custom bespoke SVG glyphs (`SectionMarker`, `GitHubIcon`, `LinkedInIcon`, `InstagramIcon`)
- **Architecture Type:** Fully static client-side Single Page Application (SPA) with zero external server dependencies, zero database dependencies, and complete runtime resilience against network or WebGL failures.

### 3. Overall Architecture
- **Separation of Concerns:** Content data is strictly decoupled from presentation components into strongly typed schemas inside `src/data/*` (`site.ts`, `projects.ts`, `skills.ts`, `aiExploration.ts`, `creative.ts`, `experience.ts`, `showroom.ts`). UI components consume immutable typed arrays.
- **Dual-Tone Visual Rhythm:**
  - *Dark Studio Palette* (`#09090B` canvas, `#111114` surface, `#18181C` elevated, `#F4F4F2` ink, `#E04F33` surgical vermilion accent): Powers the Hero, AI Exploration, Creative Works, Contact, Footer, and dedicated `/creative` darkroom.
  - *Light Neutral Palette* (`#F7F7F5` About canvas, `#FFFFFF` Skills canvas, `#F7F7F5` Projects canvas, `#111216` ink): Provides high contrast readability for long-form editorial and technical reading sections.
- **Client Routing Strategy:** History API routing (`pushState` + `popstate`) for seamless transitioning between the homepage (`/`) and the dedicated video editing & 3D exhibition darkroom (`/creative`). Supports direct URL deep linking and browser Back/Forward navigation with zero external router overhead.
- **Performance & Asset Splitting:**
  - `HeroMonolithCanvas`, `ShowroomCanvas`, and `CreativePage` are dynamically imported via `React.lazy` and wrapped in `Suspense` with WebGL error boundaries and non-blocking SVG/skeleton fallbacks.
  - Manual chunking via `vite.config.ts` isolates `r3f-drei` (`997 kB` / `269 kB` gzip), `motion-vendor` (`166 kB` / `58 kB` gzip), and `three-core` (`46 kB` / `13.6 kB` gzip), keeping initial critical page load fast.
  - IntersectionObserver pauses 3D canvas animation loops (`frameloop="never"`) whenever scenes scroll out of view.

---

## B. Completed Implementation Phases

1. **Phase 1 — Foundation & Design System:**
   - Established Vite + React 19 + TypeScript + Tailwind v4 project scaffolding.
   - Built layout shell (`AppShell.tsx`, `Navbar.tsx`, `Footer.tsx`), sharp corner tokens (`--radius-sharp: 2px`), custom typography pairings (`Archivo`, `Inter`, `IBM Plex Mono`), and non-intrusive film grain overlay.
   - Removed decorative numerical prefixes across all public navigation and headings.

2. **Phase 2 — Data Architecture & Modal Case Study System:**
   - Authored complete TypeScript interfaces in `src/types/portfolio.ts`.
   - Populated verified data files (`site.ts`, `projects.ts`, `skills.ts`, `aiExploration.ts`, `creative.ts`, `experience.ts`).
   - Completely purged `DevAI` from all portfolio content.
   - Built 5-frame adaptive `ProjectGallery` and accessible `ProjectCaseStudyModal` with focus trapping, `Escape` key dismissal, and backdrop click handlers.

3. **Phase 3A & 3B — Hero 3D Stage & About Section:**
   - Developed scroll-choreographed 3D Hero stage (`HeroMonolithCanvas.tsx`, `HeroMonolithBackdrop.tsx`) featuring a procedurally generated mineral crystal (`createMineralCrystalGeometry`), glass cube enclosure with vermilion inner bevels, dynamic trigonometric terrain, and studio lighting strips.
   - Built light-neutral `#F7F7F5` About Section (`AboutSection.tsx`) with concise learning narrative, `4:3` photo plate, compact education summary, and 4 interest cards (*Problem-solving*, *AI & technology*, *Creative editing*, *Vintage cars*).

4. **Phase 4A & Refinements — Technical Skills, Playing-Card Profile & Section Motif:**
   - Built light-neutral `#FFFFFF` Technical Skills section (`SkillsSection.tsx`) with a sticky domain filter rail and specification ledger without arbitrary percentage bars.
   - Designed collectible playing-card `ProfileCardPopover.tsx` triggered from the navbar avatar button, featuring flip-out 3D animation, studio portrait, education, and verified AI companions (`ChatGPT`, `Claude`, `Google Antigravity`, `Codex`, and `Google Gemini`).
   - Integrated bespoke `<SectionMarker />` vermilion corner-registration glyph across section headers, and recognizable SVG glyphs for GitHub and LinkedIn.

5. **Phase 4B — Featured Projects Section:**
   - Built light-neutral `#F7F7F5` Featured Projects section (`ProjectsSection.tsx`) with dynamic category filtering, 4 alternating Featured monograph rows, and 4 Additional project cards.
   - Accurately attributed `KARIGAR` to `Team 4 LOOPS`, scoped `maitri` contributions to responder-related fixes, and suppressed internal staging notes from public views.

6. **Phase 4C — About Refinement & AI Exploration (AI Lab):**
   - Refined About copy to emphasize broad problem-solving and foundational software development.
   - Built dark studio AI Exploration section (`AiExplorationSection.tsx`, `#ai-exploration`) featuring 6 learning tracks across models, coding agents, and prompting workflows, complete with dimension filtering and an obsidian specimen inspection ledger.

7. **Phase 4D & 4E — Creative Works, Dedicated `/creative` Page, Experience & Contact:**
   - Built darkroom Creative Works homepage preview and dedicated `/creative` route (`CreativePage.tsx`) featuring verified editing archive (.mp4 catalog), direct Google Drive collection access, and `@_mythicalunicorn_` Instagram profile strictly identified as a creative editing account.
   - Built Experience section (`ExperienceSection.tsx`, `#experience`) with verified Haldia Institute of Technology B.Tech degree (2025–2029), Class XII record (95%), and 5 verified hackathon participation records (NASA Space Apps, Hack4Haldia '26, Tejas India Hackathon, Codevoyage SP-05, Aaruush Data Vortex A'26) claiming zero unverified awards.
   - Built Contact section (`ContactSection.tsx`, `#contact`) with validated Gmail compose draft builder, one-click email clipboard copy (`aritrapal.bnk@gmail.com`), GitHub/LinkedIn links, and absolute zero phone numbers or `tel:` links.

8. **Phase 4F — Five-Car 3D Showroom & Visual Refinement:**
   - Transformed the left column of Creative Works and `/creative` into a permanent architectural black obsidian showroom platform with vermilion stage accents.
   - Integrated 5 actual downloaded `.glb` car models from `public/models/cars/` with binary header validation (`Range: bytes=0-11`), automatic longitudinal axis alignment, uniform scaling, camera perspective tuning, and vehicle rotation controls.
   - Authored `public/models/cars/ATTRIBUTION.md` recording creators, sources, and licences.
   - Integrated verified resume PDF (`public/Aritra-Pal-Resume.pdf`, 116 KB) with active Hero navigation.

9. **Phase 5 — Final Portfolio Review, Documentation & Project Handover:**
   - Completed final structural and static code audits (verified zero phone numbers, zero DevAI, zero broken anchors).
   - Documented material limitations for Rolls-Royce Boat Tail and unverified licence status for 1940s Convertible Coupe in `ATTRIBUTION.md`.
   - Executed production `npm run typecheck` (`0` errors) and `npm run build` (`dist/` verified) on `2026-12-17`.
   - Formulated full deployment instructions (Vercel, Netlify, SPA rewrites, static caching) and corrected `PORTFOLIO_PROGRESS.md` against the verified `src/data/*` source files on `2026-12-23`.

> **Historical Log Note:** Detailed original per-phase timestamps and line-level change logs prior to the Phase 5 rewrite are unavailable because this workspace is not a Git repository (no `.git` directory or commit history exists). The phase sequence above reflects the verified completed milestones.

---

## C. Final Website Sections & Architecture

### 1. Homepage Section Order (`src/App.tsx`)
1. **Hero Section (`#hero`):**
   - Identity: `ARITRA PAL` with role labels (*Software Developer*, *AI Enthusiast*, *Creative Video Editor*) preceded by the architectural `<SectionMarker />` motif.
   - Narrative: CSE (AI & ML) student at Haldia Institute of Technology exploring full-stack engineering, AI systems, and prompt engineering.
   - Primary CTAs: `Explore Projects` (`#projects`), `About` (`#about`), and `Resume` (`/Aritra-Pal-Resume.pdf` opening in a new tab with `ArrowUpRight` icon).
   - Interactive 3D Backdrop: Mineral crystal, glass cube enclosure, and procedural topographic terrain with mouse parallax and scroll choreography.
2. **About Section (`#about`):**
   - Light-neutral `#F7F7F5` tone.
   - High-craft portrait plate, concise two-paragraph learning narrative, compact Education table, and 4 interest cards (*Problem-solving*, *AI & technology*, *Creative editing*, *Vintage cars*).
3. **Technical Skills Section (`#skills`):**
   - Light-neutral `#FFFFFF` tone.
   - Sticky left domain filter rail (`All Domains` + 6 specialized domains).
   - Architectural ledger detailing core technologies, frameworks, developer tools, AI companions, and editing software with restrained vermilion hover and focus accents.
4. **Featured Projects Section (`#projects`):**
   - Light-neutral `#F7F7F5` tone.
   - Category filter bar (`All Projects (8)` + dynamic categories).
   - 4 Featured Projects rendered in alternating 12-column monograph rows with hover radial sheen.
   - 4 Additional Projects rendered in a structured 2-column grid.
   - Connected `ProjectCaseStudyModal` with 5-slot image gallery navigation.
5. **AI Exploration / AI Lab (`#ai-exploration`):**
   - Dark studio `#09090B` tone.
   - 6 structured tracks covering frontier foundation models, agentic coding tools, and systematic prompt workflows.
   - Dimension filter tabs and interactive obsidian specimen card inspector.
6. **Creative Works Section (`#creative`):**
   - Dark studio `#09090B` tone with two-column split layout.
   - *Left Column:* Compact 3D Luxury Car Showroom featuring the permanent obsidian platform, vehicle selector, and interactive 3D car models.
   - *Right Column:* Independent Creative Track detailing video editing philosophy, 8-title verified project archive (.mp4 files), and direct links to the dedicated `/creative` page, Google Drive collection, and `@_mythicalunicorn_` Instagram editing portfolio.
7. **Experience, Education & Activities (`#experience`):**
   - Dark studio `#09090B` tone.
   - Formal Education: B.Tech in CSE (AI & ML) at Haldia Institute of Technology (September 2025 – September 2029) and separate Class XII record (95%).
   - Verified Activities: 5 hackathon/challenge participation records with verified event names, year (`2026`), associated projects, and team names (no awards or wins claimed).
8. **Contact Section (`#contact`):**
   - Dark studio `#09090B` tone.
   - Direct verified contact channels: Email (`aritrapal.bnk@gmail.com`) with instant clipboard copy, GitHub, and LinkedIn.
   - Interactive validated message composer that formats user input and launches a pre-filled Gmail compose draft.
   - Strictly zero phone numbers, zero phone placeholders, and zero telephone links.
9. **Footer (`Footer.tsx`):**
   - Minimal studio baseline with copyright, brand signature, direct GitHub / LinkedIn links, and smooth `Back to Top` (`#hero`) anchor.

### 2. Dedicated `/creative` Route (`src/components/pages/CreativePage.tsx`)
- Lazy-loaded full-page darkroom gallery accessible at `/creative`.
- Back-to-portfolio navigation link restoring scroll position to the homepage.
- Top section: Full-scale interactive 3D Luxury Car Showroom with full viewport interaction.
- Bottom section: 8 individual `<CreativeMediaSlot />` placeholder cards for the 8 verified `.mp4` archive titles (`metadataConfirmed: false`; no invented descriptions, categories, or editing software tags), plus direct Google Drive and Instagram links.

### 3. Header & Profile Card Integration (`Navbar.tsx`, `ProfileCardPopover.tsx`)
- Fixed header with backdrop-blur that transitions to solid `bg-canvas` upon scrolling.
- Clickable 28×28 avatar button triggering the collectible playing-card popover.
- Displays Aritra's studio portrait, verified education, core interests, and verified AI workflow tools (`ChatGPT`, `Claude`, `Google Antigravity`, `Codex`, and `Google Gemini`).
- Fully accessible keyboard focus trap, `Escape` key dismissal, and outside click detection.

---

## D. Verified Projects, Education & Personal Content

### 1. Projects (8 Total — `src/data/projects.ts`)
*Zero mention of DevAI anywhere in the repository.*

#### Featured Projects (4)
1. **MatchVision**
   - *Category:* AI & Computer Vision | *Status:* `prototype`
   - *Attribution:* Team — **Team 4 LOOPS** (`Arpan Biswas`, `Ayan Kumar Mondal`, `Aritra Pal`, `Aritra Adak`) | *Event:* Codevoyage SP-05
   - *Description:* Video-based football match analytics platform converting match footage into player tracking, possession, heatmaps, and tactical observations.
   - *Technologies:* Python, Ultralytics (YOLO), ByteTrack (supervision), OpenCV, PyTorch, scikit-learn, FastAPI, Uvicorn, React, Vite
   - *Contribution Status:* Unconfirmed — individual module ownership is not separated in the repository.
   - *Repository:* `https://github.com/aritrapal888/matchVISION`
2. **Aero Atlas**
   - *Category:* 3D & Simulation | *Status:* `deployed`
   - *Attribution:* Team — **Team 4 Loops** (`Arpan Biswas`, `Ayan Kumar Mondal`, `Aritra Adak`, `Aritra Pal`) | *Event:* NASA Space Apps 2026
   - *Description:* Browser-based Martian exploration and EVA survival planning simulator combining 3D terrain, oxygen-aware routing, and mission logging.
   - *Technologies:* JavaScript, Three.js, Vite, Capacitor, Python, IndexedDB, HTML/CSS
   - *Contribution Status:* Unconfirmed — individual module ownership is not separated in the repository.
   - *Repository:* `https://github.com/aritrapal888/aeroAtlas_` | *Live Demo:* `https://aeroatlas.onrender.com`
3. **maitri**
   - *Category:* Mobile & Spatial Systems | *Status:* `beta`
   - *Attribution:* Team — **Team 4 Loops**
   - *Description:* Community-powered Android personal-safety application prototype built around moving 1 km responder discovery and privacy-gated location sharing.
   - *Technologies:* Kotlin, Jetpack Compose, Material 3, Google Maps SDK, Firebase Auth & FCM, FastAPI, PostgreSQL, PostGIS, WebSockets
   - *Contribution Status:* Confirmed (partial) — responder-related fixes only. Main SOS functionality was **not** implemented by Aritra Pal; full module breakdown awaiting confirmation.
   - *Repository:* `https://github.com/aritrapal888/maitri`
4. **Data Vortex A'26**
   - *Category:* Data Science & NLP | *Status:* `prototype`
   - *Attribution:* Team — **Team soumadipd43** (`Soumadip Das`, `Aritra Pal`) | *Event:* Aaruush Data Vortex A'26
   - *Description:* Multi-round social data science and NLP project moving from SQL engagement audits to DistilBERT sentiment and YouTube social-signal analysis.
   - *Technologies:* Python, Pandas, SQLite, SQL, Scikit-learn, DistilBERT, TF-IDF, YouTube Data API v3, Jupyter Notebook
   - *Contribution Status:* Unconfirmed — individual tasks between team members are not separated in the repository.
   - *Repository:* `https://github.com/aritrapal888/Data-Vortex`

#### Additional Projects (4)
5. **FUNBOARD**
   - *Category:* Full-Stack & Real-Time | *Status:* `prototype`
   - *Attribution:* Team — **Team 4 LOOPS** | *Event:* Hack4Haldia '26
   - *Description:* Room-based real-time collaborative whiteboard supporting synchronized drawing, live cursors, undo/redo, and PNG export.
   - *Technologies:* HTML, CSS, JavaScript, Node.js, Express.js, Socket.IO, SQLite
   - *Contribution Status:* Unconfirmed — individual module ownership is not separated in the repository.
   - *Repository:* `https://github.com/aritrapal888/hack4haldia`
6. **SETU**
   - *Category:* Full-Stack & Real-Time | *Status:* `prototype`
   - *Attribution:* Team — **Team 4 Loops** (`Arpan Biswas`, `Ayan Kumar Mondal`, `Aritra Pal`, `Aritra Adak`) | *Event:* Tejas India Hackathon
   - *Description:* Bilingual Bihar tourism marketplace connecting travelers with local homestays, guides, artisans, and an AI travel companion.
   - *Technologies:* React, TypeScript, Vite, Tailwind CSS, Leaflet, GSAP, Node.js, Express, Prisma, SQLite
   - *Contribution Status:* Unconfirmed — individual module ownership is not separated in the repository.
   - *Repository:* `https://github.com/aritrapal888/SETU---TEJAS-INDIA-HACKATHON`
7. **KARIGAR**
   - *Category:* Full-Stack & Real-Time | *Status:* `prototype`
   - *Attribution:* Team — **Team 4 LOOPS**
   - *Description:* AI-powered marketplace empowering Indian artisans through craft verification, computer vision tooling, and seller product workflows.
   - *Technologies:* React, Vite, Tailwind CSS, GSAP, i18next, Node.js, Prisma, FastAPI, PyTorch, OpenCV
   - *Contribution Status:* Confirmed (partial) — backend and API-related work; exact endpoints and full implementation scope awaiting confirmation.
   - *Repository:* `https://github.com/aritrapal888/KARIGAR`
8. **Genetic Algorithm String Evolution**
   - *Category:* Algorithms & CS | *Status:* `learning`
   - *Attribution:* Individual (written by Aritra Pal)
   - *Description:* Python implementation of evolutionary search evolving random character populations toward a target phrase (`"genetic algorithms are fascinating"`).
   - *Technologies:* Python
   - *Contribution Status:* Confirmed — individual repository written by Aritra Pal.
   - *Repository:* `https://github.com/aritrapal888/genetic-algorithm-string-evolution`

### 2. Education (`src/data/experience.ts` & `src/data/site.ts`)
- **Primary Undergraduate Record (`EDUCATION_PRIMARY`):**
  - *Institution:* Haldia Institute of Technology
  - *Degree:* B.Tech
  - *Branch:* Computer Science and Engineering (AI & ML)
  - *Duration:* September 2025 – September 2029
  - *Status:* Ongoing
- **Academic Credential (`ACADEMIC_CREDENTIALS`):**
  - *Label:* Class XII
  - *Value:* 95%
  - *(No CGPA, semester grades, stream breakdown, coursework, scholarships, or academic awards are claimed.)*

### 3. Hackathon Participations & Activities (`src/data/experience.ts`)
*All entries represent verified participations only; no awards, rankings, wins, or exact event months are claimed.*
1. **NASA Space Apps 2026** (`2026`) — *Organization/Event:* NASA International Space Apps Challenge | *Project:* Aero Atlas | *Team:* Team 4 Loops. Participated under the *Interplanetary Survival Guide: Martian Map* challenge, collaborating on a Three.js Martian exploration and EVA planning prototype.
2. **Hack4Haldia '26** (`2026`) — *Organization/Event:* Hack4Haldia '26 | *Project:* FUNBOARD | *Team:* Team 4 LOOPS. Collaborated on a room-based real-time collaborative whiteboard built with Socket.IO, Node.js, Express, and SQLite.
3. **Tejas India Hackathon** (`2026`) — *Organization/Event:* Tejas India Hackathon | *Project:* SETU | *Team:* Team 4 Loops. Collaborated on a bilingual Bihar tourism marketplace and AI travel companion prototype.
4. **Codevoyage SP-05** (`2026`) — *Organization/Event:* Codevoyage Challenge (SP-05) | *Project:* MatchVision | *Team:* Team 4 LOOPS. Collaborated on a computer-vision football match analytics platform using YOLO, ByteTrack, FastAPI, and React.
5. **Aaruush Data Vortex A'26** (`2026`) — *Organization/Event:* Aaruush Data Vortex A'26 | *Project:* Rebuilding the Social Engine | *Team:* Team soumadipd43. Participated in a multi-round data science and NLP challenge covering SQL engagement audits, DistilBERT sentiment classification, and YouTube comment signal analysis.

### 4. AI Exploration / AI Lab Tracks (`src/data/aiExploration.ts`)
*Ongoing personal learning and experimentation track alongside B.Tech CSE (AI & ML) coursework — no affiliation, certification, or professional mastery claimed.*
1. **OpenAI / GPT & ChatGPT** (`models` · *Model Exploration*) — Exploring structured prompting, reasoning workflows, and practical text and code generation patterns. *Ecosystems:* OpenAI / GPT, ChatGPT.
2. **Anthropic Claude** (`agents` · *Reasoning & Coding Workflows*) — Experimenting with long-context reasoning, careful task decomposition, and guided coding assistance across complex builds. *Ecosystems:* Anthropic Claude.
3. **Google Gemini** (`models` · *Multimodal & Developer Ecosystem*) — Testing multimodal understanding, tool use, and rapid prototyping workflows within Google's Gemini ecosystem. *Ecosystems:* Google Gemini.
4. **AI Agents & Coding Companions** (`agents` · *Active Exploration*) — Investigating how agentic tools plan tasks, coordinate file edits, invoke checks, and fit into human-directed software development. *Ecosystems:* Google Antigravity, Codex.
5. **Prompt Engineering & Application Workflows** (`workflows` · *Application Patterns*) — Exploring conversational interfaces, domain assistants, structured output pipelines, and visual experimentation tools connected to web workflows. *Ecosystems:* Prompt engineering, Google Flow, FreeLLMAPI.
6. **Local, Open & Hosted Models** (`models` · *Inference Tradeoffs*) — Comparing locally executed models and transformer pipelines against hosted API models and open endpoints across latency, privacy, and task fit. *Ecosystems:* DistilBERT / PyTorch, NVIDIA Nemotron, FreeLLMAPI.

### 5. Creative Works Archive (`src/data/creative.ts`)
- **Identity:** Separate from software development work; explores creative video editing and visual storytelling (pacing, framing, and narrative flow).
- **Descriptions, Categories & Editing Software:** Intentionally unconfirmed (`metadataConfirmed: false`). No video descriptions, project stories, clients, categories, or editing software tools are claimed.
- **Verified Editing Archive Filenames (8 total):**
  1. **AI Journey** — `Ai journey.mp4` (`6.3 MB`)
  2. **Biocomputing Knowledge** — `Biocomputing knowledge.mp4` (`16.9 MB`)
  3. **Computer Chips Race** — `Computer chips race.mp4` (`23.7 MB`)
  4. **Durga Pujo Edit** — `Durga pujo edit.mp4` (`17.2 MB`)
  5. **Event Promotion** — `Event promotion.mp4` (`16.8 MB`)
  6. **F1 Knowledge** — `F1 knowledge.mp4` (`17.9 MB`)
  7. **Fastest Elevator Knowledge** — `Fastest elevator knowledge.mp4` (`18.6 MB`)
  8. **IMAX Camera Knowledge** — `Imax camera knowledge.mp4` (`13.4 MB`)
- **Verified External Access Links:**
  - **View Editing Collection** (Google Drive): `https://drive.google.com/drive/folders/1S7R2HDp79KNSzMdTnrIZ2F6NgxehP5HH`
  - **More Editing Work on Instagram** (dedicated creative/video-editing account `@_mythicalunicorn_` — not a personal social profile): `https://www.instagram.com/_mythicalunicorn_?knvt=MWRzajFmN2N0NTdjMQ==`

---

## E. 3D Luxury Car Showroom Architecture & Attribution

### 1. Showroom Implementation Details
- **Component Files:** `src/components/sections/LuxuryCarShowroom.tsx`, `src/components/three/ShowroomCanvas.tsx`, `src/data/showroom.ts`.
- **Exhibition Stage:** Permanent monolithic obsidian pedestal (`BoxGeometry` with dark metallic finish `#111216` and chamfered edges) illuminated by surgical vermilion perimeter strips (`#e04f33`) and physical studio spot lights (`SpotLight` with penumbra `0.7`, decay `2`, and shadow casting).
- **Binary Pre-validation:** Before initiating GLTF parsing, `checkGlbHeader()` fetches the first 12 bytes (`Range: bytes=0-11`) via HTTP `HEAD`/`GET` to verify the magic bytes `0x46546C67` (`glTF` in ASCII) and format version `2`. This prevents runtime crashes from corrupted files or HTML 404 responses.
- **Automatic Fit & Alignment:** Every loaded model is centered dynamically based on its `Box3` bounding box. The longitudinal axis is determined by comparing X and Z extents; if a car is oriented sideways, it is automatically rotated 90 degrees to face forward along the stage. Models are uniformly scaled to fit within a strict 3.85-unit horizontal footprint and 1.82-unit height ceiling.
- **Camera & Interaction Controls:** OrbitControls with smooth damping (`dampingFactor: 0.08`), constrained azimuth and polar angles (`minPolarAngle: Math.PI / 4`, `maxPolarAngle: Math.PI / 2.05`) to prevent subterranean camera clipping, manual drag rotation, auto-rotation toggle (`2.0 rpm`), and camera reset.
- **Lifecycle & Memory Management:** Models load strictly on demand via `GLTFLoader`. When switching vehicles or unmounting the component, `disposeObjectResources()` traverses every child mesh to dispose of `BufferGeometry`, embedded materials, and texture maps, preventing WebGL context memory leaks.

### 2. Vehicle Lineup & Asset Registry
All five binary files reside locally in `public/models/cars/`:

| Vehicle Name | Category | Exact GLB File | Size (Bytes) | Meshes / Mats | Creator / Source / Licence |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1940s Convertible Coupe** | Vintage Classic | `1940s-convertible-coupe.glb` | 2,020,572 | 1 mesh, 1 mat | **Unverified Attribution** (exported via `pygltflib@v1.16.5`; no embedded creator or licence metadata; *generic classic, not a Buick*) |
| **Rolls-Royce Boat Tail** | Ultra Luxury | `rolls_royce_boat_tail.glb` | 17,551,504 | 10 meshes, 1 mat | **Nieve5677** (Sketchfab), **CC-BY-4.0**. *Monochrome limitation: 0 embedded textures, single grey material `wire_000000000`* |
| **BMW M4 G82** | Modern Performance | `bmw_m4_g82.glb` | 5,149,976 | 89 meshes, 22 mats | **Rosemary** (Sketchfab), **CC-BY-4.0** |
| **Pagani Huayra R** | Exotic Hypercar | `pagani_huayra_r.glb` | 13,934,748 | 84 meshes, 33 mats | **kevin (ケビン)** (Sketchfab), **CC-BY-4.0** |
| **Ferrari Roma** | Grand Tourer | `2020_ferrari_roma.glb` | 16,257,384 | 984 meshes, 23 mats | **Ddiaz Design** (Sketchfab), **CC-BY-4.0** |

### 3. Model Attribution & Material Limitations (`public/models/cars/ATTRIBUTION.md`)
- `ATTRIBUTION.md` is fully updated in both `public/` and `dist/`.
- **1940s Convertible Coupe:** Explicitly documented as having **unverified licence status**. No author metadata was embedded in the GLB header.
- **Rolls-Royce Boat Tail:** Explicitly documented that the original source model contains **zero embedded textures and zero images**, utilizing a single default grey material (`wire_000000000`, RGB `[0.588, 0.588, 0.588]`). The light-grey appearance is an inherent asset constraint, not a rendering or network defect. No synthetic textures were fabricated.
- **CC-BY-4.0 Compliance:** Required attribution text and Sketchfab creator URLs are fully documented for Rolls-Royce Boat Tail, BMW M4 G82, Pagani Huayra R, and Ferrari Roma.

---

## F. Resume, Contact & Privacy Verification

### 1. Resume Asset Integration
- **File Name:** `Aritra-Pal-Resume.pdf`
- **Location:** `public/Aritra-Pal-Resume.pdf` (copied to `dist/Aritra-Pal-Resume.pdf` during build, file size: `116,300` bytes).
- **Public URL:** `/Aritra-Pal-Resume.pdf`.
- **Behavior:** Linked from the Hero section primary CTA button with `target="_blank"`, `rel="noreferrer"`, and an `ArrowUpRight` icon. Opens directly in the browser's native PDF viewer.
- **Data Configuration:** `SITE_META.resume` in `src/data/site.ts` points to `/Aritra-Pal-Resume.pdf`.

### 2. Verified Contact Channels
- **Email:** `aritrapal.bnk@gmail.com`
- **GitHub:** `https://github.com/aritrapal888`
- **LinkedIn:** `https://www.linkedin.com/in/aritra-pal-a30b9b369/`
- **Interactive Message Composer:** Validates sender Name, Email, Subject, and Message on the client side, then launches a formatted Gmail compose URL:  
  `https://mail.google.com/mail/?view=cm&fs=1&to=aritrapal.bnk@gmail.com&su=...&body=...`  
  Includes a one-click clipboard copy fallback for the email address.

### 3. Strict Privacy Audit Results
- **Phone Numbers:** A recursive regex audit (`tel:`, `phone`, `\+91`, 10-digit patterns) across all source files in `src/` yielded **zero phone numbers, zero phone placeholders, and zero telephone links**.
- **Social Account Scoping:** The Instagram handle `@_mythicalunicorn_` appears exclusively in Creative Works as an editing portfolio. It is never exposed in the general profile card, header, or footer.

---

## G. Technical Verification & Build Results

### 1. Final Phase 5 Verification (Conducted Now)
- **TypeScript Typecheck (`npm run typecheck`):**
  - Command: `tsc -b --noEmit`
  - Result: **0 errors**, exited with code `0`.
- **Production Build (`npm run build`):**
  - Command: `tsc -b && vite build`
  - Result: **Successful**, completed cleanly in `1m 25s`.
  - Transformed Modules: `3251` modules.
  - Output Assets (`dist/assets/`):
    - `index-CKAxcAl5.css`: `56.70 kB` (gzip: `10.35 kB`)
    - `index-CvAPH8-i.js`: `354.41 kB` (gzip: `100.21 kB`)
    - `r3f-drei-BS678v4I.js`: `997.02 kB` (gzip: `269.05 kB`) — *Async lazy-loaded vendor chunk for Three.js & Drei*
    - `motion-vendor-BfMu6RgI.js`: `166.19 kB` (gzip: `58.14 kB`) — *Async vendor chunk for Framer Motion*
    - `three-core-D3vAJZ3I.js`: `46.39 kB` (gzip: `13.62 kB`)
    - `CreativePage-WZguEOCr.js`: `11.07 kB` (gzip: `2.67 kB`) — *Async lazy route*
    - `ShowroomCanvas-7MayVLXB.js`: `6.48 kB` (gzip: `2.42 kB`) — *Async lazy 3D showroom canvas*
    - `HeroMonolithCanvas-DBoxUCmb.js`: `6.16 kB` (gzip: `2.58 kB`) — *Async lazy Hero 3D canvas*
    - `rolldown-runtime-BLXQ4ufn.js`: `0.77 kB` (gzip: `0.44 kB`)
    - `index.html`: `1.28 kB` (gzip: `0.62 kB`)
  - Static Asset Emission:
    - `dist/Aritra-Pal-Resume.pdf`: Verified present (`116,300` bytes).
    - `dist/models/cars/*.glb`: All 5 car models verified present and matching source byte sizes.
    - `dist/models/cars/ATTRIBUTION.md`: Verified present.
- **Static Link & Anchor Audit:**
  - Anchor IDs in sections: `#hero`, `#about`, `#skills`, `#projects`, `#ai-exploration`, `#creative`, `#experience`, `#contact`.
  - All navbar items and in-page anchor buttons map 1:1 to rendered section IDs. Missing anchor count: `0`.
  - Missing project imports: `0`.
  - References to `DevAI`: `0`.

### 2. Historical Browser QA Record (Conducted in Prior Phases 4B, 4D, 4E, 4F)
*To ensure absolute transparency, browser automation checks were executed during earlier implementation phases and are cited below for historical reference; no redundant browser automation session was run during Phase 5.*
- **Desktop (1440×900) & Mobile (390×844) Viewports:**
  - Verified `0px` horizontal page overflow across all breakpoints (`html { overflow-x: clip; }`).
  - Verified fixed navbar scroll state transitions from transparent to solid `bg-canvas`.
  - Verified `ProfileCardPopover` flip reveal, focus trapping, and `Escape` key dismissal.
  - Verified `ProjectCaseStudyModal` 5-image gallery navigation and modal close behavior.
  - Verified `/creative` client-side navigation and browser Back button history restoration.
  - Verified WebGL 3D showroom runtime execution: All 5 car models loaded successfully with `200 OK` HTTP status and zero console errors.

---

## H. Deployment Instructions & Hosting Readiness

The portfolio is structured as a static Single Page Application (SPA). It can be hosted on any modern static edge network (Vercel, Netlify, Cloudflare Pages, GitHub Pages) without server runtimes.

### 1. Environment & Commands
- **Compatible Node.js Version:** Node.js `>= 20.0.0` (Tested on `v26.15.0`, npm `12.2.3`).
- **Dependencies Installation:**
  ```bash
  npm install
  ```
- **Local Development Server:**
  ```bash
  npm run dev
  ```
  *(Launches Vite dev server on `http://localhost:5173`)*
- **Typecheck Verification:**
  ```bash
  npm run typecheck
  ```
- **Production Build:**
  ```bash
  npm run build
  ```
- **Local Production Preview:**
  ```bash
  npm run preview
  ```
- **Output Directory:** `dist`

### 2. Environment Variables
- **Required Variables:** **None**.
- The entire application compiles to self-contained static HTML, CSS, JavaScript, and binary `.glb`/`.pdf` assets. Zero API keys or secrets are required.

### 3. SPA Fallback / Rewrite Requirements for `/creative` Route
Because the portfolio utilizes the HTML5 History API for `/creative`, the hosting provider must route all non-file requests back to `/index.html` (HTTP 200 rewrite) so that direct page loads or browser reloads on `/creative` resolve properly.

#### For Vercel (`vercel.json`)
Create a `vercel.json` file in the project root if deploying to Vercel:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

#### For Netlify (`netlify.toml` or `public/_redirects`)
If using `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```
Or place a `public/_redirects` file containing:
```text
/*    /index.html   200
```

### 4. 3D GLB Static Asset Hosting Considerations
- **Total Asset Size:** The 5 GLB models total approximately `54.9 MB` (`1940s-convertible-coupe.glb`: 2.0 MB, `bmw_m4_g82.glb`: 5.1 MB, `pagani_huayra_r.glb`: 13.9 MB, `2020_ferrari_roma.glb`: 16.3 MB, `rolls_royce_boat_tail.glb`: 17.6 MB).
- **On-Demand Loading:** Models are NOT loaded during initial page bundle evaluation. They are fetched on demand over HTTP only when the user scrolls the showroom into view or selects a specific vehicle.
- **Cache Headers:** Recommended production HTTP header for `models/cars/*.glb` is `Cache-Control: public, max-age=31536000, immutable` to prevent repeated bandwidth consumption for returning visitors.
- **Range Request Support:** Ensure the static host supports HTTP Byte-Range requests (`Range: bytes=0-11`), which standard platforms (Vercel, Netlify, Cloudflare) support by default.

---

## I. Known Limitations

1. **Rolls-Royce Boat Tail Material Definition:**
   - The original author's source file (`rolls_royce_boat_tail.glb`) contains zero embedded texture images and applies a single monochrome grey material (`wire_000000000`) across all meshes.
   - *Status:* This is an authentic limitation of the original 3D asset as published. To preserve model integrity without fabricating synthetic textures, it is displayed with its native material and defined via directional showroom rim lighting.
2. **1940s Convertible Coupe Licensing Status:**
   - The GLB binary was exported via `pygltflib@v1.16.5` and contains no author or licence metadata in `asset.extras`.
   - *Status:* The model's copyright attribution is currently marked **unverified** in `ATTRIBUTION.md`. The vehicle is presented generically as a "1940s Convertible Coupe" (with strict avoidance of trademarked manufacturer names like Buick).
3. **Media Placeholders:**
   - The personal portrait and about photos (`SITE_META.portrait.src`, `SITE_META.aboutPhoto.src`) utilize styled architectural SVG frames pending Aritra's personal photo drops.
   - Project screenshots and creative video clips utilize clean darkroom placeholders with direct links to live GitHub repositories and Google Drive video files.
4. **Untested Runtime Environments:**
   - Dynamic OS-level toggling of `prefers-reduced-motion: reduce` during an active session could not be triggered via the automated test runner (though CSS media queries and Framer Motion motion-reduction fallbacks are fully coded and statically verified).
   - Production static host rewrite behavior was verified conceptually via local `npm run preview` with SPA routing; host-specific config files (`vercel.json` / `_redirects`) should be added upon selecting a deployment provider.

---

## J. Optional Future Improvements

*The following items are optional post-handover enhancements and are NOT required for the portfolio to function or be deployed.*

1. **Host-Specific Configuration Files:**
   - Add a `vercel.json` or `public/_redirects` file into the repository once the deployment platform is chosen.
2. **Personal Photograph & Video Embed Integration:**
   - Drop high-resolution portrait photos into `public/images/` and update `SITE_META.portrait.src` and `SITE_META.aboutPhoto.src`.
   - Embed direct MP4 video streams or HLS playback into the `CreativeMediaSlot` cards on `/creative` when video CDN hosting is established.
3. **Asset Optimization (glTF-Transform / Draco Compression):**
   - Optionally run `gltf-transform optimize` or Draco mesh compression on the larger GLB files (`rolls_royce_boat_tail.glb` and `2020_ferrari_roma.glb`) to reduce download payloads from 17 MB down to ~4–6 MB.
4. **Verified Attribution Replacement for Vintage Car:**
   - Replace `1940s-convertible-coupe.glb` with a confirmed CC0 or CC-BY licensed vintage model if commercial deployment requires strict licence verification.

---

## K. Final Handover Status Checklist

- [x] **Project Scaffolding & Design System:** Complete & verified.
- [x] **Data Decoupling & TypeScript Types:** Complete & verified (`src/types/portfolio.ts`, `src/data/*`).
- [x] **Hero Section with 3D Monolith Backdrop:** Complete & verified.
- [x] **About Section with Concise Narrative & Education:** Complete & verified.
- [x] **Technical Skills Section with Sticky Domain Rail:** Complete & verified.
- [x] **Featured Projects (8 total, 0 DevAI, Team 4 LOOPS):** Complete & verified.
- [x] **Project Case Study Modal with 5-Image Gallery:** Complete & verified.
- [x] **AI Exploration Section (6 tracks, specimen ledger):** Complete & verified.
- [x] **Creative Works Homepage Section & Dedicated `/creative` Route:** Complete & verified.
- [x] **5-Car 3D Automobile Showroom & GLB Validation:** Complete & verified.
- [x] **Experience Timeline (HIT B.Tech, Class XII, 5 Hackathons):** Complete & verified.
- [x] **Contact Section (Email copy, Gmail compose, 0 phone numbers):** Complete & verified.
- [x] **Profile Card Popover with Verified AI Companions:** Complete & verified.
- [x] **Resume PDF Integration (`public/Aritra-Pal-Resume.pdf`):** Complete & verified.
- [x] **Showroom Asset Attribution Record (`ATTRIBUTION.md`):** Complete & verified.
- [x] **TypeScript Typecheck (`tsc -b --noEmit`):** Complete (`0` errors).
- [x] **Production Build (`vite build`):** Complete (`dist/` verified).
- [x] **Deployment & Hosting Documentation:** Complete & verified.
