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
];

function SkillBar({ name, level, color, delay }) {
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
        {/* Front */}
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
          {/* Decorative corner lines */}
          {["top-left","top-right","bottom-left","bottom-right"].map((pos) => (
            <div key={pos} style={{
              position: "absolute",
              width: "24px", height: "24px",
              ...(pos.includes("top") ? { top: "12px" } : { bottom: "12px" }),
              ...(pos.includes("left") ? { left: "12px", borderLeft: "2px solid #ef444488", borderTop: "2px solid #ef444488" }
                : { right: "12px", borderRight: "2px solid #ef444488", borderTop: "2px solid #ef444488",
                    ...(pos.includes("bottom") ? { borderTop: "none", borderBottom: "2px solid #ef444488" } : {}) }),
            }} />
          ))}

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

        {/* Back */}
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
  );
}

function Nav({ active, setActive }) {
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
}

export default function Portfolio() {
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
  );

  return (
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
        @keyframes scanline { 0% { transform: translateY(-100%); } 100% { transform: translateY(100vh); } }
        .card-hover { transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s; }
        .card-hover:hover { transform: translateY(-4px); }
      `}</style>

      {/* Scanline overlay */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50,
        background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.03) 0px, rgba(0,0,0,0.03) 1px, transparent 1px, transparent 2px)",
      }} />

      {/* Grid background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)",
        backgroundSize: "50px 50px",
      }} />

      <Nav active={active} setActive={setActive} />

      {/* HERO */}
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
                  letterSpacing: "1px
