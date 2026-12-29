import type { Metadata } from "next";
import { StaticPageView } from "@/components/StaticPageView";

export const metadata: Metadata = { title: "Mualliflarga" };

export default function AuthorsPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <StaticPageView
      params={params}
      slug="mualliflarga"
      parent={{ path: "/jurnal", label: (t) => t.journal.eyebrow }}
      title={(t) => t.journalPage.rules}
    />
  );
}
