import { useState, useEffect, useRef } from "react";

const TYPING_STRINGS = [
  "Full-Stack Web Developer",
  "Open Source Contributor",
  "GSoC 2026 Applicant @ Zulip",
  "Cybersecurity Enthusiast",
  "B.Tech CS @ AKTU",
];

function useTypingEffect(strings, speed = 60, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx];
    let timeout;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % strings.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, idx, strings, speed, pause]);

  return display;
}
const skills = [
  { name: "Python", level: 85, color: "#3b82f6" },
  { name: "JavaScript", level: 80, color: "#f59e0b" },
  { name: "React", level: 75, color: "#06b6d4" },
  { name: "Node.js", level: 72, color: "#22c55e" },
  { name: "Django", level: 68, color: "#10b981" },
  { name: "HTML/CSS", level: 88, color: "#f97316" },
  { name: "Git", level: 78, color: "#a855f7" },
  { name: "DSA", level: 70, color: "#ec4899" },
];

const projects = [
  {
    title: "Zulip Integration Modernization",
    tag: "GSoC 2026",
    desc: "Removing EOL integrations (Codeship), expanding pytest test suites, improving webhook error handling and type annotations across the Zulip open-source codebase.",
    tech: ["Python", "Django", "pytest", "JSON"],
    color: "#3b82f6",
    icon: "🔗",
    link: "https://github.com/hamzahasan-dev",
  },
  {
    title: "HACK IITK Cybersecurity Challenge",
    tag: "Hackathon",
    desc: "Participated in IIT Kanpur's Cybersecurity Solution Track hackathon (April 2026), building security-focused solutions under the C3iHub initiative.",
    tech: ["Cybersecurity", "Problem Solving", "Teamwork"],
    color: "#ef4444",
    icon: "🛡️",
    link: "#certificates",
  },
  {
    title: "Full-Stack Web Applications",
    tag: "Personal",
    desc: "Built multiple full-stack apps spanning REST APIs, React frontends, and Node/Django backends — focusing on clean UI and robust server logic.",
    tech: ["React", "Node.js", "Python", "HTML/CSS"],
    color: "#22c55e",
    icon: "⚡",
    link: "https://github.com/hamzahasan-dev",
  },
];

const timeline = [
  {
    year: "2026",
    title: "GSoC 2026 Applicant",
    org: "Zulip Open Source",
    desc: "Proposed Integration Modernization & Test Coverage project. Found Codeship EOL issue via deep codebase study. Engaged with mentors on chat.zulip.org.",
    color: "#3b82f6",
  },
  {
    year: "Apr 2026",
    title: "HACK IITK Participant",
    org: "IIT Kanpur — C3iHub",
    desc: "Competed in the Cybersecurity Challenge Hackathon, Cybersecurity Solution Track, 9th–10th April 2026.",
    color: "#ef4444",
  },
  {
    year: "2024–Present",
    title: "B.Tech Computer Science",
    org: "Dr. A.P.J. Abdul Kalam Technical University",
    desc: "3rd Year CS student. Coursework: DSA, Web Dev, DBMS, Python. Actively building projects and contributing to open source.",
    color: "#a855f7",
  },
];function SkillBar({ name, level, color, delay }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: "14px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#cbd5e1" }}>
          {name}
        </span>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: color }}>
          {level}%
        </span>
      </div>
      <div style={{
        height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "3px", overflow: "hidden"
      }}>
        <div style={{
          height: "100%",
          width: animated ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}aa, ${color})`,
          borderRadius: "3px",
          transition: `width 1.2s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          boxShadow: `0 0 10px ${color}66`,
        }} />
      </div>
    </div>
  );
}

function CertificateCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      id="certificates"
      onClick={() => setFlipped((f) => !f)}
      style={{
        cursor: "pointer",
        perspective: "1000px",
        width: "100%",
        maxWidth: "480px",
        margin: "0 auto",
        height: "320px",
      }}
    >
      <div style={{
        position: "relative",
        width: "100%",
        height: "100%",
        transformStyle: "preserve-3d",
        transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        transition: "transform 0.7s cubic-bezier(0.4,0,0.2,1)",
      }}>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
          border: "1px solid rgba(239,68,68,0.4)",
          borderRadius: "16px",
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 40px rgba(239,68,68,0.15), inset 0 0 60px rgba(239,68,68,0.03)",
        }}>
          <div style={{
            fontSize: "11px", letterSpacing: "4px", color: "#ef4444", marginBottom: "16px",
            fontFamily: "'JetBrains Mono', monospace", textTransform: "uppercase",
          }}>
            ◆ C3iHub · IIT Kanpur ◆
          </div>
          <div style={{
            fontSize: "28px", fontFamily: "'Playfair Display', serif",
            fontWeight: "700", color: "#fff", marginBottom: "8px", textAlign: "center",
            textShadow: "0 0 30px rgba(239,68,68,0.5)",
          }}>
            HACK IITK 2026
          </div>
          <div style={{
            fontSize: "12px", letterSpacing: "3px", color: "#94a3b8",
            fontFamily: "'JetBrains Mono', monospace", marginBottom: "20px",
          }}>
            CYBERSECURITY CHALLENGE HACKATHON
          </div>
          <div style={{
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: "8px", padding: "10px 24px", marginBottom: "16px",
          }}>
            <div style={{
              fontSize: "13px", color: "#94a3b8", fontFamily: "'JetBrains Mono', monospace",
              marginBottom: "4px", textAlign: "center",
            }}>Certificate of Participation</div>
            <div style={{
              fontSize: "20px", fontFamily: "'Playfair Display', serif",
              color: "#ef4444", textAlign: "center", fontWeight: "600",
            }}>Hamza Hasan</div>
          </div>
          <div style={{
            fontSize: "11px", color: "#64748b", fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: "1px",
          }}>9th – 10th April 2026</div>
          <div style={{
            position: "absolute", bottom: "16px",
            fontSize: "10px", color: "#475569", fontFamily: "'JetBrains Mono', monospace",
          }}>
            tap to flip ↺
          </div>
        </div>
        <div style={{
          position: "absolute", inset: 0, backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          background: "linear-gradient(135deg, #0f172a 0%, #1a0a0a 100%)",
          border: "1px solid rgba(239,68,68,0.3)",
          borderRadius: "16px",
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "14px",
        }}>
          <div style={{
            fontSize: "11px", letterSpacing: "3px", color: "#ef4444",
            fontFamily: "'JetBrains Mono', monospace",
          }}>// ACHIEVEMENT DETAILS</div>
          {[
            { label: "Event", value: "HACK IITK 2026" },
            { label: "Track", value: "Cybersecurity Solution Track" },
            { label: "Date", value: "April 9–10, 2026" },
            { label: "Host", value: "C3iHub, IIT Kanpur" },
            { label: "Program Director", value: "Prof. Somitra Sanadhya" },
            { label: "CEO", value: "Dr. Tanima Hajra" },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: "11px",
                color: "#475569", minWidth: "130px",
              }}>{label}:</span>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: "12px",
                color: "#e2e8f0",
              }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );function Nav({ active, setActive }) {
  const links = ["home", "about", "experience", "projects", "skills", "contact"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "rgba(2,6,23,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      padding: "0 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "56px",
    }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "15px", color: "#3b82f6", fontWeight: "700", letterSpacing: "2px",
      }}>
        HH<span style={{ color: "#64748b" }}>.dev</span>
      </div>
      <div style={{ display: "flex", gap: "4px" }}>
        {links.map((l) => (
          <button
            key={l}
            onClick={() => {
              setActive(l);
              document.getElementById(l)?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              background: active === l ? "rgba(59,130,246,0.15)" : "transparent",
              border: active === l ? "1px solid rgba(59,130,246,0.4)" : "1px solid transparent",
              color: active === l ? "#3b82f6" : "#64748b",
              padding: "4px 10px",
              borderRadius: "6px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px",
              cursor: "pointer",
              textTransform: "uppercase",
              letterSpacing: "1px",
              transition: "all 0.2s",
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </nav>
  );
}export default function Portfolio() {
  const typed = useTypingEffect(TYPING_STRINGS);
  const [active, setActive] = useState("home");
  const [termLines, setTermLines] = useState([]);

  useEffect(() => {
    const lines = [
      { text: "$ whoami", delay: 300, color: "#22c55e" },
      { text: "hamza_hasan — CS Student & Developer", delay: 800, color: "#e2e8f0" },
      { text: "$ cat skills.txt", delay: 1400, color: "#22c55e" },
      { text: "Python · JavaScript · React · Node.js · Django · Git", delay: 1900, color: "#e2e8f0" },
      { text: "$ git log --oneline", delay: 2500, color: "#22c55e" },
      { text: "a3f92b1 Studying Zulip webhook integrations", delay: 3000, color: "#e2e8f0" },
      { text: "d4c821e Found Codeship EOL issue in integrations.py", delay: 3500, color: "#e2e8f0" },
      { text: "f01e3a9 Joined chat.zulip.org — discussing with mentors", delay: 4000, color: "#e2e8f0" },
      { text: "$ status", delay: 4600, color: "#22c55e" },
      { text: "✓ Open to work · GSoC 2026 applicant · Available IST (UTC+5:30)", delay: 5100, color: "#3b82f6" },
    ];
    lines.forEach(({ text, delay, color }) => {
      setTimeout(() => setTermLines((prev) => [...prev, { text, color }]), delay);
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "experience", "projects", "skills", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom > 100) { setActive(id); break; }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const section = (id, children, style = {}) => (
    <section id={id} style={{
      minHeight: "100vh", padding: "100px 24px 60px",
      maxWidth: "900px", margin: "0 auto", ...style,
    }}>
      {children}
    </section>
  );

  const sectionHeader = (label, title) => (
    <div style={{ marginBottom: "48px" }}>
      <div style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "12px", color: "#3b82f6", letterSpacing: "3px",
        marginBottom: "10px",
      }}>// {label}</div>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(28px, 5vw, 42px)",
        color: "#f1f5f9", fontWeight: "700", margin: 0,
        lineHeight: 1.1,
      }}>{title}</h2>
      <div style={{
        marginTop: "16px", height: "2px", width: "60px",
        background: "linear-gradient(90deg, #3b82f6, transparent)",
      }} />
    </div>
  );return (
    <div style={{
      background: "#020617",
      minHeight: "100vh",
      color: "#e2e8f0",
      fontFamily: "'Inter', sans-serif",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Playfair+Display:wght@400;600;700;900&family=Inter:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #020617; }
        ::-webkit-scrollbar-thumb { background: #1e40af; border-radius: 2px; }
        @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 20px rgba(59,130,246,0.3); } 50% { box-shadow: 0 0 40px rgba(59,130,246,0.6); } }
        .card-hover { transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s; }
        .card-hover:hover { transform: translateY(-4px); }
      `}</style>

      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50,
        background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 2px)",
      }} />
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
      }} />

      <Nav active={active} setActive={setActive} />

      {section("home", (
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", minHeight: "90vh" }}>
          <div style={{ animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.1s" }}>
            <div style={{
              display: "inline-block",
              background: "rgba(59,130,246,0.1)",
              border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: "20px",
              padding: "4px 16px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px", color: "#3b82f6",
              marginBottom: "24px",
              letterSpacing: "2px",
            }}>
              ● AVAILABLE FOR GSOC 2026 & INTERNSHIPS
            </div>
          </div>
          <div style={{ animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.25s" }}>
            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(42px, 8vw, 80px)",
              fontWeight: "900",
              color: "#f1f5f9",
              lineHeight: 1.0,
              marginBottom: "8px",
            }}>
              Hamza<br />
              <span style={{
                WebkitTextStroke: "1px rgba(59,130,246,0.5)",
                color: "transparent",
              }}>Hasan</span>
            </h1>
          </div>
          <div style={{ animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.4s" }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(14px, 2.5vw, 20px)",
              color: "#3b82f6",
              marginTop: "16px",
              height: "30px",
            }}>
              {typed}
              <span style={{ animation: "blink 1s infinite", color: "#3b82f6" }}>▋</span>
            </div>
          </div>
          <div style={{ animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.55s" }}>
            <p style={{
              color: "#64748b", fontSize: "16px", lineHeight: "1.7",
              maxWidth: "520px", marginTop: "24px",
            }}>
              B.Tech CS student at AKTU · Building full-stack web applications · Contributing to open source · Exploring cybersecurity.
            </p>
          </div>
          <div style={{
            animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.7s",
            display: "flex", gap: "12px", marginTop: "36px", flexWrap: "wrap",
          }}>
            {[
              { label: "View Projects", href: "#projects", primary: true },
              { label: "GitHub", href: "https://github.com/hamzahasan-dev", primary: false },
              { label: "LinkedIn", href: "https://linkedin.com/in/hamza-hasan-8bb056394", primary: false },
            ].map(({ label, href, primary }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : "_self"}
                onClick={href.startsWith("#") ? (e) => {
                  e.preventDefault();
                  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                } : undefined}
                style={{
                  display: "inline-block",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "13px",
                  fontWeight: "600",
                  letterSpacing: "1px",
                  textDecoration: "none",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  ...(primary ? {
                    background: "#3b82f6",
                    color: "#fff",
                    border: "1px solid #3b82f6",
                    animation: "pulse-glow 2s infinite",
                  } : {
                    background: "transparent",
                    color: "#94a3b8",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }),
                }}
              >{label}</a>
            ))}
          </div>
          <div style={{
            animation: "fadeUp 0.8s ease forwards", opacity: 0, animationDelay: "0.9s",
            marginTop: "48px",
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "12px",
            padding: "20px 24px",
            maxWidth: "580px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "13px",
          }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              {["#ef4444","#f59e0b","#22c55e"].map((c) => (
                <div key={c} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c }} />
              ))}
              <span style={{ marginLeft: "8px", color: "#475569", fontSize: "11px" }}>terminal — hamza@dev</span>
            </div>
            {termLines.map((line, i) => (
              <div key={i} style={{ color: line.color, lineHeight: "1.8", fontSize: "12px" }}>
                {line.text}
              </div>
            ))}
            {termLines.length < 10 && (
              <span style={{ animation: "blink 1s infinite", color: "#22c55e" }}>▋</span>
            )}
          </div>
        </div>
      ), { minHeight: "100vh" })}{section("about", (
        <>
          {sectionHeader("01 — ABOUT ME", "Who I Am")}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
            <div>
              <p style={{ color: "#94a3b8", lineHeight: "1.8", fontSize: "15px", marginBottom: "20px" }}>
                I'm a passionate B.Tech Computer Science student at AKTU, Kanpur focused on building full-stack web applications and solving real-world problems through code.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: "1.8", fontSize: "15px", marginBottom: "20px" }}>
                I love working across the stack from designing clean UIs to building robust backends. Currently applying for <span style={{ color: "#3b82f6" }}>Google Summer of Code 2026</span> with Zulip.
              </p>
              <p style={{ color: "#94a3b8", lineHeight: "1.8", fontSize: "15px" }}>
                Participated in <span style={{ color: "#ef4444" }}>HACK IITK 2026</span>, a cybersecurity hackathon at IIT Kanpur, expanding my problem-solving skills under pressure.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Location", value: "Kanpur, UP, India" },
                { label: "Education", value: "B.Tech CS 3rd Year AKTU" },
                { label: "Email", value: "hamzahasan4633@gmail.com" },
                { label: "GitHub", value: "github.com/hamzahasan-dev" },
                { label: "Timezone", value: "IST (UTC+5:30)" },
                { label: "Status", value: "Open to Work & GSoC 2026" },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  background: "rgba(15,23,42,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "8px",
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#475569" }}>{label}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", color: "#cbd5e1" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      ))}

      {section("experience", (
        <>
          {sectionHeader("02 — EXPERIENCE", "Timeline")}
          <div style={{ position: "relative", paddingLeft: "32px" }}>
            <div style={{
              position: "absolute", left: "11px", top: 0, bottom: 0,
              width: "1px", background: "linear-gradient(180deg, #3b82f6, #a855f7, #ef4444)",
            }} />
            {timeline.map((item, i) => (
              <div key={i} className="card-hover" style={{
                marginBottom: "40px",
                background: "rgba(15,23,42,0.7)",
                border: `1px solid ${item.color}33`,
                borderRadius: "12px",
                padding: "24px",
                position: "relative",
              }}>
                <div style={{
                  position: "absolute", left: "-37px", top: "28px",
                  width: "12px", height: "12px", borderRadius: "50%",
                  background: item.color,
                  boxShadow: `0 0 12px ${item.color}`,
                }} />
                <div style={{ marginBottom: "8px" }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "11px", color: item.color, letterSpacing: "2px", marginBottom: "4px",
                  }}>{item.year}</div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "18px", color: "#f1f5f9", fontWeight: "700",
                  }}>{item.title}</div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px", color: "#64748b", marginTop: "2px",
                  }}>{item.org}</div>
                </div>
                <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.7" }}>{item.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "48px" }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px", color: "#ef4444", letterSpacing: "3px", marginBottom: "24px",
            }}>// CERTIFICATE — CLICK TO FLIP</div>
            <CertificateCard />
          </div>
        </>
      ))}

      {section("projects", (
        <>
          {sectionHeader("03 — PROJECTS", "What I've Built")}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
            {projects.map((p, i) => (
              <a key={i} href={p.link} target="_blank" rel="noopener noreferrer"
                className="card-hover"
                style={{
                  textDecoration: "none",
                  display: "block",
                  background: "rgba(15,23,42,0.8)",
                  border: `1px solid ${p.color}22`,
                  borderRadius: "14px",
                  padding: "24px",
                  cursor: "pointer",
                }}>
                <div style={{ fontSize: "28px", marginBottom: "12px" }}>{p.icon}</div>
                <div style={{
                  display: "inline-block",
                  background: `${p.color}18`,
                  border: `1px solid ${p.color}44`,
                  borderRadius: "12px",
                  padding: "2px 10px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px", color: p.color,
                  letterSpacing: "1px",
                  marginBottom: "12px",
                }}>{p.tag}</div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "17px", color: "#f1f5f9",
                  fontWeight: "700", marginBottom: "10px", lineHeight: "1.3",
                }}>{p.title}</h3>
                <p style={{
                  color: "#64748b", fontSize: "13px", lineHeight: "1.7", marginBottom: "16px",
                }}>{p.desc}</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {p.tech.map((t) => (
                    <span key={t} style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px", color: "#475569",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: "4px",
                      padding: "2px 8px",
                    }}>{t}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </>
      ))}{section("skills", (
        <>
          {sectionHeader("04 — SKILLS", "Tech Stack")}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }}>
            <div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px", color: "#475569", letterSpacing: "2px", marginBottom: "24px",
              }}>PROFICIENCY</div>
              {skills.map((s, i) => (
                <SkillBar key={s.name} {...s} delay={i * 80} />
              ))}
            </div>
            <div>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "11px", color: "#475569", letterSpacing: "2px", marginBottom: "24px",
              }}>AREAS</div>
              {[
                { title: "Full-Stack Development", icon: "⚡", desc: "React · Node.js · Django · REST APIs", color: "#3b82f6" },
                { title: "Open Source Contribution", icon: "🔗", desc: "Zulip · GitHub · Code Review", color: "#22c55e" },
                { title: "Cybersecurity", icon: "🛡️", desc: "HACK IITK 2026 · Security Mindset", color: "#ef4444" },
                { title: "DSA", icon: "🧠", desc: "Problem Solving · Competitive Coding", color: "#a855f7" },
              ].map((item) => (
                <div key={item.title} className="card-hover" style={{
                  display: "flex", gap: "14px", alignItems: "flex-start",
                  marginBottom: "16px",
                  background: "rgba(15,23,42,0.6)",
                  border: `1px solid ${item.color}22`,
                  borderRadius: "10px",
                  padding: "16px",
                }}>
                  <span style={{ fontSize: "20px" }}>{item.icon}</span>
                  <div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "13px", color: "#e2e8f0", marginBottom: "4px",
                    }}>{item.title}</div>
                    <div style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "11px", color: "#475569",
                    }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ))}

      {section("contact", (
        <>
          {sectionHeader("05 — CONTACT", "Let's Connect")}
          <div style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: "16px",
            padding: "48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", inset: 0,
              background: "radial-gradient(ellipse at center, rgba(59,130,246,0.05) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px", color: "#3b82f6", letterSpacing: "3px", marginBottom: "16px",
            }}>// OPEN TO OPPORTUNITIES</div>
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "28px", color: "#f1f5f9", fontWeight: "700", marginBottom: "16px",
            }}>
              Available for GSoC 2026, Internships & Collaborations
            </h3>
            <p style={{ color: "#64748b", fontSize: "15px", lineHeight: "1.7", marginBottom: "36px", maxWidth: "480px", margin: "0 auto 36px" }}>
              SDE · Web Development · Backend Engineering · Open Source
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { label: "Email", href: "mailto:hamzahasan4633@gmail.com" },
                { label: "GitHub", href: "https://github.com/hamzahasan-dev" },
                { label: "LinkedIn", href: "https://linkedin.com/in/hamza-hasan-8bb056394" },
              ].map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    display: "inline-block",
                    padding: "12px 24px",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "13px",
                    color: "#94a3b8",
                    background: "rgba(255,255,255,0.03)",
                  }}
                >{label}</a>
              ))}
            </div>
          </div>
        </>
      ))}

      <footer style={{
        textAlign: "center",
        padding: "32px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "11px",
        color: "#334155",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}>
        © 2026 Hamza Hasan · Built with React · Deployed on GitHub Pages
      </footer>
    </div>
  );
}
