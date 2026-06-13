"use client";

import { useEffect, useRef, useState } from "react";
import {
  NOTEBOOK_BG_OPTIONS,
  useNotebookBackground,
  type NotebookBgId,
} from "./NotebookBackgroundProvider";

function GearIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden
    >
      <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
}

interface BackgroundSettingsProps {
  variant?: "desktop" | "mobile";
}

export function BackgroundSettings({ variant = "desktop" }: BackgroundSettingsProps) {
  const { backgroundId, setBackgroundId } = useNotebookBackground();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (
        panelRef.current?.contains(target) ||
        buttonRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const wrapperClass =
    variant === "mobile"
      ? "absolute right-3 top-3 z-50"
      : "absolute bottom-[6%] right-0 z-50 translate-x-full pl-1";

  const panelClass =
    variant === "mobile"
      ? "absolute right-0 top-full mt-2 w-56 rounded-lg border border-black/10 bg-white p-3 shadow-lg"
      : "absolute bottom-0 right-full mr-2 w-56 rounded-lg border border-black/10 bg-white p-3 shadow-lg";

  return (
    <div className={wrapperClass}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-gray-700 shadow-md transition hover:bg-gray-50"
        aria-label="Background settings"
        aria-expanded={open}
        aria-haspopup="dialog"
      >
        <GearIcon />
      </button>

      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Choose background color"
          className={panelClass}
        >
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            Background
          </p>
          <div className="grid grid-cols-3 gap-2">
            {NOTEBOOK_BG_OPTIONS.map((option) => {
              const selected = backgroundId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  title={option.label}
                  aria-label={option.label}
                  aria-pressed={selected}
                  onClick={() => {
                    setBackgroundId(option.id as NotebookBgId);
                    setOpen(false);
                  }}
                  className={[
                    "h-10 w-full rounded-md border-2 transition",
                    selected ? "border-gray-800" : "border-transparent hover:border-gray-400",
                  ].join(" ")}
                  style={{ backgroundColor: option.color }}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
