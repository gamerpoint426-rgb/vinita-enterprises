import Link from "next/link";

export function PageIntro({ eyebrow, title, description, crumbs = [] }: {
  eyebrow: string; title: string; description: string; crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="page-intro">
      <div className="page-intro-pattern" aria-hidden="true" />
      <div className="container-wide page-intro-content">
        {crumbs.length > 0 && <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumbs.map((crumb, index) => <span key={`${crumb.label}-${index}`}><span aria-hidden="true">›</span>{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}</span>)}</nav>}
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro-description">{description}</p>
        <div className="page-intro-divider" aria-hidden="true"><span>✦</span><i /><span>✿</span><i /><span>✦</span></div>
      </div>
    </section>
  );
}
