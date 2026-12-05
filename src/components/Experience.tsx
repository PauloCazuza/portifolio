import { experience } from "@/content/profile";
import s from "./sections.module.css";

export default function Experience() {
  return (
    <section id="experiencia" className="section">
      <div className="container">
        <span className="eyebrow" data-build="text">04 · carreira</span>
        <h2 className="h2" data-build="text">
          git log <em>--carreira</em>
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
