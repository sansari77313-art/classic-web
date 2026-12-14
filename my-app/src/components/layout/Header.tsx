"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { navigation } from "@/data/navigation";
import { business } from "@/data/business";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  return (
    <header className="site-header">
      <div className="service-strip">
        <div className="site-container service-strip-inner">
          <span className="strip-dot" aria-hidden="true" />
          Home appliance repair in Indore
          <span className="strip-divider" aria-hidden="true">·</span>
          <a href={`tel:${business.phone}`}>Call {business.phoneDisplay} <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <div className="site-container header-main">
        <Link href="/#home" className="brand-link" onClick={() => setIsOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={activeHash === href.slice(1) ? "location" : undefined}
              className={activeHash === href.slice(1) ? "nav-link is-active" : "nav-link"}
              onClick={() => setActiveHash(href.slice(1))}
            >
              {label}
            </Link>
          ))}
        </nav>
        <a href={`tel:${business.phone}`} className="button button-small header-cta">
          Call now <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className="mobile-nav"
        data-open={isOpen}
      >
        {navigation.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={activeHash === href.slice(1) ? "location" : undefined}
            onClick={() => { setActiveHash(href.slice(1)); setIsOpen(false); }}
          >
            {label}
          </Link>
        ))}
        <a className="mobile-book-link" href={business.whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
          Enquire on WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
