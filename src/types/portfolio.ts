export type ProjectTier = "featured" | "additional";

export type ProjectAttribution = "team" | "individual";

export type ProjectStatus =
  | "prototype"
  | "beta"
  | "deployed"
  | "learning";

export type ProjectCategory =
  | "AI & Computer Vision"
  | "3D & Simulation"
  | "Mobile & Spatial Systems"
  | "Data Science & NLP"
  | "Full-Stack & Real-Time"
  | "Algorithms & CS";

export interface ProjectImageSlot {
  id: string;
  /** Optional relative path or URL once the real project image is supplied */
  src?: string;
  alt: string;
  label: string;
  note?: string;
}

export interface ProjectMediaSlots {
  /** Supports 1 to 5 image slots per project */
  images: ProjectImageSlot[];
  demoVideoLabel?: string;
  demoVideoNote?: string;
}

export interface Project {
  id: string;
  order: number;
  name: string;
  tier: ProjectTier;
  category: ProjectCategory;
  shortDescription: string;
  detailedOverview: string;
  problemAndObjective: string;
  approachAndImplementation: string;
  technologies: string[];
  attribution: ProjectAttribution;
  teamName?: string;
  teamMembers?: string[];
  eventOrHackathon?: string;
  repositoryUrl?: string;
  liveDemoUrl?: string;
  status: ProjectStatus;
  contributionConfirmed: boolean;
  contributionSummary: string;
  media: ProjectMediaSlots;
}

export type SkillDomainId =
  | "ai-ml-cv"
  | "languages"
  | "web-backend"
  | "mobile"
  | "databases-tools"
  | "3d-creative";

export interface SkillGroup {
  id: SkillDomainId;
  title: string;
  context: string;
  items: string[];
  pendingNote?: string;
}

export type AiExplorationDimension = "models" | "agents" | "workflows";

export interface AiDimensionDefinition {
  id: AiExplorationDimension;
  label: string;
  roleDescription: string;
}

export interface AiExplorationArea {
  id: string;
  title: string;
  dimension: AiExplorationDimension;
  focusTag: string;
  question: string;
  summary: string;
  ecosystems: string[];
  relatedContext: string[];
}

export interface AiExplorationConfig {
  framingNote: string;
  dimensions: AiDimensionDefinition[];
  areas: AiExplorationArea[];
}

export interface CreativeExternalCollection {
  id: "google-drive" | "instagram-editing";
  label: string;
  url: string;
  icon: "drive" | "instagram";
  accountScopeNote: string;
}

export interface CreativeWorkItem {
  id: string;
  title: string;
  sourceFileName: string;
  fileSize?: string;
  /** Optional editable description — leave undefined until supplied by author. */
  description?: string;
  /** Optional editable category — leave undefined until supplied by author. */
  editingCategory?: string;
  /** Optional editable editing style — leave undefined until supplied by author. */
  editingStyle?: string;
  /** Future real media integration fields (leave undefined until media is supplied). */
  videoSrc?: string;
  posterSrc?: string;
  thumbnailLabel: string;
  previewLabel: string;
  externalUrl: string;
  metadataConfirmed: boolean;
}

export interface CreativeWorksConfig {
  dedicatedRoute: string;
  homepagePreviewTitle: string;
  homepagePreviewDescription: string;
  exploreCtaLabel: string;
  galleryNote: string;
  externalCollections: CreativeExternalCollection[];
  items: CreativeWorkItem[];
}

export interface EducationPrimaryRecord {
  id: string;
  institution: string;
  degree: string;
  branch: string;
  duration: string;
  status: string;
}

export interface AcademicCredential {
  id: string;
  label: string;
  value: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organizationOrEvent: string;
  projectBuilt?: string;
  teamName?: string;
  kind: "education" | "hackathon-participation";
  summary: string;
  outcomeNote: string;
}
