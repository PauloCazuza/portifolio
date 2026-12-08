import { getContent } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import s from "./sections.module.css";

export default function Experience({ lang }: { lang: Lang }) {
  const t = getDict(lang).career;
  const { experience } = getContent(lang);
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <span className="eyebrow" data-build="text">{t.eyebrow}</span>
        <h2 className="h2" data-build="text">
          git log <em>{t.flag}</em>
        </h2>

        <ol className={s.timeline}>
          {experience.map((e, i) => (
            <li key={e.company} className={s.commit}>
              <span className={`${s.hash} mono`}>{(0xa3f9c1 - i * 0x1b2e7).toString(16).slice(0, 7)}</span>
              <div className={s.commitBody} data-build="box">
                <p className={`${s.period} mono`}>{e.period}</p>
                <h3>
                  {e.role} <span>@ {e.company}</span>
                </h3>
                <p>{e.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
