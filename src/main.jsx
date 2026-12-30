import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Copy,
  Check,
  Terminal,
  Cpu,
  Database,
  Code2,
  ExternalLink,
  FileDown,
  Activity,
  ShieldCheck,
  BrainCircuit,
  Layers3,
} from "lucide-react";
import "./style.css";

const projects = [
  {
    n: "01",
    type: "BACKEND ENGINEERING",
    title: "Stock Market & Portfolio Management System",
    intro:
      "A financial application built around user portfolios, stock transactions and secure account workflows.",
    stack: ["Java 17", "Spring Boot", "Spring Data JPA", "MySQL", "REST APIs"],
    details: [
      "Designed separate User and Admin roles with backend workflows for portfolio management and stock transactions.",
      "Integrated Alpha Vantage market data and Razorpay wallet recharge through REST APIs.",
      "Implemented OTP-based email verification and session management.",
      "Designed relational tables for balances, transactions and platform fees; added in-memory caching to reduce repeated external API requests.",
    ],
    signal: "API integration · Authentication · Relational data",
    icon: Database,
    link: "https://github.com/pruthwik-EN",
  },
  {
    n: "02",
    type: "APPLIED AI · TOOL USE",
    title: "Python AI Chat Agent",
    intro:
      "A conversational agent that can search for information, stream sourced answers and remember previous conversations.",
    stack: ["Python", "Gemini API", "Google Search", "SQLite", "unittest"],
    details: [
      "Connected Gemini to Google Search as a tool and streamed responses with source references.",
      "Implemented persistent SQLite memory that survives restarts, with recent-message retrieval and keyword search across older conversations.",
      "Wrote 10 passing tests: 6 for memory persistence and retrieval, and 4 for response generation, streaming, sources and error handling.",
    ],
    signal: "Tool calling · Persistent memory · 10 passing tests",
    icon: BrainCircuit,
    link: "https://github.com/pruthwik-EN/chat-agent",
  },
  {
    n: "03",
    type: "WEB3 · SECURITY SYSTEMS",
    title: "Liquidity-Aware DeFi Price Oracle",
    intro:
      "A validation layer designed to detect suspicious market conditions before publishing prices to a smart contract.",
    stack: ["Node.js", "Solidity", "Hardhat", "ethers.js", "MongoDB", "React"],
    details: [
      "Collected ETH/USD prices from Binance, Coinbase, Kraken and a simulated Uniswap source every 30 seconds.",
      "Flagged data older than 60 seconds as stale and scored manipulation risk before publishing validated prices to Ethereum Sepolia.",
      "Implemented Accept / Downweight / Reject decisions, weighted consensus pricing and a circuit breaker.",
      "Passed 35/35 contract tests; added a deviation override after identifying a price-only attack missed by an earlier test.",
    ],
    signal: "Multi-source validation · Risk scoring · 35/35 tests",
    icon: ShieldCheck,
    link: "https://github.com/pruthwik-EN",
  },
  {
    n: "04",
    type: "MACHINE LEARNING · EXPLAINABILITY",
    title: "Explainable Chest X-Ray Pneumonia Detection",
    intro:
      "A ResNet-18 transfer-learning experiment with patient-level data separation and visual error analysis.",
    stack: ["Python", "PyTorch", "ResNet-18", "scikit-learn", "Grad-CAM"],
    details: [
      "Trained on 5,856 pediatric chest X-rays and split data by patient ID, with automated leakage checks.",
      "Reached 0.996 AUROC, 96.3% sensitivity and 97.3% specificity on 878 held-out images.",
      "Reviewed 30 misclassified images with Grad-CAM and documented the training configuration and limitations.",
    ],
    signal: "Patient-level split · Model evaluation · Explainable AI",
    icon: Activity,
    link: "https://github.com/pruthwik-EN/cxr-pneumonia-xai",
  },
];

const skills = [
  ["LANGUAGES", ["Java", "Python", "C", "C++", "SQL", "JavaScript"]],
  [
    "BACKEND & APIs",
    [
      "Spring Boot",
      "Spring Data JPA",
      "REST APIs",
      "Node.js",
      "API integration",
      "Authentication",
    ],
  ],
  [
    "DATA & STORAGE",
    ["MySQL", "MongoDB", "SQLite", "Relational schema design"],
  ],
  [
    "AI & DATA SCIENCE",
    ["Gemini API", "PyTorch", "scikit-learn", "pandas", "Grad-CAM"],
  ],
  [
    "ENGINEERING PRACTICE",
    [
      "OOP",
      "Data Structures & Algorithms",
      "Unit testing",
      "Debugging",
      "Technical documentation",
      "Git",
      "GitHub",
    ],
  ],
  ["ADDITIONAL", ["React", "Solidity", "Hardhat", "ethers.js"]],
];

