export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const SITE_META = {
  name: "Aritra Pal",
  tagline: "Developer · AI & ML Explorer · Creative Editor",
  degree: "B.Tech CSE (Artificial Intelligence and Machine Learning)",
  college: "Haldia Institute of Technology",
  duration: "September 2025 – September 2029",
  github: "https://github.com/aritrapal888",
  linkedin: "https://www.linkedin.com/in/aritra-pal-a30b9b369/",
  contactEmail: "aritrapal.bnk@gmail.com",
  resume: {
    src: "/Aritra-Pal-Resume.pdf" as string | undefined,
    fileName: "Aritra-Pal-Resume.pdf",
  },
  portrait: {
    /** Optional path/URL once portrait photograph is supplied */
    src: undefined as string | undefined,
    alt: "Portrait of Aritra Pal",
    label: "Aritra Pal",
    note: "B.Tech CSE (AI & ML)",
  },
  aboutPhoto: {
    /** Optional path/URL once secondary personal photograph is supplied */
    src: undefined as string | undefined,
    alt: "Aritra Pal — Personal photograph",
    label: "Aritra Pal",
    note: "Haldia Institute of Technology",
  },
} as const;

export const PROFILE_CARD_DATA = {
  name: "Aritra Pal",
  education: "B.Tech Computer Science & Engineering (AI & ML)",
  institution: "Haldia Institute of Technology",
  interests: [
    "Artificial Intelligence & emerging technologies",
    "Software development & problem-solving",
    "Creative video editing & visual storytelling",
    "Vintage cars & automotive design",
  ],
  aiCompanionsLabel: "AI Tools & Development Companions",
  aiCompanionsNote: "Used during exploration and development workflows.",
  aiCompanions: [
    "ChatGPT",
    "Claude",
    "Google Antigravity",
    "Codex",
  ] as readonly string[],
  otherAiCompanions: [
    "Google Gemini",
    "Google Flow",
    "FreeLLMAPI",
    "NVIDIA Nemotron",
  ] as readonly string[],
} as const;

/** Only active, implemented sections appear in primary navigation. */
export const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "ai-exploration", label: "AI Lab", href: "#ai-exploration" },
  { id: "creative", label: "Creative", href: "#creative" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];
