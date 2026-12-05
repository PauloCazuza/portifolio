"use client";

import { profile, projects } from "@/content/profile";
import { useEffect, useState } from "react";
import s from "./sections.module.css";

const notifications = [
  { app: "App Store Connect", text: "IPTU Sobral 1.0.2 está pronto para venda", time: "agora", color: "#5AA9FF" },
  { app: "Google Play Console", text: "Adopet Sobral publicado em produção", time: "2 min", color: "#3DDC97" },
  { app: "GitHub Actions", text: "build-android #128 ✓ passou em 6m12s", time: "9 min", color: "#c6ff3d" },
  { app: "MobSol", text: "Linha 03 chegando na parada em 4 min", time: "15 min", color: "#FFB547" },
];

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function Hero() {
  const now = useClock();
  const time = now ? now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "9:41";
  const date = now
    ? now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })
    : "";
  const published = projects.filter((p) => p.kind === "public").length;

  return (
    <section id="top" className={`container ${s.hero}`}>
      <div className={s.heroText}>
        <span className="eyebrow">01 · disponível para novos projetos</span>
        <h1 className={s.h1}>
          Oi, eu sou o <span className={s.name}>{profile.shortName}</span>.
          <br />
          Eu coloco apps <span className={s.hl}>no bolso das pessoas</span>.
        </h1>
        <p className="lead">{profile.summary}</p>

        <div className={s.heroCtas}>
          <a href="#home" className="btn btn-primary">
            Ver apps publicados ↓
          </a>
          <a href="#chat" className="btn btn-ghost">
            <span className={s.pulse} /> Perguntar à minha IA
          </a>
        </div>

        <dl className={s.stats}>
          <div>
            <dt className="mono">apps nas lojas</dt>
            <dd>{published}</dd>
          </div>
          <div>
            <dt className="mono">plataformas</dt>
            <dd>iOS + Android</dd>
          </div>
          <div>
            <dt className="mono">programando apps desde</dt>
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