function App() {
  const [active, setActive] = useState("");
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(-1);

  useEffect(() => {
    const nodes = [...document.querySelectorAll("[data-reveal]")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );

    nodes.forEach((n) => io.observe(n));

    const onScroll = () => {
      let current = "";
      ["work", "stack", "about", "contact"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 180) current = id;
      });
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("pruthwik617@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const closeMenu = () => setMenu(false);

  return (
    <>
      <div className="noise" />
      <div className="scanline" />

      <header className="nav shell">
        <a className="brand" href="#top" aria-label="Pruthwik home">
          <span className="brand-mark">
            P<span>.</span>
          </span>
          <span className="brand-label">
            PRUTHWIK E N <small>SOFTWARE DEVELOPER</small>
          </span>
        </a>

        <nav className={menu ? "nav-links open" : "nav-links"}>
          {[
            ["work", "Work"],
            ["stack", "Stack"],
            ["about", "About"],
            ["contact", "Contact"],
          ].map(([id, label]) => (
            <a
              key={id}
              className={active === id ? "selected" : ""}
              href={"#" + id}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <a
            className="nav-resume"
            href="/Pruthwik_E_N_Resume_Software_Developer.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero shell">
          <div className="hero-left">
            <div className="eyebrow">
              <span className="pulse" /> OPEN TO SOFTWARE ENGINEERING
              INTERNSHIPS & ENTRY-LEVEL ROLES
              <span className="eyebrow-index">/ 2027</span>
            </div>

            <h1>
              Building
              <br />
              <em>with intent.</em>
            </h1>

            <p className="hero-copy">
              I'm <strong>Pruthwik</strong> — an Information Science
              undergraduate who builds backend applications, AI-powered tools
              and systems that put reliability first.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#work">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="mailto:pruthwik617@gmail.com">
                Let's talk <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <b>01</b> JAVA & PYTHON
              </span>
              <span>
                <b>02</b> BACKEND SYSTEMS
              </span>
              <span>
                <b>03</b> APPLIED AI
              </span>
            </div>
          </div>

          <div
            className="hero-art"
            aria-label="Decorative abstract engineering visualization"
          >
            <div className="art-top">
              <span>FIG. 001 / SYSTEMS IN MOTION</span>
              <span>13:37:∞</span>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="core">
              <div className="core-inner">
                <span className="core-p">P</span>
                <span className="core-dot" />
              </div>
            </div>
            <div className="node node-a">
              <i />
              API LAYER
            </div>
            <div className="node node-b">
              <i />
              DATA FLOW
            </div>
            <div className="node node-c">
              <i />
              LOGIC CORE
            </div>
            <div className="art-coord">
              12° 36' N<br />
              75° 15' E
            </div>
            <div className="art-bottom">
              <span>THINK → BUILD → VERIFY</span>
              <span className="art-bars">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>

          <div className="hero-index">
            PORTFOLIO <span>—</span> 2026 / 27
          </div>
        </section>

        <section className="ticker" aria-label="Areas of focus">
          <div className="ticker-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <React.Fragment key={i}>
                {[
                  "ENGINEERING MINDSET",
                  "JAVA",
                  "PYTHON",
                  "BACKEND SYSTEMS",
                  "APPLIED AI",
                  "DATA & APIs",
                  "CONTINUOUS LEARNING",
                ].map((x) => (
                  <span key={x + i}>
                    {x}
                    <b>✳</b>
                  </span>
                ))}
              </React.Fragment>
            ))}
          </div>
        </section>

        <section className="section shell" id="work">
          <div className="section-head" data-reveal>
            <div>
              <div className="kicker">01 / SELECTED WORK</div>
              <h2>
                Proof over
                <br />
                <em>promises.</em>
              </h2>
            </div>
            <p className="section-note">
              A selection of things I've designed, built, tested and learned
              from. Each project is a closer look at the engineering decisions
              behind the result.
            </p>
          </div>

          <div className="project-list">
            {projects.map((p, i) => {
              const Icon = p.icon;
              return (
                <article
                  className={"project " + (expanded === i ? "expanded" : "")}
                  key={p.n}
                >
                  <button
                    className="project-main"
                    onClick={() => setExpanded(expanded === i ? -1 : i)}
                    aria-expanded={expanded === i}
                  >
                    <span className="project-no">{p.n}</span>
                    <span className="project-icon">
                      <Icon size={22} />
                    </span>
                    <span className="project-title-wrap">
                      <span className="project-type">{p.type}</span>
                      <span className="project-title">{p.title}</span>
                      <span className="project-intro">{p.intro}</span>
                    </span>
                    <span className="project-open">
                      {expanded === i ? "−" : "+"}
                    </span>
                  </button>

                  <div className="project-details">
                    <div className="detail-inner">
                      <div className="detail-label">ENGINEERING NOTES</div>
                      <ul>
                        {p.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      <div className="detail-foot">
                        <div>
                          <span className="detail-label">TECHNOLOGY</span>
                          <div className="tags">
                            {p.stack.map((s) => (
                              <span key={s}>{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="detail-proof">{p.signal}</div>
                      </div>
                      <a
                        className="inline-link"
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Explore repository <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="stack-section" id="stack">
          <div className="shell section">
            <div className="section-head" data-reveal>
              <div>
                <div className="kicker">02 / TOOLKIT</div>
                <h2>
                  The tools.
                  <br />
                  <em>The thinking.</em>
                </h2>
              </div>
              <p className="section-note">
                Technologies I've used in projects and coursework. I focus on
                understanding how the pieces work together—not collecting
                badges.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map(([group, items], i) => (
                <div className="skill-group" key={group} data-reveal>
                  <div className="skill-num">0{i + 1}</div>
                  <div className="skill-name">{group}</div>
                  <div className="skill-items">
                    {items.map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="principle-strip" data-reveal>
              <div className="principle-icon">
                <Terminal size={20} />
              </div>
              <p>
                <span>MY DEFAULT MODE</span> Understand the problem. Make the
                smallest sound solution. Test the edge cases. Explain the
                trade-offs.
              </p>
              <div className="principle-code">{`{ build: true, verify: true }`}</div>
            </div>
          </div>
        </section>

        <section className="section shell about-section" id="about">
          <div className="section-head" data-reveal>
            <div>
              <div className="kicker">03 / THE PERSON BEHIND THE CODE</div>
              <h2>
                Curious by
                <br />
                <em>construction.</em>
              </h2>
            </div>
            <p className="section-note">
              I'm early in my engineering career, and I like work that rewards
              curiosity, careful thinking and the patience to get the details
              right.
            </p>
          </div>

          <div className="about-grid" data-reveal>
            <div className="about-copy">
              <p className="about-lead">
                I enjoy turning ambiguous problems into systems that are
                understandable, testable and useful.
              </p>
              <p>
                My project work spans backend development, conversational AI,
                DeFi data validation and explainable machine learning. Across
                them, I keep coming back to the same questions: what can fail,
                how do we know, and how can we make the behaviour clearer?
              </p>
              <p>
                I'm currently completing my B.E. in Information Science and
                Engineering at Mangalore Institute of Technology and Engineering
                (MITE), with an expected graduation in 2027.
              </p>
              <a
                className="inline-link"
                href="https://github.com/pruthwik-EN"
                target="_blank"
                rel="noreferrer"
              >
                More on GitHub <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="timeline">
              <div className="timeline-line" />
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">2023 — 2027 (EXPECTED)</div>
                <h3>B.E. Information Science & Engineering</h3>
                <p>Mangalore Institute of Technology and Engineering · VTU</p>
                <span className="timeline-chip">CGPA 6.14 / 10</span>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">CERTIFICATIONS</div>
                <h3>Learning beyond the syllabus</h3>
                <p>
                  Python for Data Science, AI & Development — IBM / Coursera
                  <br />
                  Introduction to Soft Computing — NPTEL
                  <br />
                  Python Course for Beginners — Scaler Topics
                  <br />
                  Frontend Web Developer — Infosys Springboard
                </p>
              </div>
              <div className="timeline-item">
                <span className="timeline-dot" />
                <div className="timeline-date">TRAINING</div>
                <h3>Java Full Stack Development</h3>
                <p>
                  Self-study and continued practice in Java programming, backend
                  development and database concepts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="shell contact-inner" data-reveal>
            <div className="kicker">04 / START A CONVERSATION</div>
            <h2>
              Have a problem
              <br />
              worth <em>solving?</em>
            </h2>
            <p>
              I'm looking for opportunities to contribute, learn from
              experienced engineers and ship meaningful software.
            </p>

            <div className="contact-actions">
              <a className="button primary" href="mailto:pruthwik617@gmail.com">
                Get in touch <ArrowUpRight size={17} />
              </a>
              <button className="button secondary" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>

            <div className="contact-bottom">
              <a href="mailto:pruthwik617@gmail.com">
                <Mail size={15} /> pruthwik617@gmail.com
              </a>
              <span>THIRTHAHALLI, KARNATAKA, INDIA</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <a className="brand" href="#top">
          <span className="brand-mark">
            P<span>.</span>
          </span>
          <span className="brand-label">
            PRUTHWIK E N <small>SOFTWARE DEVELOPER</small>
          </span>
        </a>
        <span className="footer-note">
          DESIGNED WITH INTENT. BUILT WITH CURIOSITY.
        </span>
        <div className="socials">
          <a
            href="https://github.com/pruthwik-EN"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href="https://linkedin.com/in/pruthwik-e-n-link617"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a href="mailto:pruthwik617@gmail.com" aria-label="Email">
            <Mail size={17} />
          </a>
        </div>
        <span className="copyright">© 2026 / 27 · BUILT BY PRUTHWIK</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
