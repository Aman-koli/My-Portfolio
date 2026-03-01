import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const hobbies = [
  {
    id: 1,
    title: "Music",
    tag: "Listening",
    color: "#a78bfa",
    glow: "rgba(167,139,250,0.3)",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
    desc: "Music is my escape from the world. Whether it's lo-fi beats while coding, heavy bass during workouts, or soulful melodies at night — music sets the mood for every moment of my day.",
    tags: ["Lo-fi", "Hip-hop", "EDM", "Bollywood"],
  },
  {
    id: 2,
    title: "Dance",
    tag: "Expression",
    color: "#f472b6",
    glow: "rgba(244,114,182,0.3)",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80",
    desc: "Dance is how I express what words can't say. Every beat becomes a movement, every rhythm a story. It's not just performance — it's a conversation between my body and the music.",
    tags: ["Hip-hop", "Freestyle", "Street Dance"],
  },
  {
    id: 3,
    title: "Gym",
    tag: "Discipline",
    color: "#34d399",
    glow: "rgba(52,211,153,0.3)",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80",
    desc: "The gym is my second home. Every rep, every set is a promise to myself. Building strength isn't just physical — it's a daily reminder that discipline beats motivation every single time.",
    tags: ["Strength", "Cardio", "Consistency"],
  },
  {
    id: 4,
    title: "Build New Things",
    tag: "Create",
    color: "#60a5fa",
    glow: "rgba(96,165,250,0.3)",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80",
    desc: "There's nothing more exciting than going from zero to something. I love building projects that solve real problems — combining AI, code, and creativity to bring ideas to life from scratch.",
    tags: ["AI", "React", "Side Projects", "Innovation"],
  },
];

