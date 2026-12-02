"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { useCart } from "@/hooks/use-cart";
import { Logo } from "./logo";


function isActive(href: string, pathname: string): boolean {
  if (href.includes("?")) return false;
  if (href === "/shop") return pathname.startsWith("/shop") || pathname.startsWith("/product");
  return pathname === href;
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-[#1E1E21] bg-ink">
      <div className="wrap flex h-[104px] items-center justify-between gap-6 max-[900px]:h-[84px]">
        <Logo />
        <nav className="flex gap-8 max-[900px]:hidden" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nl"
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
            >
              {link.label}
              {"badge" in link && <span className="badge">{link.badge}</span>}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <Link href="/cart" className="cartp" aria-label={`Cart, ${count} items`}>
            Cart ({count})
          </Link>
          <button
            type="button"
            className="qb hidden max-[900px]:flex"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="wrap hidden flex-col gap-1 pb-6 max-[900px]:flex" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nl rounded-2xl py-3.5 text-lg"
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
              {"badge" in link && <span className="badge">{link.badge}</span>}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
