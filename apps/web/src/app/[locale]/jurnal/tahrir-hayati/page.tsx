import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JournalShell } from "@/components/JournalShell";
import { getPage } from "@/lib/api";
import { getDict, isLocale } from "@/lib/i18n";

export const metadata: Metadata = { title: "Tahrir hay’ati" };

type Member = { role?: string; name: string; info: string };

/** Bazadagi matn qatorlari: "## [Lavozim:] Ism Familiya, daraja, shahar, mamlakat". */
function parseMembers(body: string): { members: Member[]; rest: string[] } {
  const members: Member[] = [];
  const rest: string[] = [];
  let pending: string | undefined;
  for (const block of body.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)) {
    const heading = block.startsWith("## ");
    // Lavozim alohida qatorda kelsa, undan keyingi qator shu lavozimdagi shaxs hisoblanadi
    if (!heading && !pending) {
      rest.push(block);
      continue;
    }
    let line = (heading ? block.slice(3) : block).trim();
    // kutilayotgan lavozim faqat oddiy (sarlavhasiz) qatorga tegishli
    let role = heading ? undefined : pending;
    const colon = line.indexOf(":");
    if (heading && colon > 0 && colon < 40) {
      role = line.slice(0, colon).trim();
      line = line.slice(colon + 1).trim();
    }
    if (!line) {
      pending = role;
      continue;
    }
    if (!heading) pending = undefined;
    const comma = line.indexOf(",");
    const name = (comma > 0 ? line.slice(0, comma) : line).trim();
    const info = comma > 0 ? line.slice(comma + 1).trim().replace(/\.$/, "") : "";
    members.push({ role, name, info });
  }
  return { members, rest };
}

const initials = (name: string) =>
  name.replace(/\(.*?\)/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

export default async function BoardPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const jp = t.journalPage;
  const page = await getPage(locale, "tahrir-hayati");
  const { members, rest } = parseMembers(page.body);
  const chiefs = members.filter((m) => m.role);
  const others = members.filter((m) => !m.role);
  return (
    <JournalShell locale={locale} t={t} crumb={jp.tabs.board}>
      {chiefs.length > 0 && (
        <section className="jcard">
          <span className="eyebrow">{jp.board}</span>
          <h2>{jp.chief}</h2>
          <ul className="jboard lead">
            {chiefs.map((m) => (
              <li key={m.name}>
                <span className="ava">{initials(m.name)}</span>
                <div><small>{m.role}</small><b>{m.name}</b><p>{m.info}</p></div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="jcard">
        <span className="eyebrow">{jp.board}</span>
        <h2>{jp.members} <em>{others.length} {jp.membersCount}</em></h2>
        <ul className="jboard">
          {others.map((m) => (
            <li key={m.name}>
              <span className="ava">{initials(m.name)}</span>
              <div><b>{m.name}</b><p>{m.info}</p></div>
            </li>
          ))}
        </ul>
        {rest.map((p, i) => <p className="muted" key={i}>{p}</p>)}
      </section>
    </JournalShell>
  );
}
