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
      images: createPlaceholderSlots("matchvision", "MatchVision", [
        "Analytics Dashboard Overview",
        "Player & Ball Tracking Frame",
        "Pitch Heatmap & Tactical Shape",
        "Pass Network & Possession View",
        "Coach Report & Highlights Export",
      ]),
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
      images: createPlaceholderSlots("aero-atlas", "Aero Atlas", [
        "3D Mars Globe & Jezero Entry",
        "Terrain Elevation & Slope Layers",
        "Oxygen-Aware A* EVA Planner",
        "First-Person Helmet View",
        "MEDA Weather & EVA Journal",
      ]),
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
      images: createPlaceholderSlots("maitri", "maitri", [
        "Responder Discovery Flow",
        "Moving Geofence Map View",
        "Active Incident Coordination",
        "Trusted Circle & Privacy Controls",
        "Dark / Light Compose Interface",
      ]),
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
      "Multi-round social data science and NLP project moving from SQL engagement audits to DistilBERT sentiment and YouTube social-signal analysis.",
    detailedOverview:
      "Built for the Aaruush Data Vortex A'26 challenge ('Rebuilding the Social Engine'), progressing across structured SQL engagement queries, classical ML and transformer NLP classification, and public YouTube comment signal analysis.",
    problemAndObjective:
      "Analyze structured social-media metrics alongside unstructured public discussion to surface sentiment shifts, engagement spikes, topics, and entity mentions.",
    approachAndImplementation:
      "Combined Python, Pandas, and SQLite for Round 1 engagement analysis, evaluated TF-IDF + Logistic Regression / SVM / Naive Bayes alongside DistilBERT for Round 2 classification, and collected public comments via YouTube Data API v3 in Round 3.",
    technologies: [
      "Python",
      "Pandas",
      "SQLite",
      "SQL",
      "Scikit-learn",
      "DistilBERT",
      "TF-IDF",
      "YouTube Data API v3",
      "Jupyter Notebook",
    ],
    attribution: "team",
    teamName: "Team soumadipd43",
    teamMembers: ["Soumadip Das", "Aritra Pal"],
    eventOrHackathon: "Aaruush Data Vortex A'26",
    repositoryUrl: "https://github.com/aritrapal888/Data-Vortex",
    status: "prototype",
    contributionConfirmed: false,
    contributionSummary:
      "Awaiting confirmation — individual tasks between team members are not separated in the repository.",
    media: {
      images: createPlaceholderSlots("data-vortex", "Data Vortex A'26", [
        "Platform Engagement Analysis",
        "DistilBERT Confusion Matrix",
        "Sentiment Timeline Over Time",
        "Engagement Spike Detection",
        "Topic & Entity Breakdown",
      ]),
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
      images: createPlaceholderSlots("funboard", "FUNBOARD", [
        "Shared Collaborative Canvas",
        "Room Creation & Invite Flow",
        "Multi-User Live Cursors",
        "Toolbar & Undo/Redo Controls",
        "Board PNG Export View",
      ]),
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
      images: createPlaceholderSlots("setu", "SETU", [
        "Marketplace Landing & Discovery",
        "Interactive Destination Map",
        "Bilingual Festival Calendar",
        "AI Travel Companion Chat",
        "Vendor Portal & Listings",
      ]),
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
      images: createPlaceholderSlots("karigar", "KARIGAR", [
        "Artisan Marketplace Storefront",
        "Seller Verification Center",
        "Product Publishing Workflow",
        "Craft Evidence & Inspection",
        "Multilingual Buyer Experience",
      ]),
    },
  },
  {
    id: "genetic-algorithm",
    order: 8,
    name: "Genetic Algorithm String Evolution",
    tier: "additional",
    category: "Algorithms & CS",
    shortDescription:
      "Python implementation of evolutionary search evolving random character populations toward a target phrase.",
    detailedOverview:
      "Demonstrates core evolutionary optimization mechanics—random population initialization, character-level fitness scoring, parent selection, crossover, and random mutation—converging toward 'genetic algorithms are fascinating'.",
    problemAndObjective:
      "Explore how biological selection operators navigate a search space iteratively without hard-coded rules.",
    approachAndImplementation:
      "Standalone Python script executing generational fitness evaluation and crossover/mutation loops on lowercase alphabetical and space characters.",
    technologies: ["Python"],
    attribution: "individual",
    repositoryUrl:
      "https://github.com/aritrapal888/genetic-algorithm-string-evolution",
    status: "learning",
    contributionConfirmed: true,
    contributionSummary:
      "Confirmed: Individual repository written by Aritra Pal.",
    media: {
      images: createPlaceholderSlots(
        "genetic-algorithm",
        "Genetic Algorithm String Evolution",
        [
          "Initial Random Population Output",
          "Generation Progression Log",
          "Fitness Score Convergence",
          "Crossover & Mutation Script",
          "Target String Match Output",
        ]
      ),
    },
  },
];
