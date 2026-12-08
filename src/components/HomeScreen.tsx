"use client";

import { getContent, type PublicApp } from "@/content/profile";
import { dateLocale, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { useEffect, useState } from "react";
import s from "./HomeScreen.module.css";

type Platform = "ios" | "android" | "desktop";

function detectPlatform(): Platform {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  // iPadOS se apresenta como Mac, mas tem tela de toque
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

/** Rótulo curto embaixo do ícone, como no iOS. */
const iconLabel = (name: string) =>
  name.replace(/ (Digital|Sobral)$/, "").replace(/ (Profissional|Professional)$/, " Pro");

const openUrl = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

const Icons = {
  chat: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
      <path d="M12 3C6.5 3 2 6.8 2 11.5c0 2.6 1.4 4.9 3.6 6.5L5 21.5l3.9-2.1c1 .3 2 .4 3.1.4 5.5 0 10-3.8 10-8.5S17.5 3 12 3z" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
      <path d="M6.9 8.8H3.6V20h3.3V8.8zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.6c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-2.9 1.6V8.8H10V20h3.3v-5.6c0-1.5.3-2.9 2.1-2.9s1.8 1.7 1.8 3V20h3.3l-.1-6.4z" />
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  ),
};

function useClock(locale: string) {
  const [time, setTime] = useState("9:41");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [locale]);
  return time;
}

export default function HomeScreen({ lang }: { lang: Lang }) {
  const t = getDict(lang).home;
  const { profile, projects } = getContent(lang);
  const apps = projects.filter((p): p is PublicApp => p.kind === "public");
  const privateCount = projects.length - apps.length;
  const time = useClock(dateLocale(lang));
  const [platform, setPlatform] = useState<Platform>("desktop");
  const [picker, setPicker] = useState<PublicApp | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => setPlatform(detectPlatform()), []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  /** No iPhone abre a App Store, no Android o Google Play; no computador deixa escolher. */
  const openApp = (app: PublicApp) => {
    const { ios, android } = app.stores;
    if (platform === "ios" && ios) return openUrl(ios);
    if (platform === "android" && android) return openUrl(android);
    if (ios && android) return setPicker(app);
    const only = ios ?? android;
    if (only) openUrl(only);
  };

  const goToChat = () => document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="section">
      <div className={`container ${s.grid}`}>
        <div className={s.copy}>
          <span className="eyebrow" data-build="text">{t.eyebrow}</span>
          <h2 className="h2" data-build="text">
            {t.title} <em>{t.titleEm}</em>
          </h2>
          <p className="lead" data-build="text">
            {t.lead}
          </p>
          <ul className={s.legend}>
            {apps.map((a) => (
              <li key={a.id} data-build="box">
                <button onClick={() => openApp(a)}>
                  <img src={a.icon} alt="" />
                  <span>
                    <b>{a.name}</b>
                    <small>{a.tagline}</small>
                  </span>
                  <i aria-hidden>↗</i>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.phone} data-build="img">
          <div className={s.screen}>
            <div className={s.status}>
              <span className="mono">{time}</span>
              <span className={s.island} />
              <span className={s.signal} aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>

            <div className={s.widget}>
              <img src="/paulo-perfil.jpg" alt="" />
              <div>
                <b>{profile.shortName}</b>
                <span>{t.widgetRole}</span>
                <span className={`${s.widgetStat} mono`}>
                  {t.widgetStat(apps.length)}
                </span>
              </div>
            </div>

            <div className={s.apps} role="group" aria-label={t.appsLabel}>
              {apps.map((a, i) => (
                <button
                  key={a.id}
                  className={s.app}
                  style={{ animationDelay: `${i * 60}ms` }}
                  onClick={() => openApp(a)}
                  aria-label={t.openApp(a.name)}
                >
                  <img src={a.icon} alt="" draggable={false} />
                  <span>{iconLabel(a.name)}</span>
                </button>
              ))}
              <button
                className={s.app}
                style={{ animationDelay: `${apps.length * 60}ms` }}
                onClick={() => setToast(t.privateToast(privateCount))}
                aria-label={t.privateLabel}
              >
                <span className={s.folder}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <i key={i} />
                  ))}
                  <span className={s.folderLock}>{Icons.lock}</span>
                </span>
                <span>{t.privateFolder}</span>
              </button>
            </div>

            <div className={s.pageDots} aria-hidden>
              <i data-active="true" />
              <i />
            </div>

            <nav className={s.dock} aria-label={t.dock}>
              <button className={s.dockIcon} style={{ background: "#34c759" }} onClick={goToChat} aria-label={t.dockChat}>
                {Icons.chat}
              </button>
              <a className={s.dockIcon} style={{ background: "#1a8cff" }} href={`mailto:${profile.links.email}`} aria-label={t.dockMail}>
                {Icons.mail}
              </a>
              <a
                className={s.dockIcon}
                style={{ background: "#111317" }}
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                {Icons.github}
              </a>
              <a
                className={s.dockIcon}
                style={{ background: "#0a66c2" }}
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                {Icons.linkedin}
              </a>
            </nav>

            <div className={s.homeBar} aria-hidden />

            {toast && (
              <div className={s.toast} role="status">
                {toast}
              </div>
            )}

            {picker && (
              <div className={s.sheetBackdrop} onClick={() => setPicker(null)}>
                <div
                  className={s.sheet}
                  role="dialog"
                  aria-modal="true"
                  aria-label={t.pickStore(picker.name)}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className={s.sheetHead}>
                    <img src={picker.icon} alt="" />
                    <div>
                      <b>{picker.name}</b>
                      <span>{picker.tagline}</span>
                    </div>
                  </div>
                  <div className={s.sheetActions}>
                    <a href={picker.stores.ios} target="_blank" rel="noreferrer" onClick={() => setPicker(null)}>
                      {t.openAppStore}
                    </a>
                    <a href={picker.stores.android} target="_blank" rel="noreferrer" onClick={() => setPicker(null)}>
                      {t.openPlay}
                    </a>
                  </div>
                  <button className={s.sheetCancel} onClick={() => setPicker(null)} autoFocus>
                    {t.cancel}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
