import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroVideo } from "@/components/HeroVideo";
import { RevealInit } from "@/components/RevealInit";
import { getJournalIssues, getNews, getPublications, getTimeline } from "@/lib/api";
import { formatDate, getDict, isLocale } from "@/lib/i18n";

const ICONS = [
  <><path d="M8 6h18l6 6v22H8z" /><path d="M26 6v6h6M13 18h14M13 23h14M13 28h9" /></>,
  <><circle cx="18" cy="18" r="10" /><path d="m26 26 8 8M13 18l4 4 6-7" /></>,
  <><circle cx="20" cy="20" r="14" /><path d="M6 20h28M20 6c5 4 5 24 0 28M20 6c-5 4-5 24 0 28" /></>,
  <><circle cx="12" cy="12" r="5" /><circle cx="28" cy="12" r="5" /><circle cx="20" cy="29" r="5" /><path d="M17 12h6M14 16l4 9M26 16l-4 9" /></>,
];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const [events, news, pubs, issues] = await Promise.all([
    getTimeline(locale),
    getNews(locale, 4),
    getPublications(locale, 6),
    getJournalIssues(),
  ]);
  const [featured, ...restNews] = news;
  // Yangi O‘zbekiston davri: 2016-yil dekabrdan
  const modern = events.filter((e) => e.date >= "2016-12-01");
  const early = events.filter((e) => e.date < "2016-12-01");
  const latestIssue = issues[0];

  return (
    <>
      <RevealInit />

      <section className="vhero">
        <HeroVideo clips={t.vhero.clips} pauseLabel={t.vhero.pause} playLabel={t.vhero.play} />
        <div className="wrap vhero-body">
          <span className="kicker">{t.vhero.kicker}</span>
          <h1>{t.vhero.titleA} <em>{t.vhero.titleB}</em></h1>
          <p className="sub">{t.vhero.sub}</p>
          <div className="cta">
            <Link className="btn btn-grad" href={`/${locale}/jurnal`}>{t.vhero.read} <span>→</span></Link>
            <Link className="btn btn-glass" href={`/${locale}/jurnal/mualliflarga`}>{t.vhero.submit}</Link>
            <Link className="btn btn-glass" href={`/${locale}/markaz`}>{t.vhero.about}</Link>
          </div>
        </div>
        <nav className="wrap vhero-quick" aria-label={t.toc.title}>
          {t.toc.items.map((it, i) => (
            <Link className="vq" href={`/${locale}${it.path}`} key={it.path}>
              <span className="n">0{i + 1}</span>
              <b>{it.title}</b>
              <span className="arrow">→</span>
            </Link>
          ))}
        </nav>
      </section>

      <section className="srcbar">
        <div className="wrap">
          <span>{t.links.eyebrow}</span>
          {t.links.items.map((l) => (
            <a href={l.url} target="_blank" rel="noopener noreferrer" title={l.title} key={l.host}>{l.host}</a>
          ))}
        </div>
      </section>

      <section className="sec toc">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">{t.toc.eyebrow}</span>
              <h2>{t.toc.title}</h2>
            </div>
          </div>
          <ol className="toc-list rv">
            {t.toc.items.map((it, i) => (
              <li key={it.path}>
                <Link className="toc-row" href={`/${locale}${it.path}`}>
                  <span className="n">0{i + 1}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                  <span className="arrow">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec journal scr scr-dark" id="jurnal">
        <div className="wrap">
          <div className="cover rv">
            <small>{t.journal.kind}</small>
            <div className="rule" />
            <h4>{t.journal.title}</h4>
            <div className="iss">
              <span>ISSN 2181-8231<br />{t.journal.city}{latestIssue ? `, ${latestIssue.year}` : ""}</span>
              {latestIssue && <b>№ {latestIssue.number.replace("-", "–")}</b>}
            </div>
          </div>
          <div className="rv">
            <span className="eyebrow">{t.journal.eyebrow}</span>
            <h2>{t.journal.title}</h2>
            <p className="d">{t.journal.text}</p>
            <div className="jmeta">
              {t.journal.meta.map((m) => (
                <div key={m.k}><small>{m.k}</small><b>{m.v}</b></div>
              ))}
            </div>
            <div className="cta" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-grad" href={`/${locale}/jurnal/mualliflarga`}>{t.journal.submit} →</Link>
              <Link className="btn btn-glass" href={`/${locale}/jurnal`}>{t.journal.archive}</Link>
              <Link className="btn btn-glass" href={`/${locale}/jurnal/mualliflarga`}>{t.journal.authors}</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec chron scr scr-light" id="xronika">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">{t.chron.eyebrow}</span>
              <h2>{t.chron.title}</h2>
              <p>{t.chron.text}</p>
            </div>
          </div>
          <div className="era1 rv">
            <div className="era-label"><b>{t.chron.era1Years}</b><span>{t.chron.era1}</span></div>
            <ol>
              {early.map((e) => (
                <li key={e.id}><b>{e.year}</b><h4>{e.title}</h4><p>{e.text}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec scr scr-dark newuz" id="yangi-ozbekiston">
        <div className="wrap">
          <div className="era2 rv">
            <div className="era2-intro">
              <span className="badge2">{t.chron.era2Badge}</span>
              <h3>{t.chron.era2}</h3>
              <p>{t.chron.era2Text}</p>
              <Link className="btn btn-glass" href={`/${locale}/nashrlar`}>{t.chron.era2Link} <span>→</span></Link>
            </div>
            <ol className="era2-list">
              {modern.map((e) => {
                const [y, m, d] = e.date.split("-").map(Number);
                return (
                  <li key={e.id}>
                    <time dateTime={e.date}><b>{y}</b>{d}-{t.months[m - 1]}</time>
                    <div><h4>{e.title}</h4><p>{e.text}</p></div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec scr scr-light" id="faoliyat">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">{t.activity.eyebrow}</span>
              <h2>{t.activity.title}</h2>
            </div>
            <Link className="more" href={`/${locale}/markaz`}>{t.activity.about} →</Link>
          </div>
          <div className="factrow rv">
            {t.facts.map((f) => (
              <div className="fact" key={f.text}>
                <b>{f.value}{f.sup && <sup>{f.sup}</sup>}</b>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="dirs rv">
            {t.activity.items.map((it, i) => (
              <Link className="dir" href={i === 1 ? "#ekspertiza" : `/${locale}/markaz`} key={it.title}>
                <span className="n">0{i + 1}</span>
                <svg viewBox="0 0 40 40">{ICONS[i]}</svg>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <span className="go">{i === 1 ? t.activity.apply : t.activity.more} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec scr scr-dark" id="nashrlar">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">{t.pubs.eyebrow}</span>
              <h2>{t.pubs.title}</h2>
              <p>{t.pubs.text}</p>
            </div>
            <Link className="more" href={`/${locale}/nashrlar`}>{t.pubs.all} →</Link>
          </div>
          <div className="shelf rv">
            {pubs.map((p) => (
              <Link className="book" href={`/${locale}/nashrlar`} key={p.id} style={{ background: p.coverColor }}>
                <small>{t.pubs.types[p.type]}</small>
                <h4>{p.title}</h4>
                <span>
                  {[p.authors, p.year, p.pages && `${p.pages} ${t.pubs.pagesUnit}`].filter(Boolean).join(" · ")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec scr scr-light" id="yangiliklar">
        <div className="wrap">
          <div className="sec-head rv">
            <div>
              <span className="eyebrow">{t.news.eyebrow}</span>
              <h2>{t.news.title}</h2>
            </div>
            <Link className="more" href={`/${locale}/yangiliklar`}>{t.news.all} →</Link>
          </div>
          <div className="news">
            {featured && (
              <Link className="feat rv" href={`/${locale}/yangiliklar/${featured.slug}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="img">{featured.coverUrl && <img src={featured.coverUrl} alt="" />}</div>
                <div className="meta">
                  <span className="chip">{t.news.categories[featured.category]}</span>
                  <span>{formatDate(featured.publishedAt)}</span>
                </div>
                <h3>{featured.title}</h3>
                {featured.summary && <p>{featured.summary}</p>}
              </Link>
            )}
            <div className="list rv">
              {restNews.map((n) => (
                <Link className="item" href={`/${locale}/yangiliklar/${n.slug}`} key={n.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <div className="thumb">{n.coverUrl && <img src={n.coverUrl} alt="" loading="lazy" />}</div>
                  <div>
                    <div className="meta">
                      <span className={`chip ${n.category === "event" ? "r" : ""}`}>{t.news.categories[n.category]}</span>
                      <span>{formatDate(n.publishedAt)}</span>
                    </div>
                    <h4>{n.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec exp scr scr-dark" id="ekspertiza">
        <div className="wrap">
          <div className="rv">
            <span className="eyebrow">{t.exp.eyebrow}</span>
            <h2>{t.exp.title}</h2>
            <p className="d">{t.exp.text}</p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-grad" href="#aloqa">{t.exp.apply} →</a>
            </div>
          </div>
          <div className="steps rv">
            {t.exp.steps.map((s) => (
              <div className="step" key={s.title}>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
