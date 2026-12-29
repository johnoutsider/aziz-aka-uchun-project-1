import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LOCALES, getDict, isLocale } from "@/lib/i18n";
import "../globals.css";

const sans = Inter({ variable: "--font-sans", subsets: ["latin", "latin-ext", "cyrillic"] });
const serif = Source_Serif_4({ variable: "--font-serif", style: ["normal", "italic"], subsets: ["latin", "latin-ext", "cyrillic"] });

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(isLocale(locale) ? locale : "uz");
  return {
    title: { default: t.siteName, template: `%s · ${t.siteName}` },
    description: t.description,
    openGraph: { title: t.fullName, description: t.description, type: "website", locale },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  return (
    <html lang={locale === "oz" ? "uz-Cyrl" : locale} className={`${sans.variable} ${serif.variable}`}>
      <body suppressHydrationWarning>
        <SiteHeader locale={locale} t={t} />
        <main>{children}</main>
        <SiteFooter locale={locale} t={t} />
      </body>
    </html>
  );
}
