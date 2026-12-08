"use client";

import type { Lang } from "@/i18n/config";
import { getDict } from "@/i18n/ui";
import { FormEvent, useEffect, useRef, useState } from "react";
import s from "./sections.module.css";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://backend-portiforio.vercel.app").replace(/\/$/, "");

type Msg = { role: "user" | "assistant"; content: string; sources?: { id: string; title: string }[] };

async function ask(message: string, history: Msg[], lang: Lang): Promise<Msg> {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      lang,
      history: history.slice(-8).map(({ role, content }) => ({ role, content })),
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as { answer: string; sources?: Msg["sources"] };
  return { role: "assistant", content: data.answer, sources: data.sources };
}

export default function Chat({ lang }: { lang: Lang }) {
  const t = getDict(lang).chat;
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: t.greeting }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || loading) return;
    const history = messages.slice(1);
    setMessages((m) => [...m, { role: "user", content: message }]);
    setInput("");
    setLoading(true);
    try {
      const reply = await ask(message, history, lang);
      setMessages((m) => [...m, reply]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: t.error },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <section id="chat" className="section">
      <div className={`container ${s.chatGrid}`}>
        <div>
          <span className="eyebrow" data-build="text">{t.eyebrow}</span>
          <h2 className="h2" data-build="text">
            {t.title} <em>{t.titleEm}</em> {t.titleEnd}
          </h2>
          <p className="lead" data-build="text">
            {t.lead}
          </p>
          <div className={s.suggestions} data-build="box">
            {t.suggestions.map((q) => (
              <button key={q} className="chip" onClick={() => send(q)} disabled={loading}>
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className={s.chatPhone} data-build="img">
          <div className={s.chatHeader}>
            <span className={s.heroIsland} />
            <div className={s.chatContact}>
              <img src="/paulo-perfil.jpg" alt="" />
              <div>
                <b>Paulo · IA</b>
                <span className="mono">{loading ? t.typing : t.online}</span>
              </div>
            </div>
          </div>

          <div ref={listRef} className={s.chatList} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={s.bubbleRow} data-role={m.role}>
                <div className={s.bubble}>
                  {m.content}
                  {m.sources && m.sources.length > 0 && (
                    <div className={s.sources}>
                      {m.sources.map((src) => (
                        <span key={src.id} className="mono">
                          #{src.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className={s.bubbleRow} data-role="assistant">
                <div className={`${s.bubble} ${s.typing}`} aria-label={t.typing}>
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            )}
          </div>

          <form className={s.chatForm} onSubmit={onSubmit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              maxLength={500}
              aria-label={t.inputLabel}
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label={t.send}>
              ↑
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
