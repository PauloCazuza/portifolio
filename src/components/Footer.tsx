import { getContent } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import s from "./sections.module.css";

export default function Footer({ lang }: { lang: Lang }) {
  const dict = getDict(lang);
  const t = dict.footer;
  const { profile } = getContent(lang);
  return (
    <footer id="contato" className={s.footer}>
      <div className="container">
        <div className={s.contactCard} data-build="img">
          <img src="/paulo-perfil.jpg" alt={dict.meta.photoAlt} />
          <div>
            <b>{profile.name}</b>
            <span className="mono">{profile.role}</span>
          </div>
          <span className={s.onlineDot} aria-hidden />
        </div>
        <span className="eyebrow" data-build="text">{t.eyebrow}</span>
        <h2 className={s.footerTitle} data-build="text">
          {t.title}
          <br />
          <a href={`mailto:${profile.links.email}`}>{t.cta}</a>
        </h2>
        <div className={s.footerLinks} data-build="box">
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.lattes} target="_blank" rel="noreferrer">
            {t.lattes}
          </a>
          <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
        </div>
        <p className={`${s.copy} mono`}>
          © {new Date().getFullYear()} {profile.name} · pauloroberto.cloud
        </p>
      </div>
    </footer>
  );
}
