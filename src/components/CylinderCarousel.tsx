"use client";

import { getContent, type Project } from "@/content/profile";
import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectSheet from "./ProjectSheet";
import s from "./CylinderCarousel.module.css";

const TILT_X = 9; // inclinação do cilindro (graus)
const TILT_Z = -3;
const DRAG_SPEED = 0.22; // graus por pixel arrastado
const FRICTION = 0.93;
const SMOOTH = 0.12;
const CARD_W = 240; // largura de layout do card; o tamanho visual vem da escala `k`

/** Normaliza um ângulo para o intervalo [-180, 180). */
const wrap = (a: number) => ((((a + 180) % 360) + 360) % 360) - 180;

export default function CylinderCarousel({ lang }: { lang: Lang }) {
  const t = getDict(lang).apps;
  const sheetT = getDict(lang).sheet;
  const { projects } = getContent(lang);
  const n = projects.length;
  const step = 360 / n;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cylinderRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // estado mutável do motor de animação (fora do React para rodar a 60fps)
  const motion = useRef({
    scrollRot: 0,
    dragRot: 0,
    current: 0,
    velocity: 0,
    dragging: false,
    lastX: 0,
    moved: 0,
    lastInteraction: 0,
    radius: 420,
    k: 1,
  });

  const [front, setFront] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const frontRef = useRef(0);

  // raio responsivo: largura do card / tan(passo/2) com folga
  useEffect(() => {
    const stage = stageRef.current;
    const cyl = cylinderRef.current;
    if (!stage || !cyl) return;
    const measure = () => {
      // o card da frente (escala 1.16) precisa caber na altura do palco
      const h = stage.clientHeight;
      const maxByHeight = (h * 0.84) / 1.16 / 2.02;
      const maxByWidth = window.innerWidth * (window.innerWidth < 720 ? 0.52 : 0.24);
      const w = Math.round(Math.max(140, Math.min(290, maxByHeight, maxByWidth)));
      motion.current.k = w / CARD_W;
      motion.current.radius = Math.round((w / 2 / Math.tan(Math.PI / n)) * (window.innerWidth < 720 ? 1.25 : 1.55));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [n]);


  // loop de render
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    // fatores calibrados para 60fps, corrigidos pelo tempo real do frame
    const ease = (f: number, k: number) => 1 - Math.pow(1 - f, k);
    const tick = () => {
      const m = motion.current;
      const now = performance.now();
      const k = Math.min(4, (now - last) / 16.67);
      last = now;

      if (!m.dragging) {
        if (Math.abs(m.velocity) > 0.01) {
          m.dragRot += m.velocity * k;
          m.velocity *= Math.pow(FRICTION, k);
          m.lastInteraction = now;
        } else if (now - m.lastInteraction > 180) {
          // encaixa no card mais próximo quando tudo para
          const total = m.scrollRot + m.dragRot;
          const snapped = Math.round(total / step) * step;
          m.dragRot += (snapped - total) * ease(0.08, k);
        }
      }

      const target = m.scrollRot + m.dragRot;
      m.current += (target - m.current) * ease(SMOOTH, k);

      const R = m.radius;
      if (cylinderRef.current) {
        cylinderRef.current.style.transform = `translateZ(${-R}px) rotateX(${-TILT_X}deg) rotateZ(${TILT_Z}deg) rotateY(${m.current}deg)`;
      }

      let best = 0;
      let bestDist = Infinity;
      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const rel = wrap(i * step + m.current);
        const d = Math.abs(rel);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
        const t = Math.min(1, d / step); // 0 no centro, 1 a um passo de distância
        const scale = m.k * (1 + 0.16 * (1 - t));
        const blur = Math.min(5, (d / step) * 1.6);
        const fade = 1 - Math.min(0.55, (d / 180) * 0.8);
        el.style.transform = `rotateY(${i * step}deg) translateZ(${R}px) scale(${scale.toFixed(3)})`;
        el.style.filter = `blur(${blur.toFixed(2)}px)`;
        el.style.opacity = fade.toFixed(3);
        el.style.zIndex = String(Math.round(200 - d));
        el.dataset.front = d < step / 2 ? "true" : "false";
      }

      if (best !== frontRef.current) {
        frontRef.current = best;
        setFront(best);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, step]);

  // arrasto (mouse e toque)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const m = motion.current;

    let startX = 0;
    let startY = 0;
    let intent: "none" | "x" | "y" = "none";

    const down = (e: PointerEvent) => {
      m.dragging = true;
      m.lastX = startX = e.clientX;
      startY = e.clientY;
      intent = "none";
      m.moved = 0;
      m.velocity = 0;
    };
    const move = (e: PointerEvent) => {
      if (!m.dragging) return;
      // decide a intenção do gesto: só gira se o movimento for horizontal
      if (intent === "none") {
        const ax = Math.abs(e.clientX - startX);
        const ay = Math.abs(e.clientY - startY);
        if (ax < 6 && ay < 6) return;
        intent = ax > ay ? "x" : "y";
        if (intent === "x") stage.setPointerCapture(e.pointerId);
      }
      if (intent !== "x") return;
      const dx = e.clientX - m.lastX;
      m.lastX = e.clientX;
      m.moved += Math.abs(dx);
      const delta = dx * DRAG_SPEED;
      m.dragRot += delta;
      m.velocity = Math.max(-6, Math.min(6, delta)); // evita giros exagerados num arrasto brusco
      m.lastInteraction = performance.now();
    };
    const up = (e: PointerEvent) => {
      m.dragging = false;
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    };

    // trackpad / mouse com rolagem horizontal (ou Shift + roda)
    const wheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (!dx) return; // rolagem vertical segue a página normalmente
      e.preventDefault();
      m.velocity = 0;
      m.dragRot -= dx * 0.12;
      m.lastInteraction = performance.now();
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("wheel", wheel, { passive: false });
    return () => {
      stage.removeEventListener("wheel", wheel);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
    };
  }, []);

  /** Gira o cilindro até deixar o card `i` de frente. */
  const goTo = useCallback(
    (i: number) => {
      const m = motion.current;
      const total = m.scrollRot + m.dragRot;
      const delta = wrap(-i * step - total);
      m.velocity = 0;
      m.dragRot += delta;
      m.lastInteraction = performance.now();
    },
    [step],
  );

  const onCardClick = (i: number) => {
    if (motion.current.moved > 6) return; // foi arrasto, não clique
    if (i === frontRef.current) setOpen(projects[i]);
    else goTo(i);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo((frontRef.current + 1) % n);
    else if (e.key === "ArrowLeft") goTo((frontRef.current - 1 + n) % n);
    else if (e.key === "Enter") setOpen(projects[frontRef.current]);
    else return;
    e.preventDefault();
  };

  const current = projects[front];
  const publicCount = projects.filter((p) => p.kind === "public").length;

  return (
    <section id="apps" ref={sectionRef} className={s.section}>
      <div className={s.frame}>
        <header className={`container ${s.header}`}>
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="h2">
              {t.title(publicCount)} <em>{t.titleEm}</em>
            </h2>
          </div>
          <p className={s.hint + " mono"}>
            <span>{t.hintDrag}</span> {t.hintOr} <span>{t.hintSwipe}</span> {t.hintEnd}
          </p>
        </header>

        <div
          ref={stageRef}
          className={s.stage}
          tabIndex={0}
          role="listbox"
          aria-label={t.carouselLabel}
          aria-activedescendant={`card-${current.id}`}
          onKeyDown={onKey}
        >
          <div ref={cylinderRef} className={s.cylinder}>
            {projects.map((p, i) => (
              <div
                key={p.id}
                id={`card-${p.id}`}
                role="option"
                aria-selected={i === front}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={s.slot}
                style={{ "--glow": `${p.accent}55` } as React.CSSProperties}
                onClick={() => onCardClick(i)}
              >
                <ProjectCard project={p} lang={lang} />
              </div>
            ))}
          </div>
          <div className={s.floor} aria-hidden />
        </div>

        <footer className={`container ${s.hud}`}>
          <div className={s.counter + " mono"}>
            <b>{String(front + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
          </div>
          <div className={s.hudInfo} aria-live="polite">
            <span className={s.hudKind + " mono"} data-kind={current.kind}>
              {current.kind === "public" ? `● ${sheetT.published}` : `🔒 ${t.privateBadge}`}
            </span>
            <strong>{current.name}</strong>
          </div>
          <div className={s.dots}>
            {projects.map((p, i) => (
              <button
                key={p.id}
                aria-label={t.goTo(p.name)}
                className={s.dot}
                data-active={i === front}
                data-kind={p.kind}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </footer>
      </div>

      <ProjectSheet project={open} lang={lang} onClose={() => setOpen(null)} />
    </section>
  );
}
