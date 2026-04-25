import { useState, useEffect, useRef } from "react";

const PROJECTS = [
  {
    name: "Verso",
    num: "01",
    tag: "Real-time Collaboration",
    desc: "A collaborative document editor where multiple users write simultaneously with live presence and persistent state.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase",
      "Socket.io",
      "Tiptap",
      "Clerk",
      "Prisma",
    ],
  },
  {
    name: "OrbitNet",
    num: "02",
    tag: "AI Advisor",
    desc: "AI-powered internet plan advisor that analyses Nigerian ISP options and recommends the best fit based on usage patterns.",
    stack: ["React", "TypeScript", "Google Gemini API"],
  },
  {
    name: "StockSage",
    num: "03",
    tag: "AI · Finance",
    desc: "An AI stock advisor helping Nigerian retail investors cut through noise and validate investment decisions with a behavioral finance lens.",
    stack: ["React", "TypeScript", "Anthropic API"],
  },
];

const SKILLS = [
  {
    cat: "Frontend",
    items: ["React", "TypeScript", "Next.js 14", "Tailwind CSS", "Tiptap"],
  },
  {
    cat: "Backend & DB",
    items: ["Node.js", "Express", "MongoDB", "Supabase", "Prisma", "JWT"],
  },
  { cat: "Real-time & Auth", items: ["Socket.io", "Clerk", "REST APIs"] },
  {
    cat: "AI",
    items: [
      "Anthropic API",
      "Google Gemini API",
      "RAG Agents",
      "Multimodal AI",
    ],
  },
];

const CERTS = [
  {
    title: "Virtual Assistant Certification",
    issuer: "ALX Africa",
    year: "2026",
    link: "https://savanna.alxafrica.com/certificates/3ynT89EPXG",
  },
  {
    title: "RAG Agents with LLMs",
    issuer: "NVIDIA",
    year: "2026",
    link: "https://learn.nvidia.com/certificates?id=b7ugLAVdSL2VHajQzVw8Kg#",
  },
  {
    title: "Multimodal AI Agents",
    issuer: "NVIDIA",
    year: "2026",
    link: "https://learn.nvidia.com/certificates?id=h_viE2slRWSEigy3lpKF9A",
  },
];

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible] as const;
}

