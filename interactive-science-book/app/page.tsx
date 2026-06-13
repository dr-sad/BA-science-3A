import { coverPage } from "@/data/pages";
import { NotebookPageClient } from "@/components/notebook/NotebookPageClient";

export default function Home() {
  return <NotebookPageClient page={coverPage} />;
}
