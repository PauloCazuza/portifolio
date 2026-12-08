"use client";

import type { Project } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { useEffect, useRef } from "react";
import s from "./ProjectSheet.module.css";

export default function ProjectSheet({
  project,
  lang,
  onClose,
}: {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}) {
  const t = getDict(lang).sheet;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;
  const style = { "--accent-card": project.accent } as React.CSSProperties;

  return (
    <div className={s.backdrop} onClick={onClose}>
      <div
        className={s.sheet}
        style={style}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={s.grabber} aria-hidden />
        <button ref={closeRef} className={s.close} onClick={onClose} aria-label={t.close}>
          ✕
        </button>

        <div className={s.head}>
          {project.kind === "public" ? (
            <img src={project.icon} alt="" className={s.icon} />
          ) : (
            <div className={`${s.icon} ${s.lockIcon}`} aria-hidden>
              🔒
            </div>
          )}
          <div>
            <span className={`${s.kind} mono`}>
              {project.kind === "public" ? `${t.published} · ${project.category}` : `${t.private} · ${project.category}`}
            </span>
            <h3 id="sheet-title" className={s.title}>
              {project.name}
            </h3>
            <p className={s.tagline}>{project.tagline}</p>
            {project.kind === "public" && (
              <p className={`${s.publisher} mono`}>
                {t.by} {project.publisher}
              </p>
            )}
          </div>
        </div>

        <p className={s.desc}>{project.description}</p>

        <div className={s.chips}>
          {(project.kind === "public" ? project.features : project.stack).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>

        {project.kind === "public" ? (
          <div className={s.actions}>
            {project.stores.ios && (
              <a className="btn btn-primary" href={project.stores.ios} target="_blank" rel="noreferrer">
                {t.appStore}
              </a>
            )}
            {project.stores.android && (
              <a className="btn btn-ghost" href={project.stores.android} target="_blank" rel="noreferrer">
                {t.play}
              </a>
            )}
          </div>
        ) : (
          <div className={s.nda}>
            <p>{t.nda}</p>
            <a className="btn btn-ghost" href="#chat" onClick={onClose}>
              {t.askAssistant}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
