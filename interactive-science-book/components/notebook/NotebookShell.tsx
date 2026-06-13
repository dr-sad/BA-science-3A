"use client";

import type { ReactNode } from "react";
import type { SectionId } from "@/data/pages";
import { PAGE_ASPECT_RATIO } from "@/data/pages";
import { useIsMobile } from "@/hooks/useIsMobile";
import { BackgroundSettings } from "./BackgroundSettings";
import { SectionTabs } from "./SectionTabs";
import { useNotebookBackground } from "./NotebookBackgroundProvider";

interface NotebookShellProps {
  children: ReactNode;
  activeSection?: SectionId;
}

const DESKTOP_PAGE_WIDTH = "min(100%, 480px, calc(92vh * 612 / 792))";

export function NotebookShell({ children, activeSection }: NotebookShellProps) {
  const { backgroundColor } = useNotebookBackground();
  const isMobile = useIsMobile();
  const tabsOnLeft = Boolean(activeSection) && !isMobile;

  if (isMobile) {
    return (
      <div
        className="relative flex min-h-screen w-full flex-col pb-20"
        style={{ backgroundColor }}
      >
        <div className="relative mx-auto w-full max-w-lg px-3 pt-3">
          <div className="relative z-20 overflow-hidden rounded-sm border border-gray-200 bg-white shadow-lg">
            <div className="relative">{children}</div>
          </div>
          <BackgroundSettings variant="mobile" />
        </div>
        <SectionTabs activeSection={activeSection} variant="mobile" />
      </div>
    );
  }

  return (
    <div
      className={[
        "relative flex min-h-screen w-full items-center justify-center p-4 pr-14",
        tabsOnLeft ? "pl-14" : "",
      ].join(" ")}
      style={{ backgroundColor }}
    >
      <div className="relative mx-auto" style={{ width: DESKTOP_PAGE_WIDTH }}>
        <div
          className="relative z-20 overflow-hidden rounded-sm border border-gray-200 bg-white shadow-lg"
          style={{
            aspectRatio: PAGE_ASPECT_RATIO,
            maxHeight: "92vh",
            width: DESKTOP_PAGE_WIDTH,
          }}
        >
          <div className="absolute inset-0">{children}</div>
        </div>
        <SectionTabs activeSection={activeSection} variant="desktop" />
        <BackgroundSettings variant="desktop" />
      </div>
    </div>
  );
}
