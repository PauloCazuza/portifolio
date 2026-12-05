"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import s from "./sections.module.css";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://backend-portiforio.vercel.app").replace(/\/$/, "");

type Msg = { role: "user" | "assistant"; content: string; sources?: { id: string; title: string }[] };

const suggestions = [
  "Quais apps o Paulo já publicou?",
  "Ele tem experiência com microsserviços?",
  "Quais bancos de dados ele usa?",
  "Como foi a carreira na Grendene?",
];

async function ask(message: string, history: Msg[]): Promise<Msg> {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      history: history.slice(-8).map(({ role, content }) => ({ role, content })),
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as { answer: string; sources?: Msg["sources"] };
  return { role: "assistant", content: data.answer, sources: data.sources };
}

export default function Chat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Oi! Sou o assistente do Paulo. Fui treinado com a carreira, os apps e a stack dele. Pergunte o que quiser — inclusive sobre os projetos privados (dentro do que dá pra contar 😉).",
    },
  ]);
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
      const reply = await ask(message, history);
      setMessages((m) => [...m, reply]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content: "Ops, não consegui falar com o servidor agora. Tente de novo em instantes ou mande um e-mail pro Paulo.",
        },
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
          <span className="eyebrow" data-build="text">05 · assistente com RAG</span>
          <h2 className="h2" data-build="text">
            Pergunte <em>qualquer coisa</em> sobre mim.
          </h2>
          <p className="lead" data-build="text">
            Um assistente de IA com RAG: cada pergunta busca os trechos mais relevantes da minha base de conhecimento
            (carreira, apps, stack, arquitetura) e só então gera a resposta. Ele cita as fontes usadas.
          </p>
          <div className={s.suggestions} data-build="box">
            {suggestions.map((q) => (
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
                <span className="mono">{loading ? "digitando…" : "online"}</span>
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
                <div className={`${s.bubble} ${s.typing}`} aria-label="digitando">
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
              placeholder="Mensagem"
              maxLength={500}
              aria-label="Sua pergunta"
            />
            <button type="submit" disabled={loading || !input.trim()} aria-label="Enviar">
              ↑
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
