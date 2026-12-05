import { profile } from "@/content/profile";
import s from "./sections.module.css";

export default function Footer() {
  return (
    <footer id="contato" className={s.footer}>
      <div className="container">
        <div className={s.contactCard} data-build="img">
          <img src="/paulo-perfil.jpg" alt="Foto de Paulo Roberto Lopes" />
          <div>
            <b>{profile.name}</b>
            <span className="mono">{profile.role}</span>
          </div>
          <span className={s.onlineDot} aria-hidden />
        </div>
        <span className="eyebrow" data-build="text">07 · contato</span>
        <h2 className={s.footerTitle} data-build="text">
          Tem um app para tirar do papel?
          <br />
          <a href={`mailto:${profile.links.email}`}>Vamos conversar ↗</a>
        </h2>
        <div className={s.footerLinks} data-build="box">
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.lattes} target="_blank" rel="noreferrer">
            Currículo Lattes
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
