"use client";

import { homePath, LANG_COOKIE, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { useEffect, useState } from "react";
import s from "./sections.module.css";

export default function NavIsland({ lang }: { lang: Lang }) {
  const t = getDict(lang).nav;
  const other: Lang = lang === "pt" ? "en" : "pt";
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: "#home", label: t.links.home },
    { href: "#stack", label: t.links.stack },
    { href: "#experiencia", label: t.links.career },
    { href: "#chat", label: t.links.chat },
    { href: "#apps", label: t.links.apps },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // guarda a escolha manual para a detecção automática não desfazer
  const remember = () => {
    document.cookie = `${LANG_COOKIE}=${other}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
  };

  return (
    <nav className={s.island} data-scrolled={scrolled} aria-label={t.label}>
      <a href="#top" className={s.logo} aria-label={t.home}>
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
      <a
        href={homePath(other)}
        onClick={remember}
        className={`${s.langSwitch} mono`}
        hrefLang={other === "pt" ? "pt-BR" : "en"}
        lang={other === "pt" ? "pt-BR" : "en"}
        aria-label={t.switchLabel}
        title={t.switchLabel}
      >
        {t.switchTo}
      </a>
      <a href="#contato" className={s.navCta}>
        {t.contact}
      </a>
    </nav>
  );
}
