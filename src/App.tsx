import { useEffect, useState } from "react";
import { ColorWaveText } from "./components/ColorWaveText";
import {
  ABOUT_TABS,
  PROJECTS,
  QUALIFICATIONS,
  TESTIMONIALS,
  UI_TEXT,
} from "./data/portfolioData";
import { Language, Theme } from "./types";

type QualTabKey = keyof typeof QUALIFICATIONS;

// Resolve caminhos de arquivos na pasta public/ tanto local quanto no GitHub Pages
const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    return (localStorage.getItem("theme") as Theme) || "dark";
  });
  const [lang, setLang] = useState<Language>("pt");
  const [langOpen, setLangOpen] = useState(false);

  const [activeAboutId, setActiveAboutId] = useState(ABOUT_TABS[0].id);
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);
  const [activeQualTab, setActiveQualTab] =
    useState<QualTabKey>("participacoes");
  const [activeTestTab, setActiveTestTab] = useState<"colleague" | "student">(
    "colleague"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const t = UI_TEXT[lang];
  const currentAbout =
    ABOUT_TABS.find((tab) => tab.id === activeAboutId) ?? ABOUT_TABS[0];
  const currentProject =
    PROJECTS.find((p) => p.id === activeProjectId) ?? PROJECTS[0];
  const filteredTestimonials = TESTIMONIALS.filter(
    (item) => item.category === activeTestTab
  );

  return (
    <>
      <header>
        <div className="container">
          <nav>
            <a href="#" className="brand">
              <img src={withBase("favicon.png")} alt="Logo João Martins" />
              JoaoMartins-tech
            </a>

            <div className="nav-right">
              <div className="nav-links">
                <a href="#sobre">{t.nav.about}</a>
                <a href="#projetos">{t.nav.projects}</a>
                <a href="#qualificacoes">{t.nav.qualifications}</a>
                <a href="#recomendacoes">{t.nav.testimonials}</a>
                <a href="#contato">{t.nav.contact}</a>
              </div>

              <div className="icon-controls">
                <button
                  className="circle-btn"
                  aria-label="Selecionar idioma"
                  onClick={() => setLangOpen((prev) => !prev)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
                  </svg>
                </button>

                {langOpen && (
                  <div className="lang-menu">
                    {(["pt", "en", "es"] as Language[]).map((code) => (
                      <button
                        key={code}
                        className={lang === code ? "active" : ""}
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                      >
                        {code === "pt"
                          ? "Português"
                          : code === "en"
                          ? "English"
                          : "Español"}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  className="circle-btn"
                  aria-label="Alternar tema"
                  onClick={() =>
                    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
                  }
                >
                  {theme === "dark" ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="section-band hero">
          <div className="container hero-grid">
            <div>
              <div className="section-tag" style={{ marginBottom: 14 }}>
                — {t.heroTag}
              </div>
              <ColorWaveText
                text={`${t.heroNameFirst} ${t.heroNameLast}`}
                theme={theme}
              />
              <ColorWaveText
                text={t.heroRole}
                theme={theme}
                as="p"
                className="hero-role"
              />
              <p className="hero-desc">{t.heroSub}</p>
              <div className="hero-actions">
                <a href="#projetos" className="pill-btn">
                  {t.heroBtn}
                </a>
                <a
                  href="https://drive.google.com/file/d/1hAEAHXGLd6PQLyIqG-cQIqqsUjS3ewOa/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn-outline"
                >
                  {t.heroBtnSec}
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <div className="hero-photo-backdrop" />
              <div className="hero-photo-frame">
                <img src={withBase("joao-hero.jpg")} alt="João Martins" />
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="section-band alt about-section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-tag about-tag">— {t.aboutTag}</div>
                <h2 className="section-title about-serif">{t.aboutTitle}</h2>
              </div>
              <ColorWaveText
                text={t.aboutHint}
                theme={theme}
                as="p"
                className="section-hint"
              />
            </div>

            <div className="tab-row">
              {ABOUT_TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab-btn about-tab-btn ${
                    activeAboutId === tab.id ? "active" : ""
                  }`}
                  onClick={() => setActiveAboutId(tab.id)}
                >
                  <span className="tab-dot" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="feature-card about-card">
              <h3 className="about-serif">{currentAbout.title}</h3>
              {currentAbout.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <hr />
              <div className="tags">
                {currentAbout.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="section-band">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-tag">{t.projectsTag}</div>
                <h2 className="section-title">{t.projectsTitle}</h2>
              </div>
              <ColorWaveText
                text={t.projectsHint}
                theme={theme}
                as="p"
                className="section-hint"
              />
            </div>

            <div className="carousel-track">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  className={`carousel-item ${
                    activeProjectId === project.id ? "active" : ""
                  }`}
                  onClick={() => setActiveProjectId(project.id)}
                >
                  <span className="status-badge">{project.status}</span>
                  <h4>{project.title}</h4>
                  <p>{project.shortDesc}</p>
                </button>
              ))}
            </div>

            <div className="feature-card project-detail-grid">
              <div>
                <span className="status-badge" style={{ marginBottom: 10 }}>
                  {currentProject.status}
                </span>
                <h3>{currentProject.title}</h3>
                <p>{currentProject.fullDesc}</p>
                <ul className="highlight-list">
                  {currentProject.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tags">
                  {currentProject.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-visual">
                {currentProject.image ? (
                  <img
                    src={withBase(currentProject.image)}
                    alt={currentProject.title}
                  />
                ) : (
                  <span>
                    Espaço reservado para foto ou diagrama de{" "}
                    <strong>{currentProject.title}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="qualificacoes" className="section-band alt">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-tag">{t.qualTag}</div>
                <h2 className="section-title">{t.qualTitle}</h2>
              </div>
              <ColorWaveText
                text={t.qualHint}
                theme={theme}
                as="p"
                className="section-hint"
              />
            </div>

            <div className="tab-row">
              {(
                [
                  "participacoes",
                  "certificados",
                  "voluntariado",
                  "palestras",
                ] as QualTabKey[]
              ).map((key) => (
                <button
                  key={key}
                  className={`tab-btn ${
                    activeQualTab === key ? "active" : ""
                  }`}
                  onClick={() => setActiveQualTab(key)}
                >
                  {t.qualTabs[key]}
                </button>
              ))}
            </div>

            <div className="cards-grid">
              {QUALIFICATIONS[activeQualTab].map((item) => (
                <div key={item.title} className="info-card">
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <span className="year-label">{item.year}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="recomendacoes" className="section-band">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-tag">{t.testTag}</div>
                <h2 className="section-title">{t.testTitle}</h2>
              </div>
              <ColorWaveText
                text={t.testHint}
                theme={theme}
                as="p"
                className="section-hint"
              />
            </div>

            <div className="tab-row">
              <button
                className={`tab-btn ${
                  activeTestTab === "colleague" ? "active" : ""
                }`}
                onClick={() => setActiveTestTab("colleague")}
              >
                {t.testTabs.colleague}
              </button>
              <button
                className={`tab-btn ${
                  activeTestTab === "student" ? "active" : ""
                }`}
                onClick={() => setActiveTestTab("student")}
              >
                {t.testTabs.student}
              </button>
            </div>

            <div className="cards-grid">
              {filteredTestimonials.map((item) => (
                <div key={item.author} className="info-card">
                  <p>“{item.quote}”</p>
                  <div className="quote-author">
                    <span className="avatar-circle">{item.initials}</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{item.author}</div>
                      <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contato">
        <div className="container">
          <div className="footer-cta">
            <div>
              <div className="footer-name">João Martins</div>
              <div className="footer-role">Desenvolvedor Full Stack &amp; Dados</div>
            </div>

            <div className="social-row">
              <a
                href="https://github.com/JoaoMartins-tech"
                target="_blank"
                rel="noreferrer"
                className="circle-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/joão-martins-/"
                target="_blank"
                rel="noreferrer"
                className="circle-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.82-2.06 3.75-2.06 4.01 0 4.75 2.64 4.75 6.07V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/joao_martiins4/"
                target="_blank"
                rel="noreferrer"
                className="circle-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSepdKSo390EDfGZ2a8DlSacAnf0FjOtP5QcWmQLdJb1x7ASgg/viewform"
                target="_blank"
                rel="noreferrer"
                className="circle-btn"
                aria-label="Formulário de Contato"
                title="Formulário de Contato"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>Feito com React, TypeScript e Vite</p>
            <p>Copyright © 2026 João Martins</p>
          </div>
        </div>
      </footer>
    </>
  );
}