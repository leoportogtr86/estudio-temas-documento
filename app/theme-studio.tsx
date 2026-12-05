"use client";

import { useEffect, useMemo, useState } from "react";

type Family = "Todos" | "Institucional" | "Editorial" | "Expressivo";

type Theme = {
  id: string;
  name: string;
  eyebrow: string;
  family: Exclude<Family, "Todos">;
  description: string;
  colors: string[];
  dark?: boolean;
};

const themes: Theme[] = [
  { id: "brasil-civico", name: "Brasil Cívico", eyebrow: "Gov-inspired 01", family: "Institucional", description: "Clareza pública, azul soberano e amarelo como sinal de ação.", colors: ["#1351B4", "#FFCD07", "#EAF2FF"] },
  { id: "servico-claro", name: "Serviço Claro", eyebrow: "Gov-inspired 02", family: "Institucional", description: "Uma leitura leve, acessível e direta para serviços essenciais.", colors: ["#071D41", "#168821", "#F0F7F4"] },
  { id: "azul-federal", name: "Azul Federal", eyebrow: "Gov-inspired 03", family: "Institucional", description: "Rigor institucional com uma presença contemporânea e sólida.", colors: ["#0C326F", "#2E70D1", "#E7F0FF"] },
  { id: "amazonia-publica", name: "Amazônia Pública", eyebrow: "Gov-inspired 04", family: "Institucional", description: "Verdes brasileiros e calor natural para políticas territoriais.", colors: ["#115C36", "#DDAA01", "#E9F5EE"] },
  { id: "atlantico", name: "Atlântico", eyebrow: "Editorial 01", family: "Editorial", description: "Azul profundo, serifas e ritmo editorial para textos densos.", colors: ["#0B2F4F", "#3FA7D6", "#F2EFE9"] },
  { id: "caderno", name: "Caderno Moderno", eyebrow: "Editorial 02", family: "Editorial", description: "Papel, tinta e anotações para documentos mais próximos e humanos.", colors: ["#1C1A17", "#D35F3B", "#F5F0E5"] },
  { id: "aurora", name: "Aurora", eyebrow: "Expressivo 01", family: "Expressivo", description: "Gradientes suaves e energia otimista para projetos de inovação.", colors: ["#6D3BF5", "#FF7A59", "#FFF3E8"] },
  { id: "cobalto", name: "Noite Cobalto", eyebrow: "Expressivo 02", family: "Expressivo", description: "Alto contraste e atmosfera digital para uma leitura imersiva.", colors: ["#0A1028", "#6C8CFF", "#DDFE73"], dark: true },
  { id: "terracota", name: "Terracota", eyebrow: "Editorial 03", family: "Editorial", description: "Uma voz cultural, acolhedora e marcante, sem perder legibilidade.", colors: ["#7C2D22", "#DB8E63", "#F8EBDD"] },
  { id: "neo-brasil", name: "Neo Brasil", eyebrow: "Expressivo 03", family: "Expressivo", description: "Formas gráficas e cores vivas para documentos que pedem atitude.", colors: ["#161616", "#00BFA6", "#FF4D7D"] },
];

const families: Family[] = ["Todos", "Institucional", "Editorial", "Expressivo"];

