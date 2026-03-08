import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found__content">
        <p className="section-eyebrow">404</p>
        <h1>The path faded into the grass.</h1>
        <p>
          The page you were looking for is no longer here, or never belonged to
          this trail.
        </p>
        <Link href="/" className="button">
          Return to the lodge
        </Link>
      </div>
    </section>
  );
}
