import type { Metadata } from "next";
import { StaticPageView } from "@/components/StaticPageView";

export const metadata: Metadata = { title: "Markaz haqida" };

export default function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  return <StaticPageView params={params} slug="markaz-haqida" />;
}
