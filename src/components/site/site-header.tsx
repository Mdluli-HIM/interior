import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <nav
          className="site-header__side site-header__side--left"
          aria-label="Primary"
        >
          <Link href="/">Studio</Link>
          <Link href="/">Projects</Link>
          <Link href="/">Journal</Link>
        </nav>

        <Link
          href="/"
          className="site-header__brand"
          aria-label="Studio Forme home"
        >
          <span className="site-header__brandSmall">
            interior design studio
          </span>
          <span className="site-header__brandMain">Studio Forme</span>
        </Link>

        <nav
          className="site-header__side site-header__side--right"
          aria-label="Secondary"
        >
          <Link href="/">About</Link>
          <Link href="/">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
