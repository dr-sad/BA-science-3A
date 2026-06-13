import { notFound } from "next/navigation";
import { getPage, getPageIds } from "@/data/pages";
import { NotebookPageClient } from "@/components/notebook/NotebookPageClient";

export function generateStaticParams() {
  return getPageIds()
    .filter((id) => id !== "cover")
    .map((id) => ({ id }));
}

export default async function NotebookPageRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const page = getPage(id);

  if (!page || page.id === "cover") {
    notFound();
  }

  return <NotebookPageClient page={page} />;
}
