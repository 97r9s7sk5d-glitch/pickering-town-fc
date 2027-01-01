import { Link } from "@tanstack/react-router";
import { Crest } from "@/components/Crest";
import { navItems } from "@/components/SiteHeader";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { club, contact, ground } from "@/content/club";
import { siteCredit } from "@/content/site";
import { buildYear } from "@/lib/now";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-night">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Crest className="h-16 w-auto" />
            <div>
              <p className="display text-3xl">{club.name}</p>
              <p className="eyebrow text-pike-bright">{club.nickname} · Est. {club.founded}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            {club.league}. Home games at {ground.name}, {club.town}.
          </p>
          {/* The website credit: The Chairman's CT logo with "Designed by" beneath it, in a silver-bordered box. */}
          {siteCredit && (
            <a
              href={siteCredit.url}
              target="_blank"
              rel="noopener"
              aria-label={`Website designed by ${siteCredit.label} (opens in a new tab)`}
              className="group mt-8 inline-flex flex-col items-center gap-2 rounded-xl border border-[#c0c0c0]/50 px-5 pb-3 pt-4 transition-colors hover:border-[#e5e7ea]"
            >
              <img src={siteCredit.logo} alt="" width={27} height={28} loading="lazy" className="block h-12 w-auto opacity-90 transition-opacity group-hover:opacity-100" />
              <span className="eyebrow !text-[10px] text-[#c0c0c0] transition-colors group-hover:text-[#e5e7ea]">{siteCredit.footerText}</span>
            </a>
          )}
        </div>
        <div>
          <h2 className="eyebrow text-muted">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {[...navItems.slice(1), { to: "/donate" as const, label: "Donate" }, { to: "/contact" as const, label: "Contact" }].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="text-fg/90 hover:text-pike-bright">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-muted">Find us</h2>
          <address className="mt-4 text-sm not-italic leading-relaxed text-fg/90">
            {ground.addressLines.join(", ")}
            <br />
            {ground.postcode}
          </address>
          <ul className="mt-4 space-y-1 text-sm">
            {contact.social.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-fg/90 hover:text-pike-bright">
                  {s.label} <span className="text-muted">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-5 text-xs text-muted sm:px-6">
          <p>
            © {buildYear} {club.fullName}. Up the Pikes.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <Link to="/privacy" className="hover:text-fg">Privacy & cookies</Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-fg">Terms of use</Link>
            </li>
            <li>
              <Link to="/sitemap" className="hover:text-fg">Site map</Link>
            </li>
            <li>
              <CookieSettingsButton className="hover:text-fg" />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
