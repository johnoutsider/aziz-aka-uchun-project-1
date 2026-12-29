import Link from "next/link";

type Crumb = { href?: string; label: string };

export function PageHead({ crumbs, title, lead }: { crumbs: Crumb[]; title: string; lead?: string }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <nav className="crumbs" aria-label="breadcrumb">
          {crumbs.map((c, i) => (
            <span key={i}>
              {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
              {i < crumbs.length - 1 && <i>/</i>}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
      </div>
    </div>
  );
}
