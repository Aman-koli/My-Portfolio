import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import computerImg from "../assets/computer.avif";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "React",        level: 90 },
  { name: "Python",       level: 85 },
  { name: "Django",       level: 80 },
  { name: "Tailwind CSS", level: 88 },
  { name: "MySQL",        level: 75 },
  { name: "AWS",          level: 70 },
  { name: "Docker",       level: 72 },
  { name: "JavaScript",   level: 87 },
];

const timeline = [
  { year: "2026", title: "Full Stack GenAI Developer",   sub: "Building AI-powered web applications",        icon: "🤖" },
  { year: "2025", title: "React & Django Projects",      sub: "Developed scalable full-stack products",      icon: "⚙️" },
  { year: "2025", title: "Started Web Development",      sub: "Learned HTML, CSS, JS & Python fundamentals", icon: "💻" },
  { year: "2024", title: "Computer Science Student",     sub: "Began my journey into programming",           icon: "🎓" },
];

const stats = [
  { value: "1.5+", label: "Years Coding"   },
  { value: "2+",   label: "Projects Built" },
  { value: "10+",  label: "Technologies"   },
  { value: "∞",    label: "Curiosity"      },
];

function About() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const headerLeftRef  = useRef(null);
  const headerRightRef = useRef(null);
  const statsRef       = useRef(null);
  const statCellRefs   = useRef([]);
  const skillsTitleRef = useRef(null);
  const skillRefs      = useRef([]);
  const barRefs        = useRef([]);
  const tlTitleRef     = useRef(null);
  const tlItemRefs     = useRef([]);
  const quoteRef       = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from(headerLeftRef.current, {
        opacity: 0, x: -100, duration: 1, ease: "power3.out",
      });
      gsap.from(headerRightRef.current, {
        opacity: 0, x: 100, duration: 1, ease: "power3.out", delay: 0.2,
      });

      gsap.from(statCellRefs.current, {
        scrollTrigger: { trigger: statsRef.current, start: "top 85%", toggleActions: "play none none reverse" },
        opacity: 0, y: 50, stagger: 0.12, duration: 0.7, ease: "power2.out",
      });

      gsap.from(skillsTitleRef.current, {
        scrollTrigger: { trigger: skillsTitleRef.current, start: "top 88%", toggleActions: "play none none reverse" },
        opacity: 0, x: -60, duration: 0.8, ease: "power3.out",
      });

      skillRefs.current.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
          opacity: 0, x: -70, duration: 0.65, delay: i * 0.06, ease: "power2.out",
        });
      });

      barRefs.current.forEach((bar) => {
        if (!bar) return;
        const targetW = bar.dataset.width;
        gsap.fromTo(bar, { width: "0%" }, {
          scrollTrigger: { trigger: bar, start: "top 95%", toggleActions: "play none none reverse" },
          width: targetW, duration: 1.2, ease: "power2.out",
        });
      });

      gsap.from(tlTitleRef.current, {
        scrollTrigger: { trigger: tlTitleRef.current, start: "top 88%", toggleActions: "play none none reverse" },
        opacity: 0, x: 60, duration: 0.8, ease: "power3.out",
      });

      tlItemRefs.current.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none reverse" },
          opacity: 0, x: i % 2 === 0 ? 80 : -80, duration: 0.75, ease: "power2.out",
        });
      });

      gsap.from(quoteRef.current, {
        scrollTrigger: { trigger: quoteRef.current, start: "top 88%", toggleActions: "play none none reverse" },
        opacity: 0, y: 50, scale: 0.96, duration: 0.9, ease: "power3.out",
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');

        @keyframes blink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); }
        }
        @keyframes lineGrow {
          from { height: 0; } to { height: 100%; }
        }

        .about-page {
          font-family: 'DM Sans', sans-serif;
          min-height: 100vh;
          padding: 3rem 5rem 5rem;
          color: #fff;
          overflow-x: hidden;
        }
        .about-inner { max-width: 1100px; margin: 0 auto; }

        .about-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 3rem;
          margin-bottom: 5rem;
        }
        .about-left { flex: 1; }
        .section-tag {
          font-size: 11px; font-weight: 600;
          letter-spacing: 0.18em; text-transform: uppercase;
          color: #4b5563; margin-bottom: 12px; display: block;
        }
        .about-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 800; line-height: 0.95;
          letter-spacing: -2px; margin: 0 0 24px; color: #fff;
        }
        .about-title em {
          font-style: italic;
          -webkit-text-stroke: 1px #4b5563;
          -webkit-text-fill-color: transparent;
        }
        .about-bio {
          font-size: 15px; line-height: 1.85;
          color: #6b7280; max-width: 460px;
        }
        .about-bio strong { color: #e5e7eb; font-weight: 600; }

        .about-avatar-wrap {
          flex-shrink: 0; position: relative;
          animation: float 5s ease-in-out infinite;
        }
        .about-avatar {
          width: 200px; height: 200px;
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.1);
          overflow: hidden;
          background: rgba(255,255,255,0.04);
          display: flex; align-items: center; justify-content: center;
        }
        .about-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .avatar-badge {
          position: absolute; bottom: -10px; right: -10px;
          background: #000;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px; padding: 6px 12px;
          font-size: 12px; font-weight: 600; color: #34d399;
          display: flex; align-items: center; gap: 6px;
        }
        .green-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #34d399;
          animation: blink 2s ease-in-out infinite;
        }

        .stats-row {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px; overflow: hidden;
          margin-bottom: 5rem;
        }
        .stat-cell {
          padding: 28px 24px;
          background: rgba(0,0,0,0.6);
          text-align: center; transition: background 0.25s;
        }
        .stat-cell:hover { background: rgba(255,255,255,0.04); }
        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 4vw, 2.8rem); font-weight: 800;
          color: #fff; line-height: 1; margin-bottom: 6px;
        }
        .stat-label {
          font-size: 11px; color: #4b5563;
          font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase;
        }

        .two-col {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 4rem; margin-bottom: 5rem;
          overflow: hidden;
        }
        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.4rem; font-weight: 800;
          color: #fff; letter-spacing: -0.5px;
          margin: 0 0 24px;
          display: flex; align-items: center; gap: 10px;
        }
        .section-title::after {
          content: ''; flex: 1; height: 1px;
          background: rgba(255,255,255,0.07);
        }

        .skill-item { margin-bottom: 18px; }
        .skill-header {
          display: flex; justify-content: space-between; margin-bottom: 7px;
        }
        .skill-name { font-size: 13px; font-weight: 600; color: #d1d5db; }
        .skill-pct  { font-size: 12px; color: #4b5563; font-weight: 500; }
        .skill-bar-bg {
          height: 4px; background: rgba(255,255,255,0.06);
          border-radius: 99px; overflow: hidden;
        }
        .skill-bar-fill {
          height: 100%; border-radius: 99px;
          background: linear-gradient(90deg, #6b7280, #e5e7eb);
          transition: background 0.3s;
        }
        .skill-item:hover .skill-bar-fill {
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
        }

        .timeline { position: relative; padding-left: 28px; overflow: hidden; }
        .timeline::before {
          content: '';
          position: absolute; left: 7px; top: 8px; bottom: 0;
          width: 1px; background: rgba(255,255,255,0.08);
          animation: lineGrow 1.5s ease 0.5s both;
        }
        .tl-item { position: relative; margin-bottom: 28px; }
        .tl-dot {
          position: absolute; left: -24px; top: 4px;
          width: 14px; height: 14px; border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.15);
          background: #000;
          display: flex; align-items: center; justify-content: center;
          font-size: 7px;
        }
        .tl-year  { font-size: 11px; font-weight: 600; color: #4b5563; letter-spacing: 0.1em; margin-bottom: 4px; }
        .tl-title { font-size: 15px; font-weight: 700; color: #e5e7eb; margin-bottom: 3px; }
        .tl-sub   { font-size: 13px; color: #6b7280; line-height: 1.5; }

        .quote-band {
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; padding: 36px 40px;
          background: rgba(255,255,255,0.02); text-align: center;
        }
        .quote-text {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1rem, 3vw, 1.8rem);
          font-weight: 700; color: #fff;
          letter-spacing: -0.5px; line-height: 1.4; margin: 0 0 10px;
        }
        .quote-author { font-size: 13px; color: #4b5563; font-style: italic; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .about-page { padding: 2rem 1.5rem 3rem; }
          .about-header {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 2rem;
            margin-bottom: 3rem;
          }
          .about-bio { max-width: 100%; }
          .about-avatar-wrap { order: -1; }
          .about-avatar { width: 160px; height: 160px; }
          .stats-row { grid-template-columns: repeat(2, 1fr); }
          .two-col { grid-template-columns: 1fr; gap: 3rem; }
          .quote-band { padding: 24px 20px; }
        }

        @media (max-width: 480px) {
          .about-page { padding: 1.5rem 1rem 2rem; }
          .stat-cell { padding: 20px 12px; }
          .about-avatar { width: 130px; height: 130px; }
        }
      `}</style>

      <div className="about-page">
        <div className="about-inner">

          {/* HEADER */}
          <div className="about-header">
            <div className="about-left" ref={headerLeftRef}>
              <span className="section-tag">// Who I am</span>
              <h1 className="about-title">About<br /><em>Me.</em></h1>
              <p className="about-bio">
                I'm <strong>Aman</strong> — a passionate <strong>Full Stack GenAI Developer</strong> who loves turning ideas into real, working products. I build fast, scalable, and intelligent web apps using modern technologies. Beyond code, I'm driven by creativity, discipline, and a never-ending hunger to <strong>build something new</strong> every day.
              </p>
            </div>

            <div className="about-avatar-wrap" ref={headerRightRef}>
              <div className="about-avatar">
                <img src={computerImg} alt="computer" />
              </div>
              <div className="avatar-badge">
                <span className="green-dot" />
                Open to work
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="stats-row" ref={statsRef}>
            {stats.map((s, i) => (
              <div key={i} className="stat-cell" ref={(el) => (statCellRefs.current[i] = el)}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* SKILLS + TIMELINE */}
          <div className="two-col">
            <div>
              <h2 className="section-title" ref={skillsTitleRef}>Skills</h2>
              {skills.map((s, i) => (
                <div
                  key={s.name} className="skill-item"
                  ref={(el) => (skillRefs.current[i] = el)}
                  onMouseEnter={() => setHoveredSkill(s.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                >
                  <div className="skill-header">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-pct">{s.level}%</span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className="skill-bar-fill"
                      data-width={`${s.level}%`}
                      ref={(el) => (barRefs.current[i] = el)}
                      style={{ width: 0 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="section-title" ref={tlTitleRef}>Journey</h2>
              <div className="timeline">
                {timeline.map((t, i) => (
                  <div key={i} className="tl-item" ref={(el) => (tlItemRefs.current[i] = el)}>
                    <div className="tl-dot">{t.icon}</div>
                    <div className="tl-year">{t.year}</div>
                    <div className="tl-title">{t.title}</div>
                    <div className="tl-sub">{t.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* QUOTE */}
          <div className="quote-band" ref={quoteRef}>
            <p className="quote-text">
              "Code is not just logic — it's the art of turning<br />imagination into reality."
            </p>
            <p className="quote-author">— Aman's philosophy</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default About;
