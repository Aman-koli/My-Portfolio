import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projectImg from "../assets/project.PNG";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    tag: "Full Stack · AI",
    title: "Proof of Work",
    subtitle: "AI-Powered Web Application",
    desc: "A full-stack intelligent web application built with React and Django. Features real-time AI responses, user authentication, clean dashboard UI, and cloud deployment on AWS. Built to solve real-world problems using modern GenAI technologies.",
    image: projectImg,
    tech: ["React", "Django", "Python", "AWS", "Tailwind", "MySQL"],
    github: "#",
    live: "#",
    year: "2024",
    status: "Live",
    progress: 95,
  },
];

const ORBIT_ICONS = ["⚛️","🐍","☁️","🐳","🎨","🗄️"];

function Project() {
  const [hovered, setHovered] = useState(null);

  const headerRef    = useRef(null);
  const tagRef       = useRef(null);
  const titleRef     = useRef(null);
  const subtitleRef  = useRef(null);
  const countRef     = useRef(null);
  const cardRef      = useRef(null);
  const imageRef     = useRef(null);
  const bodyRef      = useRef(null);
  const chipRefs     = useRef([]);
  const moreSoonRef  = useRef(null);
  const orbitRef     = useRef(null);
  const circleRef    = useRef(null);
  const circle2Ref   = useRef(null);
  const progressRef  = useRef(null);
  const svgCircleRef = useRef(null);
  const orbiterRefs  = useRef([]);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    gsap.to(cardRef.current, { rotateY: x * 0.4, rotateX: -y * 0.4, duration: 0.4, ease: "power1.out" });
  };
  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(tagRef.current,      { opacity: 0, y: -30, duration: 0.6, ease: "power3.out" })
        .from(titleRef.current,    { opacity: 0, x: -80, duration: 0.9, ease: "power3.out" }, "-=0.3")
        .from(subtitleRef.current, { opacity: 0, x: -60, duration: 0.7, ease: "power2.out" }, "-=0.5")
        .from(countRef.current,    { opacity: 0, scale: 0.7, duration: 0.5, ease: "back.out(2)" }, "-=0.3");

      gsap.from(cardRef.current, {
        scrollTrigger: { trigger: cardRef.current, start: "top 85%", toggleActions: "play none none reverse" },
        opacity: 0, y: 120, rotateX: 15, scale: 0.92, duration: 1.1, ease: "power3.out",
      });

      gsap.from(imageRef.current, {
        scrollTrigger: { trigger: imageRef.current, start: "top 85%", toggleActions: "play none none reverse" },
        clipPath: "inset(0 100% 0 0)", duration: 1.2, ease: "power4.inOut", delay: 0.2,
      });

      gsap.from(bodyRef.current, {
        scrollTrigger: { trigger: bodyRef.current, start: "top 90%", toggleActions: "play none none reverse" },
        opacity: 0, x: 60, duration: 0.85, ease: "power2.out",
      });

      gsap.from(chipRefs.current, {
        scrollTrigger: { trigger: chipRefs.current[0], start: "top 95%", toggleActions: "play none none reverse" },
        opacity: 0, scale: 0, rotation: 15, stagger: 0.08, duration: 0.45, ease: "back.out(2)",
      });

      const circumference = 2 * Math.PI * 54;
      if (svgCircleRef.current) {
        gsap.set(svgCircleRef.current, { strokeDasharray: circumference, strokeDashoffset: circumference });
        gsap.to(svgCircleRef.current, {
          scrollTrigger: { trigger: svgCircleRef.current, start: "top 90%", toggleActions: "play none none reverse" },
          strokeDashoffset: circumference * (1 - projects[0].progress / 100),
          duration: 2, ease: "power2.out",
        });
      }

      if (orbitRef.current) {
        gsap.from(orbitRef.current, {
          scrollTrigger: { trigger: orbitRef.current, start: "top 90%", toggleActions: "play none none reverse" },
          opacity: 0, scale: 0, duration: 0.6, ease: "back.out(2)",
        });
        gsap.to(orbitRef.current, { rotation: 360, duration: 12, ease: "none", repeat: -1 });
        orbiterRefs.current.forEach((el) => {
          gsap.to(el, { rotation: -360, duration: 12, ease: "none", repeat: -1 });
        });
      }

      if (circleRef.current) {
        gsap.to(circleRef.current, { rotation: -360, duration: 20, ease: "none", repeat: -1, transformOrigin: "center center" });
      }
      if (circle2Ref.current) {
        gsap.to(circle2Ref.current, { rotation: 360, duration: 14, ease: "none", repeat: -1, transformOrigin: "center center" });
      }

      gsap.from(moreSoonRef.current, {
        scrollTrigger: { trigger: moreSoonRef.current, start: "top 92%", toggleActions: "play none none reverse" },
        opacity: 0, y: 40, scale: 0.95, duration: 0.7, ease: "back.out(1.5)",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes shimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
        @keyframes blink   { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        @keyframes pulse-ring {
          0%  {box-shadow:0 0 0 0 rgba(255,255,255,0.15);}
          70% {box-shadow:0 0 0 14px rgba(255,255,255,0);}
          100%{box-shadow:0 0 0 0 rgba(255,255,255,0);}
        }

        .projects-page {
          font-family:'DM Sans',sans-serif;
          min-height:100vh;
          padding:3rem 5rem 5rem;
          color:#fff;
          overflow-x:hidden;
          perspective:1200px;
        }
        .projects-inner { max-width:1100px; margin:0 auto; }

        .proj-tag { font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#4b5563;display:block;margin-bottom:10px; }
        .proj-title {
          font-family:'Syne',sans-serif;
          font-size:clamp(2.5rem,6vw,5rem);
          font-weight:800;line-height:0.95;letter-spacing:-2px;margin:0 0 16px;color:#fff;
        }
        .proj-title em { font-style:italic;-webkit-text-stroke:1px #374151;-webkit-text-fill-color:transparent; }
        .proj-subtitle { font-size:15px;color:#6b7280;max-width:420px;line-height:1.6;margin-bottom:2rem; }
        .proj-count {
          display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:#374151;
          border:1px solid rgba(255,255,255,0.07);border-radius:99px;padding:5px 14px;margin-bottom:3rem;
          background:rgba(255,255,255,0.02);
        }
        .count-dot { width:6px;height:6px;border-radius:50%;background:#fff; }

        .proj-card {
          border:1px solid rgba(255,255,255,0.08);border-radius:24px;overflow:hidden;
          background:rgba(255,255,255,0.02);transition:border-color 0.3s,box-shadow 0.3s;
          margin-bottom:24px;transform-style:preserve-3d;will-change:transform;
        }
        .proj-card:hover {
          border-color:rgba(255,255,255,0.2);
          box-shadow:0 30px 80px rgba(0,0,0,0.6),0 0 0 1px rgba(255,255,255,0.05);
        }
        .card-shimmer-line {
          height:1px;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent);
          background-size:200%;animation:shimmer 3s linear infinite;
        }

        .card-image { position:relative;height:380px;background:#0d0d0d;overflow:hidden;border-bottom:1px solid rgba(255,255,255,0.06); }
        .card-image img { width:100%;height:100%;object-fit:cover;transition:transform 0.8s ease;will-change:transform; }
        .proj-card:hover .card-image img { transform:scale(1.06); }
        .card-status {
          position:absolute;top:20px;left:20px;display:inline-flex;align-items:center;gap:6px;
          padding:5px 13px;border-radius:99px;border:1px solid rgba(52,211,153,0.25);
          background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);color:#34d399;font-size:12px;font-weight:600;
        }
        .status-dot { width:6px;height:6px;border-radius:50%;background:#34d399;animation:blink 2s ease-in-out infinite; }
        .card-year {
          position:absolute;top:20px;right:20px;font-size:12px;font-weight:600;color:#4b5563;
          background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.07);
          border-radius:8px;padding:5px 12px;
        }

        .card-body {
          padding:32px 36px 36px;display:grid;
          grid-template-columns:1fr auto;
          gap:2.5rem;align-items:start;
        }
        .card-project-tag { font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#4b5563;margin-bottom:10px; }
        .card-title { font-family:'Syne',sans-serif;font-size:clamp(1.6rem,3vw,2.2rem);font-weight:800;color:#fff;letter-spacing:-1px;line-height:1.1;margin:0 0 6px; }
        .card-subtitle { font-size:14px;color:#6b7280;margin-bottom:18px;font-style:italic; }
        .card-desc { font-size:15px;line-height:1.8;color:#9ca3af;max-width:560px;margin-bottom:24px; }
        .card-desc strong { color:#e5e7eb;font-weight:600; }
        .tech-chips { display:flex;flex-wrap:wrap;gap:8px; }
        .tech-chip {
          padding:4px 12px;border-radius:6px;font-size:12px;font-weight:600;
          border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.04);color:#9ca3af;
          transition:all 0.2s;cursor:default;
        }
        .tech-chip:hover { border-color:rgba(255,255,255,0.25);color:#fff;background:rgba(255,255,255,0.08); }

        .circle-widget { display:flex;flex-direction:column;align-items:center;gap:16px;flex-shrink:0; }

        .progress-ring-wrap { position:relative;width:130px;height:130px;display:flex;align-items:center;justify-content:center; }
        .progress-ring-wrap svg { position:absolute;top:0;left:0;transform:rotate(-90deg); }
        .ring-bg   { fill:none;stroke:rgba(255,255,255,0.05);stroke-width:4; }
        .ring-fill { fill:none;stroke:#ffffff;stroke-width:4;stroke-linecap:round;filter:drop-shadow(0 0 6px rgba(255,255,255,0.4)); }
        .ring-center { text-align:center;z-index:1;position:relative; }
        .ring-pct { font-family:'Syne',sans-serif;font-size:1.6rem;font-weight:800;color:#fff;line-height:1; }
        .ring-lbl { font-size:10px;color:#4b5563;font-weight:600;letter-spacing:0.08em; }

        .orbit-wrap { position:relative;width:140px;height:140px;display:flex;align-items:center;justify-content:center; }
        .spin-ring-outer { position:absolute;inset:0;border-radius:50%;border:1px dashed rgba(255,255,255,0.1); }
        .spin-ring-inner { position:absolute;inset:16px;border-radius:50%;border:1px dashed rgba(255,255,255,0.06); }
        .orbit-track { position:absolute;inset:0; }
        .orbit-icon {
          position:absolute;width:28px;height:28px;border-radius:50%;
          background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);
          display:flex;align-items:center;justify-content:center;font-size:13px;
          top:50%;left:50%;transform-origin:0 0;
        }
        .orbit-center-dot {
          width:10px;height:10px;border-radius:50%;background:#fff;
          box-shadow:0 0 16px rgba(255,255,255,0.6);
          animation:pulse-ring 2s ease-in-out infinite;z-index:2;
        }

        .card-actions { display:flex;flex-direction:column;gap:10px;margin-top:12px;width:100%; }
        .btn { display:flex;align-items:center;justify-content:center;gap:8px;padding:11px 22px;border-radius:10px;font-size:14px;font-weight:600;text-decoration:none;transition:all 0.25s;cursor:pointer;border:none;white-space:nowrap; }
        .btn-primary { background:#fff;color:#000; }
        .btn-primary:hover { background:#e5e7eb;transform:translateY(-2px);box-shadow:0 8px 24px rgba(255,255,255,0.15); }
        .btn-ghost { background:transparent;color:#6b7280;border:1px solid rgba(255,255,255,0.1); }
        .btn-ghost:hover { border-color:rgba(255,255,255,0.25);color:#fff;transform:translateY(-2px); }

        .more-soon { margin-top:2.5rem;border:1px dashed rgba(255,255,255,0.08);border-radius:16px;padding:32px;text-align:center; }
        .more-title { font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800;color:#1f2937;margin-bottom:6px;letter-spacing:-0.5px; }
        .more-sub { font-size:13px;color:#374151; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .projects-page { padding: 2rem 1.5rem 3rem; }
          .card-body { grid-template-columns: 1fr; gap: 2rem; }
          .card-image { height: 240px; }
          .circle-widget { flex-direction: row; justify-content: center; flex-wrap: wrap; }
          .card-actions { flex-direction: row; }
        }

        @media (max-width: 480px) {
          .projects-page { padding: 1.5rem 1rem 2rem; }
          .card-image { height: 180px; }
          .card-body { padding: 20px; }
          .card-actions { flex-direction: column; }
          .progress-ring-wrap { width: 100px; height: 100px; }
          .orbit-wrap { width: 110px; height: 110px; }
        }
      `}</style>

      <div className="projects-page">
        <div className="projects-inner">

          <div ref={headerRef} style={{ marginBottom: "1rem" }}>
            <span className="proj-tag" ref={tagRef}>// What I've built</span>
            <h1 className="proj-title" ref={titleRef}>My <em>Projects.</em></h1>
            <p className="proj-subtitle" ref={subtitleRef}>
              Real-world applications built with modern technologies — from concept to deployment.
            </p>
          </div>

          <div className="proj-count" ref={countRef}>
            <span className="count-dot" />
            {projects.length} Project{projects.length !== 1 ? "s" : ""} · More coming soon
          </div>

          {projects.map((p) => (
            <div
              key={p.id} className="proj-card" ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              onMouseEnter={() => setHovered(p.id)}
            >
              <div className="card-shimmer-line" />

              <div className="card-image" ref={imageRef}>
                {p.image ? (
                  <img src={p.image} alt={p.title} />
                ) : (
                  <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:12,color:"#1f2937" }}>
                    <span style={{ fontSize:"4rem",opacity:0.4 }}>🖼️</span>
                    <span style={{ fontSize:"13px",color:"#374151" }}>Add your project image</span>
                  </div>
                )}
                <div className="card-status"><span className="status-dot" />{p.status}</div>
                <div className="card-year">{p.year}</div>
              </div>

              <div className="card-body" ref={bodyRef}>
                <div>
                  <div className="card-project-tag">{p.tag}</div>
                  <h2 className="card-title">{p.title}</h2>
                  <p className="card-subtitle">{p.subtitle}</p>
                  <p className="card-desc">{p.desc}</p>
                  <div className="tech-chips">
                    {p.tech.map((t, i) => (
                      <span key={t} className="tech-chip" ref={(el) => (chipRefs.current[i] = el)}>{t}</span>
                    ))}
                  </div>
                  <div className="card-actions" style={{ marginTop:20 }}>
                    <a href={p.live}   className="btn btn-primary">↗ Live Demo</a>
                    <a href={p.github} className="btn btn-ghost">⌥ GitHub</a>
                  </div>
                </div>

                <div className="circle-widget">
                  <div className="progress-ring-wrap" ref={progressRef}>
                    <svg width="130" height="130" viewBox="0 0 130 130">
                      <circle className="ring-bg"   cx="65" cy="65" r="54" />
                      <circle className="ring-fill" cx="65" cy="65" r="54" ref={svgCircleRef} />
                    </svg>
                    <div className="ring-center">
                      <div className="ring-pct">{p.progress}%</div>
                      <div className="ring-lbl">COMPLETE</div>
                    </div>
                  </div>

                  <div className="orbit-wrap">
                    <div className="spin-ring-outer" ref={circleRef} />
                    <div className="spin-ring-inner" ref={circle2Ref} />
                    <div className="orbit-track" ref={orbitRef}>
                      {ORBIT_ICONS.map((icon, i) => {
                        const angle = (i / ORBIT_ICONS.length) * 360;
                        const rad   = (angle * Math.PI) / 180;
                        const r     = 52;
                        const x     = Math.cos(rad) * r - 14;
                        const y     = Math.sin(rad) * r - 14;
                        return (
                          <div key={i} className="orbit-icon" ref={(el) => (orbiterRefs.current[i] = el)} style={{ transform: `translate(${x}px, ${y}px)` }}>
                            {icon}
                          </div>
                        );
                      })}
                    </div>
                    <div className="orbit-center-dot" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="more-soon" ref={moreSoonRef}>
            <p className="more-title">// More projects incoming</p>
            <p className="more-sub">Currently building something new — stay tuned.</p>
          </div>

        </div>
      </div>
    </>
  );
}

export default Project;
