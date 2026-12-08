"use client";

import { getContent } from "@/content/profile";
import { dateLocale, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { useEffect, useState } from "react";
import s from "./sections.module.css";

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Hero({ lang }: { lang: Lang }) {
  const t = getDict(lang).hero;
  const { profile, projects } = getContent(lang);
  const notifications = t.notifications;
  const now = useClock();
  const locale = dateLocale(lang);
  const time = now ? now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) : "9:41";
  const date = now
    ? now.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })
    : "";
  const published = projects.filter((p) => p.kind === "public").length;

  return (
    <section id="top" className={`container ${s.hero}`}>
      <div className={s.heroText}>
        <span className="eyebrow">{t.eyebrow}</span>
        <h1 className={s.h1}>
          {t.hi} <span className={s.name}>{profile.shortName}</span>.
          <br />
          {t.line2a} <span className={s.hl}>{t.line2b}</span>.
        </h1>
        <p className="lead">{profile.summary}</p>

        <div className={s.heroCtas}>
          <a href="#home" className="btn btn-primary">
            {t.ctaApps}
          </a>
          <a href="#chat" className="btn btn-ghost">
            <span className={s.pulse} /> {t.ctaChat}
          </a>
        </div>

        <dl className={s.stats}>
          <div>
            <dt className="mono">{t.statApps}</dt>
            <dd>{published}</dd>
          </div>
          <div>
            <dt className="mono">{t.statPlatforms}</dt>
            <dd>iOS + Android</dd>
          </div>
          <div>
            <dt className="mono">{t.statSince}</dt>
            <dd>2018</dd>
          </div>
        </dl>
      </div>

      <div className={s.heroPhoneWrap} aria-hidden>
        <div className={s.heroPhone}>
          <img src="/paulo.jpg" alt="" className={s.wallpaper} />
          <div className={s.lockShade} />
          <div className={s.lockTop}>
            <span className={s.heroIsland} />
            <p className={`${s.lockDate} mono`}>{date}</p>
            <p className={s.lockTime}>{time}</p>
          </div>
          <ul className={s.notifs}>
            {notifications.map((n, i) => (
              <li key={n.text} style={{ animationDelay: `${0.6 + i * 0.35}s` }}>
                <span className={s.notifIcon} style={{ background: n.color }} />
                <div>
                  <p className={s.notifHead}>
                    <b>{n.app}</b>
                    <span>{n.time}</span>
                  </p>
                  <p className={s.notifText}>{n.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className={s.heroHomeBar} />
        </div>
        <div className={`${s.floatTag} ${s.tagA} mono`}>npx expo run:ios</div>
        <div className={`${s.floatTag} ${s.tagB} mono`}>dotnet watch</div>
        <div className={`${s.floatTag} ${s.tagC} mono`}>git push origin main</div>
      </div>
    </section>
  );
}
