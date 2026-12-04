import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found-page">
      <div className="container-narrow">
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>This page is not part of our collection.</h1>
        <p>The page may have moved. Explore our product collections or send a wholesale enquiry to Vinita Enterprises.</p>
        <div className="not-found-actions">
          <Link className="button button-primary" href="/">Return Home</Link>
          <Link className="button button-outline" href="/wholesale-enquiry">Wholesale Enquiry</Link>
        </div>
      </div>
    </section>
  );
}
