"use client";

import { useEffect, useState } from "react";
import s from "./sections.module.css";

const links = [
  { href: "#home", label: "Celular" },
  { href: "#stack", label: "Stack" },
  { href: "#experiencia", label: "Carreira" },
  { href: "#chat", label: "IA" },
  { href: "#apps", label: "Apps" },
];

export default function NavIsland() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={s.island} data-scrolled={scrolled} aria-label="Principal">
      <a href="#top" className={s.logo} aria-label="Início">
        <span className={s.logoDot} />
        <span className="mono">paulo.dev</span>
      </a>
      <div className={s.navLinks}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </div>
      <a href="#contato" className={s.navCta}>
        Contato
      </a>
    </nav>
  );
}
