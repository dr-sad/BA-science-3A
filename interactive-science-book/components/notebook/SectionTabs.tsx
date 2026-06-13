"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import type { SectionId } from "@/data/pages";
import { getFirstPageForSection } from "@/data/pages";

const SECTIONS: {
  id: SectionId;
  label: string;
  color: string;
  enabled: boolean;
}[] = [
  { id: "motion", label: "Motion", color: "#4a8ecc", enabled: true },
  { id: "weather", label: "Weather", color: "#9474b4", enabled: true },
  { id: "survival", label: "Survival", color: "#36ae71", enabled: true },
];

/** Fixed slot order — each tab always occupies the same row. */
const SECTION_ORDER: SectionId[] = ["motion", "weather", "survival"];

/** Tab stack anchor on the virtual page frame. */
const TAB_STACK_TOP = "10%";
/** Height of the tab column; three rows divide this equally (~16% of page each). */
const TAB_STACK_HEIGHT = "48%";

/** Nudge tabs toward the page so they sit flush / slightly under the page edge. */
const TAB_EDGE_OVERLAP_PX = 4;

/** Per-row vertical alignment within each grid row (mimics original justify-between). */
const ROW_ALIGN = ["items-start", "items-center", "items-end"] as const;

interface SectionTabsProps {
  activeSection?: SectionId;
  variant?: "desktop" | "mobile";
}

type TabSide = "left" | "right";

function SectionTab({
  section,
  side,
  isActive,
  horizontal = false,
}: {
  section: (typeof SECTIONS)[number];
  side: TabSide;
  isActive: boolean;
  horizontal?: boolean;
}) {
  const firstPage = getFirstPageForSection(section.id);
  const href = firstPage ? `/page/${firstPage.id}` : undefined;

  const tabClasses = horizontal
    ? [
        "flex flex-1 items-center justify-center px-3 py-3 text-sm font-semibold tracking-wide text-white transition",
        section.enabled ? "cursor-pointer hover:brightness-110" : "cursor-not-allowed opacity-60",
        isActive ? "ring-2 ring-inset ring-white/80" : "",
      ].join(" ")
    : [
        "flex min-h-11 min-w-[2.75rem] shrink-0 items-center justify-center px-2 py-3 text-xs font-semibold tracking-wide text-white shadow-md transition",
        side === "left" ? "rounded-l-md" : "rounded-r-md",
        section.enabled ? "cursor-pointer hover:brightness-110" : "cursor-not-allowed opacity-60",
        isActive ? "ring-2 ring-white/80 ring-offset-1" : "",
      ].join(" ");

  const labelStyle: CSSProperties = horizontal
    ? {}
    : {
        writingMode: "vertical-rl",
        ...(side === "left" ? { transform: "rotate(180deg)" } : {}),
      };

  const tabStyle = { backgroundColor: section.color };

  if (section.enabled && href) {
    return (
      <Link
        href={href}
        className={tabClasses}
        style={tabStyle}
        aria-current={isActive ? "page" : undefined}
      >
        <span style={labelStyle}>{section.label}</span>
      </Link>
    );
  }

  return (
    <span className={tabClasses} style={tabStyle} aria-disabled="true">
      <span style={labelStyle}>{section.label}</span>
    </span>
  );
}

function TabColumn({
  side,
  activeSection,
  slotIds,
}: {
  side: TabSide;
  activeSection?: SectionId;
  slotIds: (SectionId | null)[];
}) {
  const hasTabs = slotIds.some(Boolean);
  if (!hasTabs) return null;

  return (
    <div
      className={[
        "absolute z-10 grid grid-rows-3",
        side === "left" ? "left-0" : "right-0",
      ].join(" ")}
      style={{
        top: TAB_STACK_TOP,
        height: TAB_STACK_HEIGHT,
        transform:
          side === "left"
            ? `translateX(calc(-100% + ${TAB_EDGE_OVERLAP_PX}px))`
            : `translateX(calc(100% - ${TAB_EDGE_OVERLAP_PX}px))`,
      }}
      aria-label={side === "right" ? "Book sections" : undefined}
    >
      {slotIds.map((sectionId, index) => (
        <div
          key={SECTION_ORDER[index]}
          className={[
            "flex",
            ROW_ALIGN[index],
            side === "left" ? "justify-end" : "justify-start",
          ].join(" ")}
        >
          {sectionId ? (
            <SectionTab
              section={SECTIONS.find((s) => s.id === sectionId)!}
              side={side}
              isActive={activeSection === sectionId}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function MobileBottomBar({ activeSection }: { activeSection?: SectionId }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-black/10 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
      aria-label="Book sections"
    >
      {SECTIONS.map((section) => (
        <SectionTab
          key={section.id}
          section={section}
          side="right"
          isActive={activeSection === section.id}
          horizontal
        />
      ))}
    </nav>
  );
}

function getTabSlots(activeSection?: SectionId): {
  left: (SectionId | null)[];
  right: (SectionId | null)[];
} {
  switch (activeSection) {
    case "motion":
      return {
        left: ["motion", null, null],
        right: [null, "weather", "survival"],
      };
    case "weather":
      return {
        left: ["motion", "weather", null],
        right: [null, null, "survival"],
      };
    case "survival":
      return {
        left: ["motion", "weather", "survival"],
        right: [null, null, null],
      };
    default:
      return {
        left: [null, null, null],
        right: ["motion", "weather", "survival"],
      };
  }
}

export function SectionTabs({
  activeSection,
  variant = "desktop",
}: SectionTabsProps) {
  if (variant === "mobile") {
    return <MobileBottomBar activeSection={activeSection} />;
  }

  const { left: leftSlots, right: rightSlots } = getTabSlots(activeSection);

  return (
    <>
      <TabColumn side="left" activeSection={activeSection} slotIds={leftSlots} />
      <TabColumn side="right" activeSection={activeSection} slotIds={rightSlots} />
    </>
  );
}
