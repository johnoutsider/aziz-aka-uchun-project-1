import type { Metadata } from "next";
import { StaticPageView } from "@/components/StaticPageView";

export const metadata: Metadata = { title: "Tahrir hay’ati" };

export default function BoardPage({ params }: { params: Promise<{ locale: string }> }) {
  return <StaticPageView params={params} slug="tahrir-hayati" parent={{ path: "/jurnal", label: (t) => t.journal.eyebrow }} />;
}
