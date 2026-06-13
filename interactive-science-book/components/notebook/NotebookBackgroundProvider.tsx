"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const NOTEBOOK_BG_OPTIONS = [
  { id: "putty", label: "Light putty", color: "#e8e4dc" },
  { id: "dark-grey", label: "Dark grey", color: "#52524e" },
  { id: "sage", label: "Sage green", color: "#9aab8e" },
  { id: "lavender", label: "Lavender", color: "#b8b0c8" },
  { id: "gold", label: "Gold", color: "#c4b896" },
  { id: "sky-blue", label: "Sky blue", color: "#a8c4d4" },
] as const;

export type NotebookBgId = (typeof NOTEBOOK_BG_OPTIONS)[number]["id"];

const STORAGE_KEY = "notebook-bg-color";
const DEFAULT_BG_ID: NotebookBgId = "putty";

interface NotebookBackgroundContextValue {
  backgroundId: NotebookBgId;
  backgroundColor: string;
  setBackgroundId: (id: NotebookBgId) => void;
}

const NotebookBackgroundContext =
  createContext<NotebookBackgroundContextValue | null>(null);

function isValidBgId(value: string): value is NotebookBgId {
  return NOTEBOOK_BG_OPTIONS.some((option) => option.id === value);
}

export function NotebookBackgroundProvider({ children }: { children: ReactNode }) {
  const [backgroundId, setBackgroundIdState] = useState<NotebookBgId>(DEFAULT_BG_ID);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && isValidBgId(stored)) {
      setBackgroundIdState(stored);
    }
  }, []);

  const setBackgroundId = useCallback((id: NotebookBgId) => {
    setBackgroundIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  const backgroundColor = useMemo(() => {
    return (
      NOTEBOOK_BG_OPTIONS.find((option) => option.id === backgroundId)?.color ??
      NOTEBOOK_BG_OPTIONS[0].color
    );
  }, [backgroundId]);

  const value = useMemo(
    () => ({ backgroundId, backgroundColor, setBackgroundId }),
    [backgroundId, backgroundColor, setBackgroundId],
  );

  return (
    <NotebookBackgroundContext.Provider value={value}>
      {children}
    </NotebookBackgroundContext.Provider>
  );
}

export function useNotebookBackground() {
  const context = useContext(NotebookBackgroundContext);
  if (!context) {
    throw new Error("useNotebookBackground must be used within NotebookBackgroundProvider");
  }
  return context;
}
