"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "O ritual", href: "#ritual" },
  { label: "Galeria", href: "#galeria" },
  { label: "Equipa", href: "#equipa" },
  { label: "Contactos", href: "#contactos" },
];

const BOOKING_URL = "https://online.bemarca.pt/#/online/web/ronybarbershop";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link
          className="wordmark"
          href="#inicio"
          aria-label="Holy BarberShop — início"
          onClick={closeMenu}
        >
          {/* Substituir este wordmark pelo logótipo oficial quando for entregue. */}
          <span className="wordmark-main">HOLY</span>
          <span className="wordmark-sub">BARBER SHOP · AVEIRO</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          className="header-booking"
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
        >
          Reservar <span aria-hidden="true">↗</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        className={menuOpen ? "mobile-nav is-open" : "mobile-nav"}
        id="mobile-navigation"
        aria-label="Navegação móvel"
        aria-hidden={!menuOpen}
      >
        {navigation.map((item, index) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            <span className="mobile-nav-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.label}
          </Link>
        ))}
        <a
          className="mobile-nav-booking"
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
        >
          Reservar horário <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
