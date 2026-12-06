import SmartLink from "./SmartLink";

interface Props { eyebrow?: string; title: string; crumbs?: { label: string; href?: string }[] }

export default function PageHero({ eyebrow, title, crumbs = [] }: Props) {
  return (
    <section className="pagehero">
      <div className="container">
        {eyebrow && <h2 className="pagehero__eyebrow">{eyebrow}</h2>}
        <h1>{title}</h1>
        <nav className="crumbs" aria-label="Breadcrumb">
          <SmartLink href="/">Home</SmartLink>
          {crumbs.map((c) => (
            <span key={c.label}> &gt; {c.href ? <SmartLink href={c.href}>{c.label}</SmartLink> : c.label}</span>
          ))}
        </nav>
      </div>
    </section>
  );
}
