import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <p className="eyebrow">404</p>
        <h1>This page is not on the site.</h1>
        <p>You can return home, or look through the current appeals.</p>
        <p className="hero-actions">
          <Link className="btn btn-primary" href="/">
            Home
          </Link>
          <Link className="btn btn-ghost" href="/appeals">
            Appeals
          </Link>
        </p>
      </div>
    </section>
  );
}
