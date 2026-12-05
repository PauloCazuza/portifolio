"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef } from "react";
import s from "./BuildSwarm.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * "Agentic build": quando a seção entra na tela, um time de cursores aparece e
 * constrói o conteúdo — desenha as caixas, digita os textos e solta as imagens.
 *
 * Marque os elementos dentro da seção com:
 *   data-build="box"  → o cursor desenha o retângulo e a caixa aparece
 *   data-build="text" → o cursor digita o texto
 *   data-build="img"  → o cursor carrega o elemento e solta no lugar
 */

type Crew = { name: string; color: string };

const DEFAULT_CREW: Crew[] = [
  { name: "Paulo", color: "#4a7d00" },
  { name: "UI", color: "#7c5cff" },
  { name: "API", color: "#ff5c8a" },
  { name: "QA", color: "#1a8cff" },
];

type Saved = { el: HTMLElement; kind: string; nodes?: { node: Text; text: string }[] };

function textNodes(el: HTMLElement) {
  const out: { node: Text; text: string }[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = n as Text;
    if (t.data.trim()) out.push({ node: t, text: t.data });
  }
  return out;
}

function makeCursor(layer: HTMLElement, crew: Crew) {
  const el = document.createElement("div");
  el.className = s.cursor;
  el.style.setProperty("--c", crew.color);
  el.innerHTML = `
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 2.5 20 11l-7.2 1.6L9.4 20 4 2.5z" fill="${crew.color}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>
    <span>${crew.name}</span>`;
  layer.appendChild(el);
  return el;
}

export default function BuildSwarm({ children, crew = DEFAULT_CREW }: { children: React.ReactNode; crew?: Crew[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const layer = layerRef.current;
    if (!root || !layer) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // se a página já carregou com a seção na tela, não esconde nada
    if (root.getBoundingClientRect().top < window.innerHeight * 0.75) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-build]"));
    if (!targets.length) return;

    const saved: Saved[] = targets.map((el) => {
      const kind = el.dataset.build ?? "box";
      if (kind === "text") {
        // trava a altura para o layout não pular enquanto o texto é digitado
        gsap.set(el, { minHeight: el.getBoundingClientRect().height });
        const nodes = textNodes(el);
        nodes.forEach((n) => (n.node.data = ""));
        return { el, kind, nodes };
      }
      gsap.set(el, { autoAlpha: 0 });
      return { el, kind };
    });

    const restore = () => {
      saved.forEach(({ el, kind, nodes }) => {
        if (kind === "text") {
          nodes?.forEach((n) => (n.node.data = n.text));
          gsap.set(el, { clearProps: "minHeight" });
        }
        else gsap.set(el, { clearProps: "opacity,visibility,transform" });
      });
      layer.innerHTML = "";
    };

    let tl: gsap.core.Timeline | null = null;
    let started = false;
    let safety = 0;

    const build = () => {
      if (started) return;
      started = true;
      const W = root.getBoundingClientRect().width;
      const pos = (el: HTMLElement) => {
        const box = root.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height };
      };

      const team = crew.slice(0, Math.min(crew.length, saved.length));
      const cursors = team.map((c, i) => {
        const el = makeCursor(layer, c);
        const fromLeft = i % 2 === 0;
        gsap.set(el, { x: fromLeft ? -60 : W + 60, y: 40 + i * 70, autoAlpha: 0 });
        return el;
      });

      tl = gsap.timeline({ onComplete: restore });

      team.forEach((_, ci) => {
        const cursor = cursors[ci];
        const sub = gsap.timeline();
        sub.to(cursor, { autoAlpha: 1, duration: 0.2 });

        saved.forEach((t, ti) => {
          if (ti % team.length !== ci) return;
          const P = () => pos(t.el);

          if (t.kind === "text") {
            const nodes = t.nodes ?? [];
            const total = nodes.reduce((sum, n) => sum + n.text.length, 0);
            const dur = Math.min(1.1, Math.max(0.3, total * 0.016));
            const counter = { n: 0 };
            sub.to(cursor, { x: () => P().x, y: () => P().y + Math.min(P().h, 40) * 0.6, duration: 0.45, ease: "power2.inOut" });
            sub.to(counter, {
              n: total,
              duration: dur,
              ease: "none",
              onUpdate: () => {
                let left = Math.round(counter.n);
                for (const nd of nodes) {
                  const take = Math.min(left, nd.text.length);
                  nd.node.data = nd.text.slice(0, take);
                  left -= take;
                }
              },
            });
            sub.to(cursor, { x: () => P().x + Math.min(P().w, 480), duration: dur, ease: "none" }, "<");
          } else if (t.kind === "img") {
            sub.to(cursor, { x: () => P().x + P().w / 2, y: () => P().y - 30, duration: 0.45, ease: "power2.inOut" });
            sub.fromTo(
              t.el,
              { autoAlpha: 0, y: -70, rotation: -4, scale: 0.92 },
              { autoAlpha: 1, y: -50, duration: 0.15 },
            );
            sub.to(t.el, { y: 0, rotation: 0, scale: 1, duration: 0.55, ease: "back.out(1.6)" });
            sub.to(cursor, { y: () => P().y + Math.min(P().h / 2, 160), duration: 0.55, ease: "back.out(1.6)" }, "<");
          } else {
            const draft = document.createElement("div");
            draft.className = s.draft;
            draft.style.setProperty("--c", team[ci].color);
            layer.appendChild(draft);
            gsap.set(draft, { width: 0, height: 0, autoAlpha: 0 });
            sub.to(cursor, { x: () => P().x, y: () => P().y, duration: 0.4, ease: "power2.inOut" });
            sub.set(draft, { x: () => P().x, y: () => P().y, autoAlpha: 1 });
            sub.to(draft, { width: () => P().w, height: () => P().h, duration: 0.35, ease: "power2.out" });
            sub.to(cursor, { x: () => P().x + P().w, y: () => P().y + P().h, duration: 0.35, ease: "power2.out" }, "<");
            sub.fromTo(t.el, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.25 });
            sub.to(draft, { autoAlpha: 0, duration: 0.25 }, "<");
          }
        });

        // missão cumprida: o cursor sai de cena
        sub.to(cursor, {
          x: ci % 2 === 0 ? -80 : W + 80,
          y: `-=${60 + ci * 20}`,
          autoAlpha: 0,
          duration: 0.5,
          ease: "power2.in",
        });
        tl!.add(sub, ci * 0.12);
      });

      // Garantia pelo relógio real: se o navegador estiver lento (aba em segundo
      // plano, máquina travando), o GSAP desacelera a animação. Passado o tempo
      // previsto, a obra é concluída de uma vez para o conteúdo nunca sumir.
      safety = window.setTimeout(() => tl?.progress(1), (tl.duration() + 1.5) * 1000);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: root, start: "top 72%", once: true, onEnter: build });
      // se a pessoa rolar rápido e sair da seção, termina a obra depressa
      ScrollTrigger.create({
        trigger: root,
        start: "top 72%",
        end: "bottom top",
        onLeave: () => tl?.timeScale(6),
        onLeaveBack: () => tl?.timeScale(6),
      });
    }, root);

    // Rede de segurança: se a altura da página mudar depois que as posições do
    // ScrollTrigger foram calculadas, o gatilho pode nunca disparar e a seção
    // ficaria invisível. O IntersectionObserver não depende dessas posições.
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          build();
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
      tl?.kill();
      ctx.revert();
      restore();
    };
  }, [crew]);

  return (
    <div ref={rootRef} className={s.root}>
      {children}
      <div ref={layerRef} className={s.layer} aria-hidden />
    </div>
  );
}
