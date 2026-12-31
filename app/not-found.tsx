import Link from "next/link";

export default function NotFound() {
  return (
    <section className="sec bg-3 page-top">
      <div className="page-width narrow center">
        <h1 className="title">Page not found</h1>
        <p>The page you were looking for does not exist.</p>
        <p><Link href="/collections/all" className="pill pill-dark">Continue shopping</Link></p>
      </div>
    </section>
  );
}