function Reveal({
  children,
  delay = 0,
  style = {},
}: {
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const copyEmail = () => {
    navigator.clipboard.writeText("alexomeili06@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const V = {
    bg: "#f7f5f0",
    bgCard: "#ffffff",
    text: "#1a1814",
    muted: "#9a958c",
    border: "#e8e4dc",
  };

  return (
    <div
      style={{
        background: V.bg,
        color: V.text,
        minHeight: "100vh",
        fontFamily: "'Outfit', sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Outfit:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { color: inherit; text-decoration: none; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #f7f5f0; }
        ::-webkit-scrollbar-thumb { background: #e8e4dc; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
        .nav-item {
          font-size: 12px; font-weight: 500; letter-spacing: 0.06em;
          text-transform: uppercase; color: #9a958c; cursor: pointer;
          transition: color 0.2s; background: none; border: none; font-family: 'Outfit', sans-serif;
        }
        .nav-item:hover { color: #1a1814; }
        .btn {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 500; letter-spacing: 0.04em;
          cursor: pointer; transition: all 0.2s; border-radius: 2px; font-family: 'Outfit', sans-serif;
        }
        .btn-solid { background: #1a1814; color: #f7f5f0; border: 1px solid #1a1814; padding: 11px 22px; }
        .btn-solid:hover { background: #2d5a3d; border-color: #2d5a3d; }
        .btn-outline { background: transparent; color: #1a1814; border: 1px solid #e8e4dc; padding: 11px 22px; }
        .btn-outline:hover { border-color: #1a1814; }
        .label { font-size: 10px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #9a958c; }
        .skill-chip {
          display: inline-block; padding: 5px 13px; border: 1px solid #e8e4dc;
          border-radius: 100px; font-size: 12px; font-weight: 400; color: #9a958c;
          margin: 3px; transition: all 0.2s; background: #ffffff;
        }
        .skill-chip:hover { border-color: #1a1814; color: #1a1814; }
        .cert-row { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid #e8e4dc; }
        .cert-row:first-of-type { border-top: 1px solid #e8e4dc; }
        .dot { width: 6px; height: 6px; border-radius: 50%; background: #3d6b4f; display: inline-block; animation: blink 2.4s ease-in-out infinite; }
        .project-row { padding: 36px 16px; margin: 0 -16px; border-bottom: 1px solid #e8e4dc; transition: background 0.2s; border-radius: 4px; }
        .project-row:first-of-type { border-top: 1px solid #e8e4dc; }
      `}</style>

      {/* NAV */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 48px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(247,245,240,0.94)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: `1px solid ${scrolled ? V.border : "transparent"}`,
          transition: "all 0.3s",
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant', serif",
            fontSize: "22px",
            fontWeight: 600,
            letterSpacing: "-0.01em",
          }}
        >
          Alexander Omeili
        </span>
        <nav style={{ display: "flex", gap: "32px" }}>
          {["about", "projects", "skills", "contact"].map((id) => (
            <button key={id} className="nav-item" onClick={() => scrollTo(id)}>
              {id}
            </button>
          ))}
        </nav>
        <a
          href="https://github.com/bogoszn"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline"
          style={{ padding: "7px 16px" }}
        >
          GitHub ↗
        </a>
      </header>

      {/* HERO */}
      <section
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "180px 48px 120px",
        }}
      >
        <div style={{ animation: "fadeUp 0.7s ease both" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "40px",
            }}
          >
            <span className="dot" />
            <span style={{ fontSize: "12px", color: V.muted }}>
              Available — Summer 2027 Internships & Freelance
            </span>
          </div>
        </div>

        <div style={{ animation: "fadeUp 0.7s ease 0.08s both" }}>
          <h1
            style={{
              fontFamily: "'Cormorant', serif",
              fontSize: "clamp(56px, 9vw, 108px)",
              fontWeight: 500,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              marginBottom: "48px",
              color: V.text,
            }}
          >
            Frontend
            <br />
            <em style={{ fontStyle: "italic", color: V.muted }}>engineer</em>
            <br />& AI builder.
          </h1>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "48px",
            animation: "fadeUp 0.7s ease 0.16s both",
          }}
        >
          <p
            style={{
              fontSize: "16px",
              lineHeight: 1.8,
              color: V.muted,
              fontWeight: 300,
              maxWidth: "380px",
            }}
          >
            CS student at the University of Nigeria, Nsukka. Building
            production-grade web apps and AI tools with React, TypeScript, and
            modern APIs.
          </p>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "12px" }}>
            <button
              onClick={() => scrollTo("projects")}
              className="btn btn-solid"
            >
              View work →
            </button>
            <a
              href="https://linkedin.com/in/alexander-omeili"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "64px",
            marginTop: "80px",
            paddingTop: "48px",
            borderTop: `1px solid ${V.border}`,
            animation: "fadeUp 0.7s ease 0.24s both",
          }}
        >
          {[
            ["3+", "Projects shipped"],
            ["300L", "CS @ UNN"],
            ["2026", "VA Certified"],
            ["Lagos", "Nigeria"],
          ].map(([val, label]) => (
            <div key={label}>
              <div
                style={{
                  fontFamily: "'Cormorant', serif",
                  fontSize: "32px",
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                }}
              >
                {val}
              </div>
              <div className="label" style={{ marginTop: "4px" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        style={{ maxWidth: "1080px", margin: "0 auto", padding: "100px 48px" }}
      >
        <Reveal>
          <span
            className="label"
            style={{ display: "block", marginBottom: "56px" }}
          >
            About
          </span>
        </Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
          }}
        >
          <Reveal delay={0.1}>
            <h2
              style={{
                fontFamily: "'Cormorant', serif",
                fontSize: "clamp(28px, 3.5vw, 42px)",
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
              }}
            >
              Building at the intersection of <em>frontend craft</em> and
              artificial intelligence.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.85,
                  color: V.muted,
                  fontWeight: 300,
                }}
              >
                I'm a 300-level CS student with a frontend development
                background in React and TypeScript, expanding into fullstack and
                AI-integrated development. I build things that solve real
                problems — especially in the Nigerian tech landscape.
              </p>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.85,
                  color: V.muted,
                  fontWeight: 300,
                }}
              >
                My current focus: securing a software engineering internship at
                a top international firm for Summer 2027 while shipping projects
                that compound my skills.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  marginTop: "8px",
                  flexWrap: "wrap",
                }}
              >
                {[
                  "React & TypeScript",
                  "AI APIs",
                  "Fullstack Dev",
                  "Lagos, NG",
                ].map((t) => (
                  <span key={t} className="skill-chip">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{ maxWidth: "1080px", margin: "0 auto", padding: "100px 48px" }}
      >
        <Reveal>
          <span
            className="label"
            style={{ display: "block", marginBottom: "56px" }}
          >
            Selected Work
          </span>
        </Reveal>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div
              className="project-row"
              onMouseEnter={() => setHoveredProject(p.name)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{
                background:
                  hoveredProject === p.name ? V.bgCard : "transparent",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "48px 1fr 24px",
                  gap: "32px",
                  alignItems: "start",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant', serif",
                    fontSize: "13px",
                    color: V.muted,
                    paddingTop: "6px",
                  }}
                >
                  {p.num}
                </span>
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "16px",
                      marginBottom: "12px",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Cormorant', serif",
                        fontSize: "clamp(24px, 3vw, 36px)",
                        fontWeight: 500,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {p.name}
                    </h3>
                    <span
                      style={{
                        fontSize: "11px",
                        color: V.muted,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      color: V.muted,
                      lineHeight: 1.7,
                      maxWidth: "520px",
                      fontWeight: 300,
                      marginBottom: "20px",
                    }}
                  >
                    {p.desc}
                  </p>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
                  >
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        style={{
                          fontSize: "11px",
                          color: V.muted,
                          padding: "3px 10px",
                          border: `1px solid ${V.border}`,
                          borderRadius: "100px",
                          background: V.bgCard,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "18px",
                    color: V.muted,
                    opacity: hoveredProject === p.name ? 1 : 0,
                    transition: "opacity 0.2s",
                    paddingTop: "4px",
                  }}
                >
                  ↗
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        style={{ maxWidth: "1080px", margin: "0 auto", padding: "100px 48px" }}
      >
        <Reveal>
          <span
            className="label"
            style={{ display: "block", marginBottom: "56px" }}
          >
            Skills & Stack
          </span>
        </Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "40px",
            marginBottom: "80px",
          }}
        >
          {SKILLS.map((s, i) => (
            <Reveal key={s.cat} delay={i * 0.07}>
              <p className="label" style={{ marginBottom: "16px" }}>
                {s.cat}
              </p>
              <div>
                {s.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.1}>
          <span
            className="label"
            style={{ display: "block", marginBottom: "24px" }}
          >
            Certifications
          </span>
        </Reveal>
        <div>
          {CERTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="cert-row" style={{ cursor: "pointer" }}>
                  <div>
                    <p
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
                        marginBottom: "3px",
                      }}
                    >
                      {c.title}
                    </p>
                    <p style={{ fontSize: "12px", color: V.muted }}>
                      {c.issuer}
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                    }}
                  >
                    <span style={{ fontSize: "12px", color: V.muted }}>
                      {c.year}
                    </span>
                    <span
                      style={{
                        fontSize: "11px",
                        padding: "3px 12px",
                        border: "1px solid #c6e0d0",
                        borderRadius: "100px",
                        color: "#3d6b4f",
                        background: "#f0f7f3",
                      }}
                    >
                      Verified ↗
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "100px 48px 140px",
        }}
      >
        <Reveal>
          <span
            className="label"
            style={{ display: "block", marginBottom: "56px" }}
          >
            Contact
          </span>
        </Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
        >
          <Reveal delay={0.1}>
            <h2
              style={{
                fontFamily: "'Cormorant', serif",
                fontSize: "clamp(32px, 4vw, 52px)",
                fontWeight: 500,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                marginBottom: "24px",
              }}
            >
              Let's build something
              <br />
              <em>worth remembering.</em>
            </h2>
            <p
              style={{
                fontSize: "14px",
                color: V.muted,
                lineHeight: 1.75,
                fontWeight: 300,
              }}
            >
              Open to internship opportunities, freelance contracts, and
              interesting collaborations. If you have something worthwhile —
              reach out.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              <button
                onClick={copyEmail}
                className="btn btn-solid"
                style={{
                  justifyContent: "space-between",
                  width: "100%",
                  padding: "16px 24px",
                }}
              >
                <span>{copied ? "Copied ✓" : "alexomeili06@gmail.com"}</span>
                <span>{copied ? "" : "→"}</span>
              </button>
              <a
                href="https://linkedin.com/in/alexander-omeili"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{
                  justifyContent: "space-between",
                  width: "100%",
                  padding: "16px 24px",
                }}
              >
                <span>LinkedIn</span>
                <span>↗</span>
              </a>
              <a
                href="https://github.com/bogoszn"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                style={{
                  justifyContent: "space-between",
                  width: "100%",
                  padding: "16px 24px",
                }}
              >
                <span>GitHub</span>
                <span>↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: `1px solid ${V.border}`,
          padding: "28px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1080px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            fontFamily: "'Cormorant', serif",
            fontSize: "16px",
            fontWeight: 500,
          }}
        >
          Alexander Omeili
        </span>
        <span style={{ fontSize: "11px", color: V.muted }}>
          © 2026 · Lagos, Nigeria
        </span>
        <span style={{ fontSize: "11px", color: V.muted }}>300L CS · UNN</span>
      </footer>
    </div>
  );
}
