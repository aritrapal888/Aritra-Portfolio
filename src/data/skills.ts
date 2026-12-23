import type { SkillGroup } from "../types/portfolio";

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-ml-cv",
    title: "AI / Machine Learning / Computer Vision",
    context:
      "Applied across video-based sports analytics, multi-round NLP pipelines, artisan verification services, and evolutionary search.",
    items: [
      "PyTorch",
      "Ultralytics (YOLO)",
      "ByteTrack / Supervision",
      "OpenCV",
      "MediaPipe",
      "Scikit-learn",
      "Transformers / DistilBERT",
      "TF-IDF & Classical NLP",
      "Genetic Algorithms",
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    context:
      "Used across AI/ML scripting, full-stack web applications, Android interfaces, relational queries, and core data structures.",
    items: ["Python", "TypeScript", "JavaScript", "C", "Kotlin", "SQL"],
  },
  {
    id: "web-backend",
    title: "Web Development & Backend",
    context:
      "Component-driven frontends, real-time room synchronization, and async/REST API services.",
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Uvicorn",
      "Socket.IO",
      "WebSockets",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    context:
      "Native Android safety tooling and cross-platform Capacitor web packaging.",
    items: [
      "Android (Kotlin)",
      "Jetpack Compose",
      "Material 3",
      "Capacitor",
      "Firebase Auth & FCM",
      "Google Maps SDK for Android",
    ],
  },
  {
    id: "databases-tools",
    title: "Databases & Tools",
    context:
      "Spatial queries, relational schema management, local browser storage, and data analysis workflows.",
    items: [
      "PostgreSQL",
      "PostGIS",
      "SQLite",
      "Prisma ORM",
      "SQLAlchemy",
      "Pandas",
      "Jupyter Notebook",
      "Leaflet",
      "IndexedDB",
      "Git & GitHub",
    ],
  },
  {
    id: "3d-creative",
    title: "3D & Creative Technology",
    context:
      "Interactive browser scenes, motion choreography, and creative video editing.",
    items: [
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Framer Motion",
      "Creative Video Editing",
    ],
    pendingNote: "Specific NLE / post-production software list awaiting confirmation.",
  },
];
