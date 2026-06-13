import { coverPage } from "./cover";
import { motionPage00 } from "./motion-page00";
import { weatherPage00 } from "./weather-page00";
import { survivalPage00 } from "./survival-page00";
import type { PageData, SectionId } from "./types";

export type { PageData, PageLayout, SectionId } from "./types";
export { PAGE_WIDTH, PAGE_HEIGHT, PAGE_ASPECT_RATIO } from "./constants";

const pages: PageData[] = [coverPage, motionPage00, weatherPage00, survivalPage00];

const firstPageBySection: Partial<Record<SectionId, string>> = {
  motion: "motion-page00",
  weather: "weather-page00",
  survival: "survival-page00",
};

export function getPage(id: string): PageData | undefined {
  return pages.find((page) => page.id === id);
}

export function getPageIds(): string[] {
  return pages.map((page) => page.id);
}

export function getFirstPageForSection(section: SectionId): PageData | undefined {
  const id = firstPageBySection[section];
  return id ? getPage(id) : undefined;
}

export { coverPage, motionPage00, weatherPage00, survivalPage00 };
