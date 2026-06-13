"use client";

import type { ReactNode } from "react";
import type { SectionId } from "@/data/pages";
import { PAGE_ASPECT_RATIO } from "@/data/pages";
import { BackgroundSettings } from "./BackgroundSettings";
import { SectionTabs } from "./SectionTabs";
import { useNotebookBackground } from "./NotebookBackgroundProvider";

interface NotebookShellProps {
  children: ReactNode;
  activeSection?: SectionId;
}

export function NotebookShell({ children, activeSection }: NotebookShellProps) {
  const { backgroundColor } = useNotebookBackground();
  const tabsOnLeft = Boolean(activeSection);

  return (
    <div
      className={[
        "relative flex min-h-screen w-full items-center justify-center p-4 pr-14",
        tabsOnLeft ? "pl-14" : "",
      ].join(" ")}
      style={{ backgroundColor }}
    >
      <div className="relative mx-auto" style={{ width: "min(100%, 480px, calc(92vh * 612 / 792))" }}>
        <div
          className="relative z-20 overflow-hidden rounded-sm border border-gray-200 bg-white shadow-lg"
          style={{
            aspectRatio: PAGE_ASPECT_RATIO,
            maxHeight: "92vh",
            width: "min(100%, 480px, calc(92vh * 612 / 792))",
          }}
        >
          <div className="absolute inset-0">{children}</div>
        </div>
        <SectionTabs activeSection={activeSection} />
        <BackgroundSettings />
      </div>
    </div>
  );
}
