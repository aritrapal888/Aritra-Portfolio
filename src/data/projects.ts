import type { Project, ProjectImageSlot } from "../types/portfolio";

export const MAX_PROJECT_IMAGES = 5;

function createPlaceholderSlots(
  projectId: string,
  projectName: string,
  labels: [string, string, string, string, string]
): ProjectImageSlot[] {
  return labels.map((label, index) => ({
    id: `${projectId}-img-${index + 1}`,
    alt: `${projectName} — ${label}`,
    label,
    note: "Screenshot awaiting supply",
  }));
}

export const PROJECTS: Project[] = [
  {
    id: "matchvision",
    order: 1,
    name: "MatchVision",
    tier: "featured",
    category: "AI & Computer Vision",
    shortDescription:
      "Video-based football match analytics platform converting match footage into player tracking, possession, heatmaps, and tactical observations.",
    detailedOverview:
      "MatchVision processes football match recordings frame by frame through computer vision, multi-object tracking, and analytics pipelines to present explainable observations—explicitly separating measured zero values from unavailable visual evidence.",
    problemAndObjective:
      "Traditional match analysis often relies on dedicated tracking hardware or expensive commercial platforms. MatchVision aims to make structured match review accessible from standard video footage.",
    approachAndImplementation:
      "Built in three logical layers: a YOLO-based detection and ByteTrack multi-object tracking computer vision layer, a football analytics engine for possession, passing, speed, distance, tactical shape, and highlights, and a FastAPI + React web dashboard.",
    technologies: [
      "Python",
      "Ultralytics (YOLO)",
      "ByteTrack (supervision)",
      "OpenCV",
      "PyTorch",
      "scikit-learn",
      "FastAPI",
      "Uvicorn",
      "React",
      "Vite",
    ],
    attribution: "team",
    teamName: "Team 4 LOOPS",
    teamMembers: ["Arpan Biswas", "Ayan Kumar Mondal", "Aritra Pal", "Aritra Adak"],
    eventOrHackathon: "Codevoyage SP-05",
    repositoryUrl: "https://github.com/aritrapal888/matchVISION",
    status: "prototype",
    contributionConfirmed: false,
    contributionSummary:
      "Awaiting confirmation — individual module ownership is not separated in the repository.",
    media: {
      images: [
        {
          id: "matchvision-img-1",
          src: "/images/projects/matchvision/matchvision-overview.jpeg",
          alt: "MatchVision — Analytics Dashboard Overview showing team possession, players tracked, distance analyzed, ball control bar, and coach report shortcut",
          label: "Analytics Dashboard Overview",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Matchvision 7-BjvFJNOp.jpeg",
        },
        {
          id: "matchvision-img-2",
          src: "/images/projects/matchvision/matchvision-tracking-video.jpeg",
          alt: "MatchVision — Annotated match video showing tracked player IDs, speed and distance labels, camera movement readout, and live ball control overlay",
          label: "Annotated Match Video Tracking",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Matchvision 6-DvSSpq_Q.jpeg",
        },
        {
          id: "matchvision-img-3",
          src: "/images/projects/matchvision/matchvision-players.jpeg",
          alt: "MatchVision — Players tab showing sortable per-player metrics table with distance, speed, time tracked, possession, and pass columns",
          label: "Per-Player Metrics Table",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Matchvision 5-C9PJwwK0.jpeg",
        },
        {
          id: "matchvision-img-4",
          src: "/images/projects/matchvision/matchvision-tactics.jpeg",
          alt: "MatchVision — Tactics tab comparing Team 1 and Team 2 average width, depth, compactness radius, tactical coverage, and centroid",
          label: "Tactical Shape Comparison",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Matchvision 10-D_dHS00m.jpeg",
        },
        {
          id: "matchvision-img-5",
          src: "/images/projects/matchvision/matchvision-coach-report.jpeg",
          alt: "MatchVision — Coach report tab showing match snapshot, key observations, passing section, and Print / Save Report button",
          label: "Coach Report & Observations",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Matchvision 9-Civ1oYuw.jpeg",
        },
      ],
      demoVideoLabel: "MatchVision Pipeline Walkthrough",
      demoVideoNote: "Demo video awaiting supply",
    },
  },
  {
    id: "aero-atlas",
    order: 2,
    name: "Aero Atlas",
    tier: "featured",
    category: "3D & Simulation",
    shortDescription:
      "Browser-based Martian exploration and EVA survival planning simulator combining 3D terrain, oxygen-aware routing, and mission logging.",
    detailedOverview:
      "Aero Atlas connects planetary exploration, regional crater context, local Marswalk route planning, helmet-view surface simulation, archived MEDA weather panels, NASA DONKI solar advisories, and browser-local EVA journaling.",
    problemAndObjective:
      "Straight-line map distance does not capture climbing effort, oxygen consumption, or return reserves required during an EVA. The simulator visualizes how terrain, time, and explicit resource assumptions shape feasibility.",
    approachAndImplementation:
      "Built as a client-side Three.js + Vite application with A* terrain-aware routing, editable EVA resource parameters, IndexedDB mission history, Python data preparation scripts, and Capacitor Android packaging.",
    technologies: [
      "JavaScript",
      "Three.js",
      "Vite",
      "Capacitor",
      "Python",
      "IndexedDB",
      "HTML/CSS",
    ],
    attribution: "team",
    teamName: "Team 4 Loops",
    teamMembers: ["Arpan Biswas", "Ayan Kumar Mondal", "Aritra Adak", "Aritra Pal"],
    eventOrHackathon: "NASA Space Apps 2026",
    repositoryUrl: "https://github.com/aritrapal888/aeroAtlas_",
    liveDemoUrl: "https://aeroatlas.onrender.com",
    status: "deployed",
    contributionConfirmed: false,
    contributionSummary:
      "Awaiting confirmation — individual module ownership is not separated in the repository.",
    media: {
      images: [
        {
          id: "aero-atlas-img-1",
          src: "/images/projects/aero-atlas/aero-atlas-mars-topography.png",
          alt: "Aero Atlas — Global 3D Mars view with blue topography elevation layer, Jezero Crater selected, landing sites list, and orbital data layers",
          label: "3D Mars Globe & Topography Layer",
          note: "Reference screenshot: arpan.runs-on.dev/assets/AeroAtlas 1 (2)-DPcgcen9.png",
        },
        {
          id: "aero-atlas-img-2",
          src: "/images/projects/aero-atlas/aero-atlas-crater-survey.png",
          alt: "Aero Atlas — Jezero Crater perspective view with visible MRO CTX mosaic, Perseverance traverse path, crater survey specs, and Marswalk Zone entry",
          label: "Jezero Crater Survey & Traverse",
          note: "Reference screenshot: arpan.runs-on.dev/assets/AeroAtlas 1 (11)-L9ivzEFL.png",
        },
        {
          id: "aero-atlas-img-3",
          src: "/images/projects/aero-atlas/aero-atlas-slope-hazard.png",
          alt: "Aero Atlas — 3D isometric Jezero Crater terrain block with color-coded slope walking hazard overlay and Perseverance traverse path",
          label: "Slope Hazard Terrain Layer",
          note: "Reference screenshot: arpan.runs-on.dev/assets/AeroAtlas 1 (12)-Binw0rwX.png",
        },
        {
          id: "aero-atlas-img-4",
          src: "/images/projects/aero-atlas/aero-atlas-marswalk-planner.png",
          alt: "Aero Atlas — 3D isometric Marswalk Zone terrain slab with Grand Tour route planner, waypoints, HiRISE mosaic, and Sun & Terrain controls",
          label: "Marswalk Zone Route Planner",
          note: "Reference screenshot: arpan.runs-on.dev/assets/AeroAtlas 1 (10)-CH7v1LPq.png",
        },
        {
          id: "aero-atlas-img-5",
          src: "/images/projects/aero-atlas/aero-atlas-helmet-view.png",
          alt: "Aero Atlas — First-person EVA helmet view showing traverse path toward Seitah and Octavia E. Butler Landing, suit O2 telemetry, and nav HUD",
          label: "First-Person EVA Helmet View",
          note: "Reference screenshot: arpan.runs-on.dev/assets/AeroAtlas 1 (6)-DvMG1WEx.png",
        },
      ],
      demoVideoLabel: "Aero Atlas Surface Simulation Demo",
      demoVideoNote: "Demo video awaiting supply",
    },
  },
  {
    id: "maitri",
    order: 3,
    name: "maitri",
    tier: "featured",
    category: "Mobile & Spatial Systems",
    shortDescription:
      "Community-powered Android personal-safety application prototype built around moving 1 km responder discovery and privacy-gated location sharing.",
    detailedOverview:
      "maitri pairs a native Kotlin / Jetpack Compose Android client with a FastAPI and PostgreSQL/PostGIS spatial backend to coordinate incident alerts, responder acceptance, trusted circle updates, and Safety PIN closure.",
    problemAndObjective:
      "Static SOS alerts do not track a moving incident, while broadcasting exact coordinates publicly introduces privacy risks. maitri models authorized, radius-based responder matching around updated locations.",
    approachAndImplementation:
      "Native Android interface (Jetpack Compose, Material 3, Google Maps SDK, Firebase Auth & FCM) connected via Retrofit/OkHttp and WebSockets to an async FastAPI backend using PostGIS spatial queries.",
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Google Maps SDK",
      "Firebase Auth & FCM",
      "FastAPI",
      "PostgreSQL",
      "PostGIS",
      "WebSockets",
    ],
    attribution: "team",
    teamName: "Team 4 Loops",
    repositoryUrl: "https://github.com/aritrapal888/maitri",
    status: "beta",
    contributionConfirmed: true,
    contributionSummary:
      "Confirmed (partial): Responder-related fixes. Main SOS functionality was not implemented by Aritra Pal; full module breakdown awaiting confirmation.",
    media: {
      images: [
        {
          id: "maitri-img-1",
          src: "/images/projects/maitri/responder.jpeg",
          alt: "maitri — Responder screen showing volunteer application prompt, map with location radius circle, and nearby request toggles",
          label: "Responder Discovery & Map View",
          note: "Reference screenshot: arpan.runs-on.dev/maitri/responder.jpeg",
        },
        {
          id: "maitri-img-2",
          src: "/images/projects/maitri/alerts-dark.jpeg",
          alt: "maitri — Dark-mode Responder request alerts checklist covering notifications, SOS alerts, lock-screen alert, battery, and background requests",
          label: "Responder Request Alerts (Dark)",
          note: "Reference screenshot: arpan.runs-on.dev/maitri/alerts-dark.jpeg",
        },
        {
          id: "maitri-img-3",
          src: "/images/projects/maitri/verification.jpeg",
          alt: "maitri — Volunteer verification screen listing five required document uploads and consent checkbox",
          label: "Volunteer Verification Flow",
          note: "Reference screenshot: arpan.runs-on.dev/maitri/verification.jpeg",
        },
        {
          id: "maitri-img-4",
          src: "/images/projects/maitri/home-dark.jpeg",
          alt: "maitri — Dark-mode Home screen featuring SOS Get help button, Share my trip, Check in, and trusted circle summary",
          label: "Home & SOS Screen (Dark)",
          note: "Reference screenshot: arpan.runs-on.dev/maitri/home-dark.jpeg",
        },
        {
          id: "maitri-img-5",
          src: "/images/projects/maitri/circle.jpeg",
          alt: "maitri — Your circle screen with saved contacts, SOS alert toggles, Add contact, and import options",
          label: "Trusted Circle & Contacts",
          note: "Reference screenshot: arpan.runs-on.dev/maitri/circle.jpeg",
        },
      ],
      demoVideoLabel: "maitri Beta Walkthrough",
      demoVideoNote: "Demo video awaiting supply",
    },
  },
  {
    id: "data-vortex",
    order: 4,
    name: "Data Vortex A'26",
    tier: "featured",
    category: "Data Science & NLP",
    shortDescription:
      "Collaborative data science and NLP workflow for the Aaruush Data Vortex A'26 challenge ('Rebuilding the Social Engine'), covering data cleaning, SQL engagement analysis, ML/DistilBERT modeling, and YouTube comment signals.",
    detailedOverview:
      "Developed as a collaborative data science and programming workflow—rather than a standalone website or web application—for the Aaruush Data Vortex A'26 challenge ('Rebuilding the Social Engine'). Across multiple rounds, the workflow progresses from corrupted dataset cleaning, validation, and SQLite engagement queries to classical ML and DistilBERT NLP experiments, and finally YouTube comment analysis collected via YouTube Data API v3.",
    problemAndObjective:
      "Clean and validate structured social-media datasets, investigate engagement patterns and user behaviour with SQL, evaluate NLP sentiment and topic classifiers, and analyse sentiment shifts, engagement spikes, and social signals in real-world public comments.",
    approachAndImplementation:
      "Implemented as Python scripts, SQL queries, and Jupyter notebooks: dataset cleaning, validation, and quality checks using Python and Pandas; SQL-based engagement analysis using SQLite; ML experiments comparing TF-IDF with Logistic Regression, SVM, and Naive Bayes alongside DistilBERT-based sentiment classification; and public YouTube comment collection and analysis via YouTube Data API v3.",
    technologies: [
      "Python",
      "Pandas",
      "SQLite",
      "SQL",
      "Scikit-learn",
      "TF-IDF",
      "Logistic Regression",
      "SVM",
      "Naive Bayes",
      "DistilBERT",
      "YouTube Data API v3",
      "Jupyter Notebook",
    ],
    attribution: "team",
    teamName: "Team soumadipd43",
    teamMembers: ["Soumadip Das", "Aritra Pal"],
    eventOrHackathon: "Aaruush Data Vortex A'26",
    repositoryUrl: "https://github.com/aritrapal888/Data-Vortex",
    status: "prototype",
    contributionConfirmed: true,
    contributionSummary:
      "Worked across the project's core data science workflow, including dataset cleaning, validation, SQL-based analysis, data visualisation, and machine learning/NLP experimentation.",
    media: {
      images: [
        {
          id: "data-vortex-img-1",
          src: "/images/projects/data-vortex/platform-engagement.jpeg",
          alt: "Data Vortex A'26 — E3 average engagement by platform table from SQLite analysis",
          label: "SQL Platform Engagement Analysis (E3)",
          note: "Source output from repository: platform_engagement.jpeg",
        },
        {
          id: "data-vortex-img-2",
          src: "/images/projects/data-vortex/sentiment-confusion-matrix.png",
          alt: "Data Vortex A'26 — Sentiment classification confusion matrix for Logistic Regression",
          label: "Sentiment Confusion Matrix (Logistic Regression)",
          note: "Source output from repository: sentiment_confusion_matrix.png",
        },
        {
          id: "data-vortex-img-3",
          src: "/images/projects/data-vortex/topic-confusion-matrix.png",
          alt: "Data Vortex A'26 — Final topic classification model confusion matrix",
          label: "Final Topic Model Confusion Matrix",
          note: "Source output from repository: round2/outputs/final_topic/topic_confusion_matrix.png",
        },
        {
          id: "data-vortex-img-4",
          src: "/images/projects/data-vortex/sentiment-timeline.png",
          alt: "Data Vortex A'26 — Round 3 sentiment over time chart for collected YouTube comments",
          label: "Round 3 — Sentiment Over Time",
          note: "Source output from repository: sentiment_timeline.png",
        },
        {
          id: "data-vortex-img-5",
          src: "/images/projects/data-vortex/engagement-spikes.png",
          alt: "Data Vortex A'26 — Round 3 engagement spikes bar chart for collected YouTube comments",
          label: "Round 3 — Engagement Spikes",
          note: "Source output from repository: engagement_spikes.png",
        },
      ],
    },
  },
  {
    id: "funboard",
    order: 5,
    name: "FUNBOARD",
    tier: "additional",
    category: "Full-Stack & Real-Time",
    shortDescription:
      "Room-based real-time collaborative whiteboard supporting synchronized drawing, live cursors, undo/redo, and PNG export.",
    detailedOverview:
      "FUNBOARD lets participants create or join isolated rooms via Room ID or shareable link, syncing canvas actions across connected clients and persisting board state for late joiners.",
    problemAndObjective:
      "Deliver reliable multi-user canvas synchronization, room isolation, and state persistence beyond transient browser memory.",
    approachAndImplementation:
      "HTML/CSS/JavaScript browser canvas communicating over Socket.IO with a Node.js and Express.js backend backed by SQLite persistence.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "SQLite",
    ],
    attribution: "team",
    teamName: "Team 4 LOOPS",
    eventOrHackathon: "Hack4Haldia '26",
    repositoryUrl: "https://github.com/aritrapal888/hack4haldia",
    status: "prototype",
    contributionConfirmed: false,
    contributionSummary:
      "Awaiting confirmation — individual module ownership is not separated in the repository.",
    media: {
      images: [
        {
          id: "funboard-img-1",
          src: "/images/projects/funboard/funboard-landing.png",
          alt: "FUNBOARD — Landing page with room creation and join-by-ID form, interactive preview canvas, and feature cards",
          label: "Room Creation & Landing Page",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Funboard (1)-DJSkZ7F0.png",
        },
        {
          id: "funboard-img-2",
          src: "/images/projects/funboard/funboard-collab-canvas.png",
          alt: "FUNBOARD — Collaborative whiteboard session showing 2 online users, live collaborator cursor Artist 134, 4LOOPS artwork, drawing toolbar, and Export PNG button",
          label: "Live Collaborative Canvas (2 Online)",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Funboard (2)-CulrlQN9.png",
        },
        {
          id: "funboard-img-3",
          src: "/images/projects/funboard/funboard-canvas-layering.png",
          alt: "FUNBOARD — Whiteboard session displaying 4LOOPS lettering enclosed in magenta arrow rectangle with highlighter fills and full drawing toolbar",
          label: "Shapes, Arrows & Highlighter Layering",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Funboard (3)-B9rk7Y6F.png",
        },
        {
          id: "funboard-img-4",
          src: "/images/projects/funboard/funboard-canvas-sketch.png",
          alt: "FUNBOARD — Dotted grid whiteboard canvas showing initial 4LOOPS sketch with colored highlighter and dark inner strokes",
          label: "Initial Freehand Canvas Sketch",
          note: "Reference screenshot: arpan.runs-on.dev/assets/Funboard (4)-BCfrd68v.png",
        },
      ],
    },
  },
  {
    id: "setu",
    order: 6,
    name: "SETU",
    tier: "additional",
    category: "Full-Stack & Real-Time",
    shortDescription:
      "Bilingual Bihar tourism marketplace connecting travelers with local homestays, guides, artisans, and an AI travel companion.",
    detailedOverview:
      "SETU supports tourist, vendor, and admin workflows—pairing destination/festival discovery, Leaflet maps, and bilingual UI with direct vendor listings, bookings, messaging, and an AI travel chat module.",
    problemAndObjective:
      "Address discovery, trust, and language barriers for regional travel across Bihar while providing direct digital channels for local vendors.",
    approachAndImplementation:
      "Monorepo workspace pairing a React + TypeScript + Vite + Tailwind + Leaflet + GSAP frontend with a Node.js + Express + Prisma + SQLite API.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Leaflet",
      "GSAP",
      "Node.js",
      "Express",
      "Prisma",
      "SQLite",
    ],
    attribution: "team",
    teamName: "Team 4 Loops",
    teamMembers: ["Arpan Biswas", "Ayan Kumar Mondal", "Aritra Pal", "Aritra Adak"],
    eventOrHackathon: "Tejas India Hackathon",
    repositoryUrl: "https://github.com/aritrapal888/SETU---TEJAS-INDIA-HACKATHON",
    status: "prototype",
    contributionConfirmed: false,
    contributionSummary:
      "Awaiting confirmation — individual module ownership is not separated in the repository.",
    media: {
      images: [
        {
          id: "setu-img-1",
          src: "/images/projects/setu/setu-landing.jpeg",
          alt: "SETU — Landing hero page over temple backdrop with Explore Heritage Circuits and Cultural Calendar 2026 buttons",
          label: "SETU Landing & Heritage Discovery",
          note: "Reference screenshot: arpan.runs-on.dev/SETU2.jpeg",
        },
        {
          id: "setu-img-2",
          src: "/images/projects/setu/setu-marketplace.jpeg",
          alt: "SETU — Book Bihar Tourism Offerings page with category filters and grid of bookable experience cards",
          label: "Tourism Offerings Marketplace",
          note: "Reference screenshot: arpan.runs-on.dev/SETU5.jpeg",
        },
        {
          id: "setu-img-3",
          src: "/images/projects/setu/setu-map-explorer.jpeg",
          alt: "SETU — Bihar City Hub Explorer showing interactive Leaflet and OpenStreetMap map alongside city rating panel",
          label: "Interactive City Hub Explorer Map",
          note: "Reference screenshot: arpan.runs-on.dev/SETU6.jpeg",
        },
        {
          id: "setu-img-4",
          src: "/images/projects/setu/setu-cultural-calendar.jpeg",
          alt: "SETU — Festivals & Events 2026 calendar view with Monthly/Full Year toggle, category filters, and event cards",
          label: "Festivals & Events 2026 Calendar",
          note: "Reference screenshot: arpan.runs-on.dev/SETU11.jpeg",
        },
        {
          id: "setu-img-5",
          src: "/images/projects/setu/setu-vendor-dashboard.jpeg",
          alt: "SETU — Vendor portal dashboard showing sales metrics, active tourism offerings, and booking orders table",
          label: "Vendor Portal Dashboard",
          note: "Reference screenshot: arpan.runs-on.dev/SETU9.jpeg",
        },
      ],
    },
  },
  {
    id: "karigar",
    order: 7,
    name: "KARIGAR",
    tier: "additional",
    category: "Full-Stack & Real-Time",
    shortDescription:
      "AI-powered marketplace empowering Indian artisans through craft verification, computer vision tooling, and seller product workflows.",
    detailedOverview:
      "KARIGAR combines a localized React storefront and seller verification portal with a Node.js/Prisma persistence layer and a FastAPI computer-vision/NLP service.",
    problemAndObjective:
      "Connect traditional handicraft artisans directly with buyers while supporting structured product publishing and verification checks.",
    approachAndImplementation:
      "Frontend built with React, Vite, Tailwind CSS, GSAP, and i18next, backed by Node.js + Prisma and a Python FastAPI AI service (PyTorch, Transformers, OpenCV, Ultralytics, MediaPipe).",
    technologies: [
      "React",
      "Vite",
      "Tailwind CSS",
      "GSAP",
      "i18next",
      "Node.js",
      "Prisma",
      "FastAPI",
      "PyTorch",
      "OpenCV",
    ],
    attribution: "team",
    teamName: "Team 4 LOOPS",
    repositoryUrl: "https://github.com/aritrapal888/KARIGAR",
    status: "prototype",
    contributionConfirmed: true,
    contributionSummary:
      "Confirmed (partial): Backend and API-related work; exact endpoints and full implementation scope awaiting confirmation.",
    media: {
      images: [
        {
          id: "karigar-img-1",
          src: "/images/projects/karigar/karigar-storefront-en.jpg",
          alt: "KARIGAR — Storefront hero page with pottery-wheel background, Explore Craft Clusters CTA, and listing counts",
          label: "Artisan Marketplace Storefront",
          note: "Reference screenshot: arpan.runs-on.dev/assets/karigar 2-BbLuZf99.jpg",
        },
        {
          id: "karigar-img-2",
          src: "/images/projects/karigar/karigar-artisan-dashboard.jpg",
          alt: "KARIGAR — Artisan Portal Dashboard showing product, order, and earnings metrics, Recent Orders table, and Trust Score Breakdown",
          label: "Artisan Portal Dashboard",
          note: "Reference screenshot: arpan.runs-on.dev/assets/karigar 5-D6SZKdsb.jpg",
        },
        {
          id: "karigar-img-3",
          src: "/images/projects/karigar/karigar-product-detail.jpg",
          alt: "KARIGAR — Product detail page for Jaipuri Lac Bangles showing trust evidence score, pricing breakdown, and escrow notice",
          label: "Product Detail & Trust Evidence Score",
          note: "Reference screenshot: arpan.runs-on.dev/assets/karigar 6-BXHn4bt_.jpg",
        },
        {
          id: "karigar-img-4",
          src: "/images/projects/karigar/karigar-media-authenticity.jpg",
          alt: "KARIGAR — Dark-themed Media Authenticity Check screen displaying product photos and videos with detector AI-generation scores",
          label: "Media Authenticity Check",
          note: "Reference screenshot: arpan.runs-on.dev/assets/karigar 7-CKw1_Gdm.jpg",
        },
        {
          id: "karigar-img-5",
          src: "/images/projects/karigar/karigar-ai-evidence.jpg",
          alt: "KARIGAR — Dark-themed AI Evidence Analysis screen displaying overall score and six evidence category sub-scores",
          label: "AI Evidence Analysis",
          note: "Reference screenshot: arpan.runs-on.dev/assets/karigar 8-2GIvj7cr.jpg",
        },
      ],
    },
  },
  {
    id: "genetic-algorithm",
    order: 8,
    name: "Genetic Algorithm String Evolution",
    tier: "additional",
    category: "Algorithms & CS",
    shortDescription:
      "Individual terminal-based Python learning project demonstrating genetic algorithms through character-level string evolution toward a target phrase.",
    detailedOverview:
      "A standalone terminal-based Python program (not a web application or AI chatbot) exploring how genetic algorithms evolve an initial random population of strings toward the target phrase 'genetic algorithms are fascinating' across repeated generations using only the Python standard library.",
    problemAndObjective:
      "Demonstrate core evolutionary search mechanics—random population generation, character-level fitness evaluation, parent selection, crossover, and random mutation—until the exact target phrase is reached.",
    approachAndImplementation:
      "Implemented in genetic_algorithm.py using Python's built-in random and string modules (population size 200, mutation rate 0.01). Each generation scores individuals by matching character positions, constructs a fitness-proportionate mating pool for parent selection, performs random single-point crossover, applies character-level mutation, prints the generation's best candidate and fitness score, and stops when the target phrase is reached.",
    technologies: ["Python", "random", "string"],
    attribution: "individual",
    repositoryUrl:
      "https://github.com/aritrapal888/genetic-algorithm-string-evolution",
    status: "learning",
    contributionConfirmed: true,
    contributionSummary:
      "Confirmed: Individual Python algorithmic learning project written by Aritra Pal.",
    media: {
      images: createPlaceholderSlots(
        "genetic-algorithm",
        "Genetic Algorithm String Evolution",
        [
          "Initial Random Population Output",
          "Generation Fitness Evaluation Loop",
          "Parent Selection & Crossover Code",
          "Mutation & Evolution Terminal Log",
          "Target Phrase Reached Output",
        ]
      ),
    },
  },
];
