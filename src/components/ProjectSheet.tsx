"use client";

import type { Project } from "@/content/profile";
import { useEffect, useRef } from "react";
import s from "./ProjectSheet.module.css";

export default function ProjectSheet({ project, onClose }: { project: Project | null; onClose: () => void }) {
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
        <button ref={closeRef} className={s.close} onClick={onClose} aria-label="Fechar">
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
              {project.kind === "public" ? `publicado · ${project.category}` : `privado · ${project.category}`}
            </span>
            <h3 id="sheet-title" className={s.title}>
              {project.name}
            </h3>
            <p className={s.tagline}>{project.tagline}</p>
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
                Ver na App Store ↗
              </a>
            )}
            {project.stores.android && (
              <a className="btn btn-ghost" href={project.stores.android} target="_blank" rel="noreferrer">
                Ver no Google Play ↗
              </a>
            )}
          </div>
        ) : (
          <div className={s.nda}>
            <p>
              Este projeto é protegido por contrato de confidencialidade, então código e telas não podem ser
              mostrados. Posso contar sobre a arquitetura, os desafios e as decisões técnicas numa conversa.
            </p>
            <a className="btn btn-ghost" href="#chat" onClick={onClose}>
              Perguntar ao assistente →
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
