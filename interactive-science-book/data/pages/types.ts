import type { ContentBlock } from "@/data/spreads/types";

export type SectionId = "motion" | "weather" | "survival";

export type PageLayout = "split-intro";

export interface PageData {
  id: string;
  /** Section this page belongs to; omitted for cover. */
  section?: SectionId;
  /** Mobile reflow strategy; desktop always uses absolute overlay layout. */
  layout?: PageLayout;
  /** Image-only page (e.g. cover). */
  imageAssetId?: string;
  /** Structured content blocks for interactive pages. */
  blocks?: ContentBlock[];
}
