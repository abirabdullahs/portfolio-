"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/config/site";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          {site.name.split(" ")[0]}<span>.</span>
        </Link>
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={isActive(n.href) ? "active" : ""} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
