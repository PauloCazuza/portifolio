import { skillGroups } from "@/content/profile";
import s from "./sections.module.css";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="container">
        <span className="eyebrow" data-build="text">03 · stack</span>
        <h2 className="h2" data-build="text">
          Do app à base de dados. <em>Ponta a ponta.</em>
        </h2>
        <p className="lead" data-build="text">
          O que aparece nas lojas é só a parte visível. A maior parte do meu trabalho está em repositórios privados
          de empresas e clientes — APIs, integrações, bancos de dados e arquitetura que não posso mostrar, mas que
          posso explicar.
        </p>

        <div className={s.widgets}>
          {skillGroups.map((g) => (
            <article key={g.title} className={s.widget} data-build="box">
              <header>
                <span className={s.widgetIcon} aria-hidden>
                  {g.icon}
                </span>
                <h3>{g.title}</h3>
              </header>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className={`${s.widget} ${s.widgetPrivate}`} data-build="box">
            <header>
              <span className={s.widgetIcon} aria-hidden>
                🔒
              </span>
              <h3>Projetos privados</h3>
            </header>
            <p>
              Sistemas corporativos, microsserviços e monolitos para empresas, sob contrato de confidencialidade. Sem
              prints, mas com muita história técnica para contar.
            </p>
            <a href="#chat" className="mono">
              pergunte ao assistente →
            </a>
          </article>
        </div>

        <div className={s.archRow}>
          <div className={s.arch} data-build="box">
            <p className="mono">arquitetura/microsserviços</p>
            <div className={s.archDiagram} aria-hidden>
              <span>app</span>
              <i />
              <span>gateway</span>
              <i />
              <div className={s.archNodes}>
                <span>auth</span>
                <span>pedidos</span>
                <span>notificações</span>
              </div>
            </div>
            <p className={s.archText}>Serviços independentes, deploy isolado, banco por contexto e mensageria.</p>
          </div>
          <div className={s.arch} data-build="box">
            <p className="mono">arquitetura/monolito</p>
            <div className={s.archDiagram} aria-hidden>
              <span>app</span>
              <i />
              <div className={s.archMono}>
                <span>módulo A</span>
                <span>módulo B</span>
                <span>módulo C</span>
              </div>
            </div>
            <p className={s.archText}>Um deploy só, módulos bem definidos. Simples de operar quando o time é pequeno.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