function Hobbies() {
  const [active, setActive] = useState(null);

  const headerRef = useRef(null);
  const tagRef    = useRef(null);
  const titleRef  = useRef(null);
  const cardRefs  = useRef([]);
  const glowRefs  = useRef([]);
  const bodyRefs  = useRef([]);
  const chipRefs  = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(tagRef.current,   { opacity: 0, y: -20, duration: 0.7, ease: "power3.out" });
      gsap.from(titleRef.current, { opacity: 0, y: 40, duration: 0.9, delay: 0.15, ease: "power3.out" });

      cardRefs.current.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: { trigger: card, start: "top 88%", toggleActions: "play none none reverse" },
          opacity: 0, y: 80, rotateX: 8, scale: 0.95, duration: 0.85,
          delay: i % 2 === 0 ? 0 : 0.15, ease: "power3.out",
        });
      });

      glowRefs.current.forEach((line) => {
        gsap.from(line, {
          scrollTrigger: { trigger: line, start: "top 90%", toggleActions: "play none none reverse" },
          scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power2.out",
        });
      });

      bodyRefs.current.forEach((body) => {
        gsap.from(body, {
          scrollTrigger: { trigger: body, start: "top 92%", toggleActions: "play none none reverse" },
          opacity: 0, y: 25, duration: 0.7, ease: "power2.out",
        });
      });

      const allChips = chipRefs.current.filter(Boolean);
      if (allChips.length) {
        gsap.from(allChips, {
          scrollTrigger: { trigger: allChips[0], start: "top 95%", toggleActions: "play none none reverse" },
          opacity: 0, scale: 0.7, stagger: 0.06, duration: 0.4, ease: "back.out(1.7)",
        });
      }

      cardRefs.current.forEach((card) => {
        const img = card?.querySelector("img");
        if (!img) return;
        gsap.to(img, {
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.5 },
          y: 30, ease: "none",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes floatEmoji {
          0%,100%{transform:translateY(0px) rotate(0deg);}
          50%{transform:translateY(-8px) rotate(3deg);}
        }
        @keyframes shimmerBorder {
          0%{background-position:0% 50%;}
          100%{background-position:200% 50%;}
        }

        .hobbies-page {
          font-family:'DM Sans',sans-serif;
          min-height:100vh;
          padding:3rem 5rem;
          position:relative;
          overflow:hidden;
        }
        .hobbies-page::before {
          content:'';
          position:fixed;top:0;left:0;width:100%;height:100%;
          background:radial-gradient(ellipse at 20% 20%,rgba(167,139,250,0.05) 0%,transparent 50%),
                      radial-gradient(ellipse at 80% 80%,rgba(96,165,250,0.04) 0%,transparent 50%);
          pointer-events:none;z-index:0;
        }
        .hobbies-inner { position:relative;z-index:1;max-width:1200px;margin:0 auto; }

        .page-header { margin-bottom:3rem; }
        .page-tag { display:inline-block;font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;color:#6b7280;margin-bottom:10px; }
        .page-title { font-family:'Syne',sans-serif;font-size:clamp(2rem,5vw,4rem);font-weight:800;color:#ffffff;line-height:1;margin:0;letter-spacing:-1px; }
        .page-title span { background:linear-gradient(90deg,#a78bfa,#f472b6,#60a5fa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }

        .hobbies-grid { display:grid;grid-template-columns:repeat(2,1fr);gap:24px; }

        .hobby-card {
          border-radius:20px;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.03);
          overflow:hidden;cursor:pointer;transition:border-color 0.3s ease,box-shadow 0.3s ease;
          position:relative;perspective:1000px;
        }
        .hobby-card:hover { border-color:rgba(255,255,255,0.2); }

        .card-image-wrap { position:relative;height:220px;overflow:hidden; }
        .card-image-wrap img { width:100%;height:100%;object-fit:cover;display:block;will-change:transform; }
        .card-overlay { position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.05) 60%); }
        .card-emoji { position:absolute;top:16px;right:16px;font-size:2rem;filter:drop-shadow(0 2px 8px rgba(0,0,0,0.5));animation:floatEmoji 4s ease-in-out infinite; }
        .card-tag-pill { position:absolute;top:16px;left:16px;padding:4px 12px;border-radius:99px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;border:1px solid;backdrop-filter:blur(8px); }

        .glow-line { height:2px;border-radius:99px;margin-bottom:0;animation:shimmerBorder 3s linear infinite; }

        .card-body { padding:20px 22px 24px; }
        .card-title { font-family:'Syne',sans-serif;font-size:1.5rem;font-weight:800;margin:0 0 8px;letter-spacing:-0.5px; }
        .card-desc  { font-size:14px;line-height:1.75;color:#9ca3af;margin:0 0 14px; }
        .card-tags  { display:flex;flex-wrap:wrap;gap:6px; }
        .tag-chip {
          padding:3px 10px;border-radius:6px;font-size:11px;font-weight:600;
          background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:#6b7280;
          transition:all 0.2s;
        }
        .tag-chip:hover { background:rgba(255,255,255,0.1);color:#e5e7eb; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .hobbies-page { padding: 2rem 1.5rem; }
          .hobbies-grid { grid-template-columns: 1fr; }
          .card-image-wrap { height: 200px; }
        }

        @media (max-width: 480px) {
          .hobbies-page { padding: 1.5rem 1rem; }
          .card-image-wrap { height: 170px; }
          .card-title { font-size: 1.2rem; }
        }
      `}</style>

      <div className="hobbies-page">
        <div className="hobbies-inner">

          <div className="page-header" ref={headerRef}>
            <span className="page-tag" ref={tagRef}>// Things I love</span>
            <h1 className="page-title" ref={titleRef}>My <span>Hobbies</span></h1>
          </div>

          <div className="hobbies-grid">
            {hobbies.map((h, i) => (
              <div
                key={h.id}
                className="hobby-card"
                ref={(el) => (cardRefs.current[i] = el)}
                style={{
                  boxShadow: active === h.id ? `0 0 50px ${h.glow}` : "none",
                  borderColor: active === h.id ? `${h.color}55` : "",
                }}
                onClick={() => setActive(active === h.id ? null : h.id)}
              >
                <div
                  className="glow-line"
                  ref={(el) => (glowRefs.current[i] = el)}
                  style={{ background: `linear-gradient(90deg,transparent,${h.color},transparent)`, backgroundSize:"200%" }}
                />

                <div className="card-image-wrap">
                  <img src={h.image} alt={h.title} />
                  <div className="card-overlay" />
                  <span className="card-emoji">{h.emoji}</span>
                  <span className="card-tag-pill" style={{ color:h.color, borderColor:`${h.color}55`, background:`${h.color}15` }}>
                    {h.tag}
                  </span>
                </div>

                <div className="card-body" ref={(el) => (bodyRefs.current[i] = el)}>
                  <h2 className="card-title" style={{ color:h.color }}>{h.title}</h2>
                  <p className="card-desc">{h.desc}</p>
                  <div className="card-tags">
                    {h.tags.map((t, ti) => (
                      <span key={t} className="tag-chip" ref={(el) => (chipRefs.current[i * 10 + ti] = el)}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

export default Hobbies;
