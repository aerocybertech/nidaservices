import Link from "next/link";
import { CookiePreferencesButton } from "@/components/privacy-consent";
import { charity } from "@/lib/content";

const visit = [
  { href: "/about", label: "About us" },
  { href: "/our-work", label: "Our work" },
  { href: "/appeals", label: "Appeals" },
  { href: "/contact", label: "Contact" },
];

const give = [
  { href: "/donate", label: "Donate" },
  { href: "/zakat", label: "Zakat calculator" },
  { href: "/appeals/ramadan-appeal", label: "Ramadan appeal" },
  { href: "/appeals/medical-support", label: "Medical support" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">{charity.name}</p>
          <p>
            Established in {charity.founded}. A volunteer-run charity working in
            Harrow and Sri Lanka, with a 100% donation policy.
          </p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <ul>
            {visit.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Give</p>
          <ul>
            {give.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <ul>
            <li>
              <a href={`mailto:${charity.email}`}>{charity.email}</a>
            </li>
            <li>{charity.address}</li>
            <li>Charity Commission {charity.number}</li>
            <li>
              {charity.bank.bank} · {charity.bank.sortCode}
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© 2026 {charity.shortName}. Registered charity {charity.number}.</p>
        <CookiePreferencesButton />
      </div>
    </footer>
  );
}
