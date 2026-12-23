import type { CreativeWorksConfig } from "../types/portfolio";

const DRIVE_COLLECTION_URL =
  "https://drive.google.com/drive/folders/1S7R2HDp79KNSzMdTnrIZ2F6NgxehP5HH";
const EDITING_INSTAGRAM_URL =
  "https://www.instagram.com/_mythicalunicorn_?knvt=MWRzajFmN2N0NTdjMQ==";

export const CREATIVE_WORKS: CreativeWorksConfig = {
  dedicatedRoute: "/creative",
  homepagePreviewTitle: "Visual rhythm, cuts, and editing experiments.",
  homepagePreviewDescription:
    "Separate from my software development work, I explore creative video editing and visual storytelling—studying pacing, framing, and narrative flow.",
  exploreCtaLabel: "Explore Editing Work",
  galleryNote:
    "Titles below correspond to verified files from my editing archive. Video previews are reserved here until supplied, while the full collection lives on Google Drive and the dedicated editing Instagram account.",
  externalCollections: [
    {
      id: "google-drive",
      label: "View Editing Collection",
      url: DRIVE_COLLECTION_URL,
      icon: "drive",
      accountScopeNote: "Public Google Drive editing folder",
    },
    {
      id: "instagram-editing",
      label: "More Editing Work on Instagram",
      url: EDITING_INSTAGRAM_URL,
      icon: "instagram",
      accountScopeNote:
        "Dedicated creative/video-editing account (@_mythicalunicorn_) — not a personal social profile.",
    },
  ],
  items: [
    {
      id: "ai-journey",
      title: "AI Journey",
      sourceFileName: "Ai journey.mp4",
      fileSize: "6.3 MB",
      // description: "",
      // editingCategory: "",
      // editingStyle: "",
      // videoSrc: "",
      // posterSrc: "",
      thumbnailLabel: "AI Journey — Thumbnail Slot",
      previewLabel: "AI Journey — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "biocomputing-knowledge",
      title: "Biocomputing Knowledge",
      sourceFileName: "Biocomputing knowledge.mp4",
      fileSize: "16.9 MB",
      thumbnailLabel: "Biocomputing Knowledge — Thumbnail Slot",
      previewLabel: "Biocomputing Knowledge — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "computer-chips-race",
      title: "Computer Chips Race",
      sourceFileName: "Computer chips race.mp4",
      fileSize: "23.7 MB",
      thumbnailLabel: "Computer Chips Race — Thumbnail Slot",
      previewLabel: "Computer Chips Race — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "durga-pujo-edit",
      title: "Durga Pujo Edit",
      sourceFileName: "Durga pujo edit.mp4",
      fileSize: "17.2 MB",
      thumbnailLabel: "Durga Pujo Edit — Thumbnail Slot",
      previewLabel: "Durga Pujo Edit — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "event-promotion",
      title: "Event Promotion",
      sourceFileName: "Event promotion.mp4",
      fileSize: "16.8 MB",
      thumbnailLabel: "Event Promotion — Thumbnail Slot",
      previewLabel: "Event Promotion — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "f1-knowledge",
      title: "F1 Knowledge",
      sourceFileName: "F1 knowledge.mp4",
      fileSize: "17.9 MB",
      thumbnailLabel: "F1 Knowledge — Thumbnail Slot",
      previewLabel: "F1 Knowledge — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "fastest-elevator-knowledge",
      title: "Fastest Elevator Knowledge",
      sourceFileName: "Fastest elevator knowledge.mp4",
      fileSize: "18.6 MB",
      thumbnailLabel: "Fastest Elevator Knowledge — Thumbnail Slot",
      previewLabel: "Fastest Elevator Knowledge — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
    {
      id: "imax-camera-knowledge",
      title: "IMAX Camera Knowledge",
      sourceFileName: "Imax camera knowledge.mp4",
      fileSize: "13.4 MB",
      thumbnailLabel: "IMAX Camera Knowledge — Thumbnail Slot",
      previewLabel: "IMAX Camera Knowledge — Video Preview Slot",
      externalUrl: DRIVE_COLLECTION_URL,
      metadataConfirmed: false,
    },
  ],
};
