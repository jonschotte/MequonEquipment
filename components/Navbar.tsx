"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ASSETS } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/rent-now", label: "Rent Now" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="menu-wrapper">
      <div
        data-collapse="medium"
        data-animation="over-right"
        data-duration="400"
        data-easing="ease"
        data-easing2="ease"
        role="banner"
        className="navbar w-nav"
      >
        <div className="container">
          <div className="nav-wrapper">
            <Link href="/" className="brand w-nav-brand">
              <Image
                src={ASSETS.logo}
                alt=""
                width={191}
                height={75}
                sizes="(max-width: 479px) 80px, 191px"
                priority
                unoptimized
              />
            </Link>
            <div className="cart-nav-wrapper">
              <nav
                id="site-nav-menu"
                role="navigation"
                className="nav-menu w-nav-menu"
                {...(menuOpen ? { "data-nav-menu-open": "" } : {})}
              >
                {links.map(({ href, label }) => {
                  const current = pathname === href;
                  return (
                    <Link
                      key={href}
                      href={href}
                      aria-current={current ? "page" : undefined}
                      className={`nav-link w-nav-link${current ? " w--current" : ""}`}
                    >
                      {label}
                    </Link>
                  );
                })}
              </nav>
              <button
                type="button"
                className={`nav-button w-nav-button${menuOpen ? " w--open" : ""}`}
                aria-expanded={menuOpen}
                aria-controls="site-nav-menu"
                id="site-nav-toggle"
                onClick={() => setMenuOpen((o) => !o)}
              >
                <span className="w-icon-nav-menu" aria-hidden />
                <span className="w-visually-hidden">
                  {menuOpen ? "Close menu" : "Open menu"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
