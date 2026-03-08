import Link from "next/link";
import { navItems, siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="site-footer__eyebrow">Amahle Reserve</p>
          <h3 className="site-footer__title">
            Where wilderness becomes sanctuary.
          </h3>
        </div>

        <div>
          <p className="site-footer__eyebrow">Explore</p>
          <div className="site-footer__links">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="site-footer__eyebrow">Reservations</p>
          <div className="site-footer__meta">
            <a href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}>
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
