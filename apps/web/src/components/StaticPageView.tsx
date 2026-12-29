import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { Prose } from "@/components/Prose";
import { getPage } from "@/lib/api";
import { getDict, isLocale } from "@/lib/i18n";

type Props = {
  params: Promise<{ locale: string }>;
  slug: string;
  parent?: { path: string; label: (t: ReturnType<typeof getDict>) => string };
  title?: (t: ReturnType<typeof getDict>) => string;
};

/** Bazadagi `Page` yozuvini chiqaradigan umumiy sahifa. */
export async function StaticPageView({ params, slug, parent, title }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const page = await getPage(locale, slug);
  const heading = title ? title(t) : page.title;
  return (
    <>
      <PageHead
        crumbs={[
          { href: `/${locale}`, label: t.common.home },
          ...(parent ? [{ href: `/${locale}${parent.path}`, label: parent.label(t) }] : []),
          { label: heading },
        ]}
        title={heading}
      />
      <section className="sec inner">
        <div className="wrap narrow">
          <Prose text={page.body} />
        </div>
      </section>
    </>
  );
}
