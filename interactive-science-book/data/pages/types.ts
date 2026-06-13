import type { ContentBlock } from "@/data/spreads/types";

export type SectionId = "motion" | "weather" | "survival";

export interface PageData {
  id: string;
  /** Section this page belongs to; omitted for cover. */
  section?: SectionId;
  /** Image-only page (e.g. cover). */
  imageAssetId?: string;
  /** Structured content blocks for interactive pages. */
  blocks?: ContentBlock[];
}
