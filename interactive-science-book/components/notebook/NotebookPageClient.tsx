"use client";

import type { PageData } from "@/data/pages";
import { NotebookShell } from "./NotebookShell";
import { SinglePageView } from "./SinglePageView";

interface NotebookPageClientProps {
  page: PageData;
}

export function NotebookPageClient({ page }: NotebookPageClientProps) {
  return (
    <NotebookShell activeSection={page.section}>
      <SinglePageView page={page} />
    </NotebookShell>
  );
}
