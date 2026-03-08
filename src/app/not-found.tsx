import Link from "next/link";
import { SiteHeader } from "@/components/site/site-header";

export default function NotFound() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main className="not-found-page container">
        <p className="eyebrow">404</p>
        <h1>This page could not be found.</h1>
        <p>
          The project or page you’re looking for does not exist in the current
          collection.
        </p>
        <Link href="/" className="not-found-page__link">
          Return home
        </Link>
      </main>
    </div>
  );
}