export function ThemeStudio() {
  const [active, setActive] = useState("brasil-civico");
  const [family, setFamily] = useState<Family>("Todos");
  const [panelOpen, setPanelOpen] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem("doc-theme");
    if (saved && themes.some((theme) => theme.id === saved)) setActive(saved);
  }, []);

  const current = themes.find((theme) => theme.id === active) ?? themes[0];
  const visibleThemes = useMemo(
    () => themes.filter((theme) => family === "Todos" || theme.family === family),
    [family],
  );

  function selectTheme(theme: Theme) {
    setActive(theme.id);
    window.localStorage.setItem("doc-theme", theme.id);
  }

  return (
    <main className="studio" data-theme={active}>
      <header className="topbar">
        <a className="brand" href="#conteudo" aria-label="Ir para o documento">
          <span className="brand-mark">D</span>
          <span><b>Documento</b><small>Estúdio visual</small></span>
        </a>
        <div className="document-name">
          <span className="status-dot" />
          Guia de Serviços Digitais
          <span className="saved">Salvo agora</span>
        </div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Compartilhar documento">↗</button>
          <button className="theme-trigger" onClick={() => setPanelOpen((value) => !value)} aria-expanded={panelOpen}>
            <span className="trigger-swatches" aria-hidden="true">
              {current.colors.slice(0, 3).map((color) => <i key={color} style={{ background: color }} />)}
            </span>
            Temas <span aria-hidden="true">⌄</span>
          </button>
          <span className="avatar" aria-label="Perfil de Marina">MP</span>
        </div>
      </header>

      <section className="workspace">
        <nav className="rail" aria-label="Ferramentas do documento">
          <button className="rail-button active" aria-label="Documento">▤</button>
          <button className="rail-button" aria-label="Comentários">◌</button>
          <button className="rail-button" aria-label="Histórico">↶</button>
          <div className="rail-spacer" />
          <button className="rail-button" aria-label="Ajuda">?</button>
        </nav>

        <div className="canvas-wrap" id="conteudo">
          <article className="document" aria-live="polite">
            <div className="doc-accent" />
            <div className="doc-meta"><span>Governo digital</span><span>Atualizado em agosto de 2026</span></div>
            <h1>Serviços públicos<br />mais simples para todos.</h1>
            <p className="lead">Um guia prático para desenhar jornadas digitais acessíveis, seguras e centradas nas pessoas.</p>
            <div className="doc-actions">
              <button>Começar leitura <span>→</span></button>
              <a href="#principios">Ver princípios</a>
            </div>
            <div className="chapter-rule"><span>01</span><i /></div>
            <section className="doc-section" id="principios">
              <div>
                <p className="kicker">Princípio fundamental</p>
                <h2>O serviço começa pela necessidade de quem usa.</h2>
              </div>
              <p>Antes da tecnologia, existe uma pessoa tentando resolver algo importante. Linguagem clara, caminhos curtos e inclusão devem orientar cada decisão.</p>
            </section>
            <div className="metrics">
              <div><b>89%</b><span>dos serviços avaliados<br />com linguagem simples</span></div>
              <div><b>24h</b><span>para concluir as jornadas<br />mais acessadas</span></div>
              <div><b>4,8</b><span>nota média de satisfação<br />das pessoas usuárias</span></div>
            </div>
            <aside className="quote"><span>“</span><p>Digitalizar não é apenas levar um formulário para a tela. É redesenhar a experiência inteira.</p></aside>
          </article>
          <div className="page-count">Página 1 de 12 · 100%</div>
        </div>

        <aside className={`theme-panel ${panelOpen ? "open" : ""}`} aria-label="Seletor de temas visuais">
          <div className="panel-heading">
            <div><p>Personalização</p><h2>Escolha um tema</h2></div>
            <button onClick={() => setPanelOpen(false)} aria-label="Fechar seletor">×</button>
          </div>
          <p className="panel-intro">Mude a personalidade do documento sem alterar seu conteúdo.</p>
          <div className="family-tabs" role="tablist" aria-label="Filtrar temas">
            {families.map((item) => (
              <button key={item} role="tab" aria-selected={family === item} onClick={() => setFamily(item)}>{item}</button>
            ))}
          </div>
          <div className="theme-list">
            {visibleThemes.map((theme) => (
              <button className={`theme-card ${theme.id === active ? "selected" : ""}`} key={theme.id} onClick={() => selectTheme(theme)} aria-pressed={theme.id === active}>
                <span className={`theme-preview ${theme.dark ? "dark" : ""}`} style={{ "--p1": theme.colors[0], "--p2": theme.colors[1], "--p3": theme.colors[2] } as React.CSSProperties}>
                  <i className="mini-top" /><i className="mini-title" /><i className="mini-line one" /><i className="mini-line two" /><i className="mini-button" />
                </span>
                <span className="theme-info"><small>{theme.eyebrow}</small><b>{theme.name}</b><em>{theme.description}</em><span className="swatches">{theme.colors.map((color) => <i key={color} style={{ background: color }} />)}</span></span>
                <span className="check" aria-hidden="true">✓</span>
              </button>
            ))}
          </div>
          <div className="panel-footer"><span>{visibleThemes.length} temas</span><span>Aplicação instantânea</span></div>
        </aside>
      </section>
    </main>
  );
}
