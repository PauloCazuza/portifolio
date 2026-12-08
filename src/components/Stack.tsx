import { getContent } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import s from "./sections.module.css";

export default function Stack({ lang }: { lang: Lang }) {
  const t = getDict(lang).stack;
  const { skillGroups } = getContent(lang);
  return (
    <section id="stack" className="section">
      <div className="container">
        <span className="eyebrow" data-build="text">{t.eyebrow}</span>
        <h2 className="h2" data-build="text">
          {t.title} <em>{t.titleEm}</em>
        </h2>
        <p className="lead" data-build="text">
          {t.lead}
        </p>

        <div className={s.widgets}>
          {skillGroups.map((g) => (
            <article key={g.title} className={s.widget} data-build="box">
              <header>
                <span className={s.widgetIcon} aria-hidden>
                  {g.icon}
                </span>
                <h3>{g.title}</h3>
              </header>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className={`${s.widget} ${s.widgetPrivate}`} data-build="box">
            <header>
              <span className={s.widgetIcon} aria-hidden>
                🔒
              </span>
              <h3>{t.privateTitle}</h3>
            </header>
            <p>
              {t.privateText}
            </p>
            <a href="#chat" className="mono">
              {t.privateCta}
            </a>
          </article>
        </div>

        <div className={s.archRow}>
          <div className={s.arch} data-build="box">
            <p className="mono">{t.microTitle}</p>
            <div className={s.archDiagram} aria-hidden>
              <span>app</span>
              <i />
              <span>gateway</span>
              <i />
              <div className={s.archNodes}>
                {t.microNodes.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
            </div>
            <p className={s.archText}>{t.microText}</p>
          </div>
          <div className={s.arch} data-build="box">
            <p className="mono">{t.monoTitle}</p>
            <div className={s.archDiagram} aria-hidden>
              <span>app</span>
              <i />
              <div className={s.archMono}>
                {t.monoNodes.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </div>
            </div>
            <p className={s.archText}>{t.monoText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
