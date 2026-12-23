import type {
  AcademicCredential,
  EducationPrimaryRecord,
  ExperienceItem,
} from "../types/portfolio";

export const EDUCATION_PRIMARY: EducationPrimaryRecord = {
  id: "hit-btech",
  institution: "Haldia Institute of Technology",
  degree: "B.Tech",
  branch: "Computer Science and Engineering (AI & ML)",
  duration: "September 2025 – September 2029",
  status: "Ongoing",
};

export const ACADEMIC_CREDENTIALS: AcademicCredential[] = [
  {
    id: "class-xii",
    label: "Class XII",
    value: "95%",
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "hit-btech",
    period: "September 2025 – September 2029",
    title: "B.Tech — Computer Science and Engineering (AI & ML)",
    organizationOrEvent: "Haldia Institute of Technology",
    kind: "education",
    summary:
      "Pursuing undergraduate engineering studies in Computer Science and Engineering with an AI & ML specialisation.",
    outcomeNote: "Ongoing undergraduate program.",
  },
  {
    id: "nasa-space-apps-2026",
    period: "2026",
    title: "NASA Space Apps 2026",
    organizationOrEvent: "NASA International Space Apps Challenge",
    projectBuilt: "Aero Atlas",
    teamName: "Team 4 Loops",
    kind: "hackathon-participation",
    summary:
      "Participated under the Interplanetary Survival Guide: Martian Map challenge, collaborating on a Three.js Martian exploration and EVA planning prototype.",
    outcomeNote: "Challenge participation.",
  },
  {
    id: "hack4haldia-26",
    period: "2026",
    title: "Hack4Haldia '26",
    organizationOrEvent: "Hack4Haldia '26",
    projectBuilt: "FUNBOARD",
    teamName: "Team 4 LOOPS",
    kind: "hackathon-participation",
    summary:
      "Collaborated on FUNBOARD, a room-based real-time collaborative whiteboard built with Socket.IO, Node.js, Express, and SQLite.",
    outcomeNote: "Hackathon participation.",
  },
  {
    id: "tejas-india",
    period: "2026",
    title: "Tejas India Hackathon",
    organizationOrEvent: "Tejas India Hackathon",
    projectBuilt: "SETU",
    teamName: "Team 4 Loops",
    kind: "hackathon-participation",
    summary:
      "Collaborated on SETU, a bilingual Bihar tourism marketplace and AI travel companion prototype.",
    outcomeNote: "Hackathon participation.",
  },
  {
    id: "codevoyage-sp05",
    period: "2026",
    title: "Codevoyage SP-05",
    organizationOrEvent: "Codevoyage Challenge (SP-05)",
    projectBuilt: "MatchVision",
    teamName: "Team 4 LOOPS",
    kind: "hackathon-participation",
    summary:
      "Collaborated on MatchVision, a computer-vision football match analytics platform using YOLO, ByteTrack, FastAPI, and React.",
    outcomeNote: "Challenge participation.",
  },
  {
    id: "data-vortex-26",
    period: "2026",
    title: "Aaruush Data Vortex A'26",
    organizationOrEvent: "Aaruush Data Vortex A'26",
    projectBuilt: "Rebuilding the Social Engine",
    teamName: "Team soumadipd43",
    kind: "hackathon-participation",
    summary:
      "Participated in a multi-round data science and NLP challenge covering SQL engagement audits, DistilBERT sentiment classification, and YouTube comment signal analysis.",
    outcomeNote: "Challenge participation.",
  },
];
