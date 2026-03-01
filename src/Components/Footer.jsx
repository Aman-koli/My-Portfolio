
import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/",        label: "Home"    },
  { to: "/hobbies", label: "Hobbies" },
  { to: "/about",   label: "About"   },
  { to: "/project", label: "Project" },
  { to: "/contact", label: "Contact" },
];

const socials = [
  { icon: "𝕏",  label: "Twitter",  href: "https://x.com/amankoli2882?s=21" },
  { icon: "in", label: "LinkedIn", href: "aman-koli-50684a36b" },
  { icon: "⌥",  label: "GitHub",   href: "https://github.com/Aman-koli" },
  { icon: "✉",  label: "Email",    href: "amankoli2882@gmail.com" },
];

function Footer() {
  const year = new Date().getFullYear();
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const dots = Array.from({ length: 38 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      a: Math.random() * 0.4 + 0.08,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${d.a})`;
        ctx.fill();
      });
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 90) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(255,255,255,${0.04 * (1 - dist / 90)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes footer-glow-pulse {
          0%,100% { opacity: 0.5; transform: scaleX(1); }
          50%      { opacity: 1;   transform: scaleX(1.04); }
        }
        @keyframes footer-float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-4px); }
        }
        @keyframes footer-blink {
          0%,100% { opacity:1; } 50% { opacity:0.2; }
        }
        @keyframes footer-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes footer-spin-slow {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }

        .footer-root {
          font-family: 'DM Sans', sans-serif;
          position: relative;
          background: #060606;
          overflow: hidden;
          color: #fff;
        }

        .footer-top-line {
          height: 1px;
          background: linear-gradient(90deg,
            transparent 0%,
            rgba(167,139,250,0.4) 20%,
            rgba(255,255,255,0.15) 50%,
            rgba(96,165,250,0.4) 80%,
            transparent 100%
          );
          animation: footer-glow-pulse 4s ease-in-out infinite;
        }

        .footer-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }

        .footer-blob-left {
          position: absolute;
          left: -10%;
          top: 0;
          width: 40%;
          height: 100%;
          background: radial-gradient(ellipse at left, rgba(167,139,250,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }
        .footer-blob-right {
          position: absolute;
          right: -10%;
          bottom: 0;
          width: 40%;
          height: 100%;
          background: radial-gradient(ellipse at right, rgba(96,165,250,0.05) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .footer-inner {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          padding: 4rem 5rem 2.5rem;
        }

        /* ── BIG NAME ── */
        .footer-name-wrap {
          text-align: center;
          margin-bottom: 3.5rem;
          position: relative;
        }
        .footer-name {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.8rem, 12vw, 9rem);
          font-weight: 800;
          letter-spacing: -4px;
          line-height: 1;
          display: inline-block;
          position: relative;
          word-break: break-word;

          background: linear-gradient(
            90deg,
            #3a3a3a 0%,
            #ffffff 30%,
            #a78bfa 50%,
            #ffffff 70%,
            #3a3a3a 100%
          );
          background-size: 300%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: footer-shimmer 6s linear infinite;
        }

        .footer-name-tag {
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #374151;
          margin-top: 8px;
          text-align: center;
        }

        .footer-orbit {
          position: absolute;
          right: -28px;
          top: 8px;
          width: 22px;
          height: 22px;
          animation: footer-spin-slow 6s linear infinite;
        }
        .footer-orbit-ring {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 1.5px dashed rgba(167,139,250,0.4);
          position: relative;
        }
        .footer-orbit-dot {
          position: absolute;
          top: -3px; left: 50%;
          transform: translateX(-50%);
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #a78bfa;
          box-shadow: 0 0 8px rgba(167,139,250,0.8);
        }

        /* ── DIVIDER ── */
        .footer-divider {
          height: 1px;
          background: rgba(255,255,255,0.06);
          margin-bottom: 3rem;
        }

        /* ── MAIN GRID ── */
        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3.5rem;
        }

        .footer-bio-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.3px;
          margin: 0 0 10px;
        }
        .footer-bio-text {
          font-size: 13px;
          line-height: 1.8;
          color: #4b5563;
          max-width: 280px;
          margin: 0 0 20px;
        }

        .footer-status {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 5px 12px;
          border-radius: 99px;
          border: 1px solid rgba(52,211,153,0.25);
          background: rgba(52,211,153,0.06);
          color: #34d399;
          font-size: 12px;
          font-weight: 600;
        }
        .footer-status-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #34d399;
          animation: footer-blink 2s ease-in-out infinite;
          flex-shrink: 0;
        }

        .footer-col-title {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #374151;
          margin: 0 0 16px;
        }
        .footer-nav-list {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-nav-link {
          font-size: 14px;
          font-weight: 500;
          color: #6b7280;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          transition: color 0.2s ease;
          position: relative;
        }
        .footer-nav-link::before {
          content: '';
          width: 0;
          height: 1px;
          background: #a78bfa;
          transition: width 0.25s ease;
          display: inline-block;
        }
        .footer-nav-link:hover { color: #fff; }
        .footer-nav-link:hover::before { width: 16px; }

        .footer-social-list {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-social-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: all 0.2s;
        }
        .footer-social-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700; color: #6b7280;
          transition: all 0.2s;
          flex-shrink: 0;
        }
        .footer-social-label {
          font-size: 13px; font-weight: 500;
          color: #6b7280;
          transition: color 0.2s;
        }
        .footer-social-link:hover .footer-social-icon {
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.18);
          color: #fff;
        }
        .footer-social-link:hover .footer-social-label { color: #fff; }

        /* ── BOTTOM BAR ── */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 1.8rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .footer-copy {
          font-size: 12px;
          color: #374151;
          line-height: 1.6;
        }
        .footer-copy strong {
          color: #6b7280;
          font-weight: 600;
        }
        .footer-copy a {
          color: #a78bfa;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s;
        }
        .footer-copy a:hover { color: #c4b5fd; }

        .footer-made-with {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: #374151;
          white-space: nowrap;
        }
        .footer-heart {
          color: #f472b6;
          animation: footer-float 3s ease-in-out infinite;
          display: inline-block;
          font-size: 14px;
        }

        .footer-badge {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #374151;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 6px;
          padding: 4px 10px;
          background: rgba(255,255,255,0.02);
          white-space: nowrap;
        }

        /* ── RESPONSIVE ── */

        /* Tablet */
        @media (max-width: 900px) {
          .footer-inner {
            padding: 3rem 2rem 2rem;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .footer-grid > div:first-child {
            grid-column: 1 / -1;
          }
          .footer-bio-text {
            max-width: 100%;
          }
          .footer-name {
            letter-spacing: -2px;
          }
          .footer-orbit {
            right: -20px;
          }
        }

        /* Large Mobile */
        @media (max-width: 600px) {
          .footer-inner {
            padding: 2.5rem 1.25rem 1.75rem;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .footer-grid > div:first-child {
            grid-column: 1 / 1;
          }
          .footer-name {
            letter-spacing: -1px;
          }
          .footer-name-tag {
            font-size: 9px;
            letter-spacing: 0.14em;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.8rem;
          }
          .footer-copy {
            font-size: 11px;
          }
          .footer-orbit {
            right: -16px;
            width: 16px;
            height: 16px;
          }
        }

        /* Small Mobile (iPhone SE, Galaxy A etc.) */
        @media (max-width: 400px) {
          .footer-inner {
            padding: 2rem 1rem 1.5rem;
          }
          .footer-name {
            font-size: clamp(2.4rem, 14vw, 4rem);
            letter-spacing: 0px;
          }
          .footer-name-tag {
            font-size: 8px;
            letter-spacing: 0.1em;
          }
          .footer-orbit {
            display: none;
          }
          .footer-name-wrap {
            margin-bottom: 2rem;
          }
          .footer-grid {
            gap: 1.5rem;
          }
          .footer-bio-title {
            font-size: 1rem;
          }
          .footer-status {
            font-size: 11px;
            padding: 4px 10px;
          }
        }
      `}</style>

      <footer className="footer-root">
        <div className="footer-top-line" />
        <canvas className="footer-canvas" ref={canvasRef} />
        <div className="footer-blob-left" />
        <div className="footer-blob-right" />

        <div className="footer-inner">

          {/* ── BIG NAME ── */}
          <div className="footer-name-wrap">
            <span className="footer-name">
              Aman
              <span style={{ position:"relative", display:"inline-block" }}>
                <span style={{ opacity:0 }}>.</span>
                <span className="footer-orbit" aria-hidden="true">
                  <div className="footer-orbit-ring">
                    <div className="footer-orbit-dot" />
                  </div>
                </span>
              </span>
            </span>
            <span className="footer-name-tag">Full Stack GenAI Developer</span>
          </div>

          <div className="footer-divider" />

          {/* ── GRID ── */}
          <div className="footer-grid">

            {/* BIO */}
            <div>
              <h3 className="footer-bio-title">Building the future,<br/>one line at a time.</h3>
              <p className="footer-bio-text">
                Passionate about crafting intelligent, scalable web applications that sit at the intersection of creativity and technology.
              </p>
              <div className="footer-status">
                <span className="footer-status-dot" />
                Open to work
              </div>
            </div>

            {/* NAVIGATION */}
            <div>
              <p className="footer-col-title">Navigation</p>
              <ul className="footer-nav-list">
                {navLinks.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink to={to} className="footer-nav-link">{label}</NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIALS */}
            <div>
              <p className="footer-col-title">Connect</p>
              <ul className="footer-social-list">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="footer-social-link" target="_blank" rel="noreferrer">
                      <div className="footer-social-icon">{s.icon}</div>
                      <span className="footer-social-label">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="footer-bottom">
            <p className="footer-copy">
              © {year} <strong>Aman Koli</strong>. All rights reserved.{" "}
              Designed &amp; developed with passion by{" "}
              <a href="mailto:amankoli2882@gmail.com">Aman</a>.{" "}
              Unauthorized use or reproduction of any content is strictly prohibited.
            </p>

            <div style={{ display:"flex", alignItems:"center", gap:"12px", flexWrap:"wrap" }}>
              <div className="footer-made-with">
                Made with <span className="footer-heart">♥</span> &amp; lots of ☕
              </div>
              <span className="footer-badge">v1.0.0</span>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}

export default Footer;
