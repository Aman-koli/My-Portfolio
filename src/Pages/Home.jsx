import React from "react";
import Hobbies from "./Hobbies";
import About from "./About";
import Project from "./Project";
import Contact from "./Contact";
import Footer from "../Components/Footer";

function Home() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        @keyframes marquee {
          0%   { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes gradientShift {
          0%   { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes fadeSlideUp {
          0%   { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 40px rgba(139,92,246,0.2), 0 0 80px rgba(96,165,250,0.1); }
          50%       { box-shadow: 0 0 60px rgba(139,92,246,0.35), 0 0 120px rgba(96,165,250,0.2); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(0.8); }
        }

        .home-wrapper {
          font-family: 'Inter', 'Segoe UI', sans-serif;
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }
        .home-wrapper::before {
          content: '';
          position: absolute;
          top: -10%; left: -10%;
          width: 60%; height: 70%;
          background: radial-gradient(ellipse, rgba(139,92,246,0.07) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }
        .home-wrapper::after {
          content: '';
          position: absolute;
          bottom: 0; right: -5%;
          width: 50%; height: 60%;
          background: radial-gradient(ellipse, rgba(96,165,250,0.05) 0%, transparent 70%);
          pointer-events: none; z-index: 0;
        }

        .home-inner {
          position: relative; z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 4rem 5rem 3rem;
          max-width: 1200px;
          margin: 0 auto;
          gap: 3rem;
          min-height: 100vh;
        }

        .fade-1 { animation: fadeSlideUp 0.7s ease 0.1s both; }
        .fade-2 { animation: fadeSlideUp 0.7s ease 0.25s both; }
        .fade-3 { animation: fadeSlideUp 0.7s ease 0.4s both; }
        .fade-4 { animation: fadeSlideUp 0.7s ease 0.55s both; }
        .fade-5 { animation: fadeSlideUp 0.7s ease 0.7s both; }

        .gradient-text {
          background: linear-gradient(90deg, #a78bfa, #60a5fa, #34d399, #f472b6, #a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 300%;
          animation: gradientShift 5s linear infinite;
        }

        .greeting-text {
          font-size: clamp(2.2rem, 5vw, 4rem);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.15;
          margin: 0 0 6px;
          letter-spacing: -1px;
        }

        .marquee-wrap {
          overflow: hidden;
          width: 100%;
          margin-bottom: 2rem;
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 12s linear infinite;
          white-space: nowrap;
        }
        .marquee-text {
          font-size: clamp(1rem, 2.5vw, 2rem);
          font-weight: 700;
          padding-right: 5rem;
          letter-spacing: -0.5px;
        }

        .divider {
          width: 56px; height: 3px;
          background: linear-gradient(90deg, #a78bfa, #60a5fa);
          border-radius: 99px;
          margin-bottom: 1.4rem;
        }

        .subtitle {
          color: #6b7280;
          font-size: 14px; font-weight: 500;
          letter-spacing: 0.08em; text-transform: uppercase;
          margin-bottom: 14px;
        }

        .tech-badge {
          display: inline-flex; align-items: center; gap: 7px;
          padding: 6px 15px;
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 6px;
          background: rgba(255,255,255,0.03);
          color: #9ca3af; font-size: 13px; font-weight: 500;
          transition: all 0.25s ease; cursor: default;
        }
        .tech-badge:hover {
          border-color: rgba(167,139,250,0.45);
          color: #ffffff;
          background: rgba(167,139,250,0.08);
          transform: translateY(-2px);
        }

        .desc-text {
          color: #6b7280; font-size: 15px; line-height: 1.85;
          max-width: 440px;
        }
        .desc-text strong { color: #e5e7eb; font-weight: 600; }

        .status-pill {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 5px 13px; border-radius: 99px;
          border: 1px solid rgba(52,211,153,0.25);
          background: rgba(52,211,153,0.06);
          color: #34d399; font-size: 13px; font-weight: 500;
          margin-bottom: 1.2rem;
        }
        .status-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: #34d399;
          animation: pulse-dot 2s ease-in-out infinite;
        }

        .avatar-wrap { flex-shrink: 0; position: relative; }
        .avatar-card {
          width: 300px; height: 340px;
          border-radius: 24px;
          border: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
          animation: float 5s ease-in-out infinite, pulse-glow 4s ease-in-out infinite;
        }
        .avatar-inner {
          width: 100%; height: 100%;
          background: linear-gradient(145deg, rgba(139,92,246,0.08), rgba(96,165,250,0.05), rgba(52,211,153,0.04));
          display: flex; align-items: center; justify-content: center;
        }
        .avatar-inner img { width: 100%; height: 100%; object-fit: cover; }
        .dot-grid {
          position: absolute; bottom: -20px; right: -20px;
          width: 80px; height: 80px;
          background-image: radial-gradient(rgba(167,139,250,0.3) 1.5px, transparent 1.5px);
          background-size: 12px 12px; z-index: -1;
        }
        .dot-grid-tl {
          position: absolute; top: -20px; left: -20px;
          width: 60px; height: 60px;
          background-image: radial-gradient(rgba(96,165,250,0.25) 1.5px, transparent 1.5px);
          background-size: 12px 12px; z-index: -1;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .home-inner {
            flex-direction: column-reverse;
            align-items: center;
            padding: 2rem 1.5rem 3rem;
            min-height: auto;
            gap: 2rem;
          }
          .avatar-card {
            width: 200px;
            height: 220px;
          }
          .desc-text { max-width: 100%; }
        }

        @media (max-width: 480px) {
          .home-inner { padding: 1.5rem 1rem 2rem; }
          .avatar-card { width: 160px; height: 180px; }
          .greeting-text { font-size: 2rem; }
          .tech-badge { font-size: 11px; padding: 5px 10px; }
        }
      `}</style>

      <div className="home-wrapper">
        <div className="home-inner">

          {/* LEFT */}
          <div style={{ flex: 1, maxWidth: "580px", width: "100%" }}>
            <div className="status-pill fade-1">
              <span className="status-dot" />
              Available for work
            </div>

            <h1 className="greeting-text fade-1">
              👋 Hello, I'm <span className="gradient-text">Aman</span>
            </h1>

            <div className="marquee-wrap fade-2">
              <div className="marquee-track">
                <span className="marquee-text gradient-text">
                  a Full Stack GenAI Developer &nbsp;✦&nbsp; a Full Stack GenAI Developer &nbsp;✦&nbsp;
                </span>
              </div>
            </div>

            <div className="divider fade-3" />
            <p className="subtitle fade-3">I build interactive web apps using</p>

            <div className="fade-4" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
              {[
                { icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTku-sKyGMXazs_FUR65tQsWpQ1O1c23H7ukg&s", name: "Bootstrap" },
                { icon: "https://cdn.simpleicons.org/react/61dafb", name: "React" },
                { icon: "https://cdn-icons-png.flaticon.com/512/5968/5968350.png", name: "Python" },
                { icon: "https://cdn.simpleicons.org/tailwindcss/06b6d4", name: "Tailwind" },
                { icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTagRzBGHVXRQc3ZfdY0_dG1s24jOCldRbvgA&s", name: "Django" },
                { icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx25AX0zo1Hxz_tPZ2Oi3GpX9-TfcClBSHLg&s", name: "MySQL" },
                { icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQsZHcAS88vPyBWn1XIt4JWJch-oPfzH2sRQ&s", name: "AWS" },
                { icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfbre3nFkdaWX7yhVbDPUzmLyIPHhWi98aTw&s", name: "JavaScript" },
                { icon: "https://img.icons8.com/external-tal-revivo-shadow-tal-revivo/1200/external-docker-a-set-of-coupled-software-as-a-service-logo-shadow-tal-revivo.jpg", name: "Docker" },
              ].map((t) => (
                <span key={t.name} className="tech-badge">
                  <img src={t.icon} width="15" height="15" alt={t.name} />
                  {t.name}
                </span>
              ))}
            </div>

            <p className="desc-text fade-5">
              Intelligent, fast, and scalable digital products powered by modern{" "}
              <strong>full-stack</strong> engineering and <strong>Generative AI</strong>.
            </p>
          </div>

          {/* RIGHT - Avatar */}
          <div className="avatar-wrap fade-2">
            <div className="dot-grid-tl" />
            <div className="avatar-card">
              <div className="avatar-inner">
                <img src="src/assets/pic.png" alt="mypic" />
              </div>
            </div>
            <div className="dot-grid" />
          </div>

        </div>
      </div>

      <Hobbies />
      <About />
      <Project />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;
