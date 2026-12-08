import type { Project } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import s from "./ProjectCard.module.css";

function StatusBar() {
  return (
    <div className={s.status} aria-hidden>
      <span className="mono">9:41</span>
      <span className={s.island} />
      <span className={s.icons}>
        <i /> <i /> <i />
      </span>
    </div>
  );
}

export default function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const t = getDict(lang).apps;
  const style = { "--accent-card": project.accent } as React.CSSProperties;

  if (project.kind === "private") {
    return (
      <article className={`${s.phone} ${s.private}`} style={style}>
        <StatusBar />
        <div className={s.redacted} aria-hidden>
          <div className={s.skHeader} />
          <div className={s.skRow}>
            <span />
            <span />
          </div>
          <div className={s.skBlock} />
          <div className={s.skLine} style={{ width: "80%" }} />
          <div className={s.skLine} style={{ width: "62%" }} />
          <div className={s.skLine} style={{ width: "70%" }} />
          <div className={s.skBlock} style={{ height: "18%" }} />
        </div>
        <div className={s.lock}>
          <div className={s.lockIcon} aria-hidden>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
              <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
            </svg>
          </div>
          <span className={`${s.badge} mono`}>{t.privateBadge}</span>
          <h3 className={s.title}>{project.name}</h3>
          <p className={s.tagline}>{project.tagline}</p>
          <div className={s.chips}>
            {project.stack.map((t) => (
              <span key={t} className={s.chip}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={s.phone} style={style}>
      <StatusBar />
      <div className={s.glow} aria-hidden />
      <div className={s.body}>
        <span className={`${s.badge} mono`}>{project.category}</span>
        <img className={s.icon} src={project.icon} alt={t.iconAlt(project.name)} draggable={false} />
        <h3 className={s.title}>{project.name}</h3>
        <p className={s.tagline}>{project.tagline}</p>
        {project.rating ? (
          <p className={`${s.rating} mono`} aria-label={t.rating(project.rating)}>
            {"★".repeat(project.rating)}
            <span>{"★".repeat(5 - project.rating)}</span>
          </p>
        ) : null}
        <div className={s.chips}>
          {project.features.slice(0, 3).map((f) => (
            <span key={f} className={s.chip}>
              {f}
            </span>
          ))}
        </div>
      </div>
      <div className={s.dock}>
        {project.stores.ios && <span className="mono">App Store</span>}
        {project.stores.android && <span className="mono">Google Play</span>}
      </div>
      <div className={s.homeBar} aria-hidden />
    </article>
  );
}
