"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { charity } from "@/lib/content";
import { ThemeSwitcher } from "./theme";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/our-work", label: "Our work" },
  { href: "/appeals", label: "Appeals" },
  { href: "/zakat", label: "Zakat" },
  { href: "/contact", label: "Contact" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="site-header">
      <div className="utility">
        <div className="wrap utility-inner">
          <p className="utility-meta">
            <a href={`mailto:${charity.email}`}>Email us</a>
            <span aria-hidden="true">·</span>
            <span>Registered charity {charity.number}</span>
          </p>
          <ThemeSwitcher />
        </div>
      </div>
      <div className="header-bar">
        <div className="wrap header-row">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <img className="brand-logo" src="/media/logo-source.png" alt="" />
              <svg viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path
                  d="M7 23c5.2-9 7.2-9.2 11-3.2 2.2 3.5 4.2 5.4 11-7.3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="brand-text">
              <strong>{charity.shortName}</strong>
              <small>Community Services</small>
            </span>
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={open ? "nav open" : "nav"}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link className="btn btn-primary btn-small" href="/donate">
              Donate
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
