import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/",        label: "Home",    end: true  },
  { to: "/hobbies", label: "Hobbies", end: false },
  { to: "/about",   label: "About",   end: false },
  { to: "/project", label: "Project", end: false },
  { to: "/contact", label: "Contact", end: false },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const location = useLocation();

  // Dark mode toggle — adds/removes class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark-mode");
    } else {
      document.documentElement.classList.remove("dark-mode");
    }
  }, [darkMode]);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <style>{`
        /* ── DARK MODE GLOBAL ── */
        html.dark-mode {
          filter: invert(1) hue-rotate(180deg);
        }
        html.dark-mode img,
        html.dark-mode video,
        html.dark-mode canvas,
        html.dark-mode iframe {
          filter: invert(1) hue-rotate(180deg);
        }

        /* ── THEME TOGGLE BUTTON ── */
        .theme-toggle {
          width: 44px;
          height: 24px;
          border-radius: 99px;
          border: 1px solid rgba(255,255,255,0.15);
          background: rgba(255,255,255,0.08);
          cursor: pointer;
          position: relative;
          transition: all 0.3s ease;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          padding: 2px;
        }
        .theme-toggle:hover {
          border-color: rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.14);
        }
        .theme-toggle-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          transition: transform 0.3s ease;
          transform: translateX(0px);
          box-shadow: 0 1px 6px rgba(0,0,0,0.4);
        }
        .theme-toggle.dark .theme-toggle-thumb {
          transform: translateX(20px);
        }

        .nav-glass {
          display: flex;
          align-items: center;
          gap: 4px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.1);
          transition: all 0.4s ease;
        }
        .nav-top {
          background: rgba(255,255,255,0.04);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          box-shadow: 0 4px 24px rgba(0,0,0,0.25);
          padding: 10px 22px;
        }
        .nav-scrolled {
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(30px);
          -webkit-backdrop-filter: blur(30px);
          border-color: rgba(255,255,255,0.13);
          box-shadow: 0 8px 40px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.07);
          padding: 8px 18px;
        }
        .nav-link {
          position: relative;
          padding: 10px 22px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          color: #9ca3af;
          text-decoration: none;
          letter-spacing: 0.01em;
          white-space: nowrap;
          transition: color 0.2s ease;
          z-index: 1;
          display: inline-block;
        }
        .nav-link:hover { color: #fff; }
        .nav-link-active { color: #fff !important; }

        .hamburger-btn {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 10px 16px;
          background: transparent;
          border: none;
          z-index: 10001;
        }
        .hamburger-line {
          width: 22px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        .hamburger-btn.open .hamburger-line:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .hamburger-btn.open .hamburger-line:nth-child(2) {
          opacity: 0;
        }
        .hamburger-btn.open .hamburger-line:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .mobile-nav-wrapper {
          display: none;
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 9999;
          padding-top: ${scrolled ? "10px" : "20px"};
          transition: padding 0.4s ease;
          justify-content: space-between;
          align-items: flex-start;
          padding-left: 20px;
          padding-right: 20px;
        }

        .mobile-menu-overlay {
          position: fixed;
          inset: 0;
          background: rgba(6,6,6,0.97);
          backdrop-filter: blur(20px);
          z-index: 9998;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .mobile-nav-link {
          font-size: 2rem;
          font-weight: 700;
          color: #6b7280;
          text-decoration: none;
          padding: 12px 40px;
          border-radius: 16px;
          transition: all 0.2s;
          letter-spacing: -0.5px;
        }
        .mobile-nav-link:hover,
        .mobile-nav-link-active {
          color: #fff !important;
          background: rgba(255,255,255,0.06);
        }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-wrapper { display: flex; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
        }
      `}</style>

      {/* Desktop Navbar */}
      <motion.div
        className="desktop-nav"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
          paddingTop: scrolled ? "10px" : "20px",
          transition: "padding 0.4s ease",
        }}
      >
        <nav className={`nav-glass ${scrolled ? "nav-scrolled" : "nav-top"}`}>
          {navLinks.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="pill"
                      style={{
                        position: "absolute", inset: 0,
                        borderRadius: "12px",
                        background: "#0d0d0d",
                        border: "1px solid rgba(255,255,255,0.12)",
                        boxShadow: "0 2px 16px rgba(0,0,0,0.8)",
                        zIndex: -1,
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 36 }}
                    />
                  )}
                  {label}
                </>
              )}
            </NavLink>
          ))}

          {/* ── DARK / LIGHT TOGGLE ── */}
          <div style={{ paddingLeft: "10px", paddingRight: "4px", display: "flex", alignItems: "center" }}>
            <button
              className={`theme-toggle ${darkMode ? "dark" : ""}`}
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark/light mode"
              title={darkMode ? "Light mode" : "Dark mode"}
            >
              <div className="theme-toggle-thumb">
                {darkMode ? "☀️" : "🌙"}
              </div>
            </button>
          </div>
        </nav>
      </motion.div>

      {/* Mobile Navbar */}
      <div className="mobile-nav-wrapper">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontWeight: 800,
            fontSize: "18px",
            color: "#fff",
            letterSpacing: "-0.5px",
            paddingTop: "4px",
          }}
        >
          Aman
        </motion.div>

        {/* Mobile: toggle + hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            className={`theme-toggle ${darkMode ? "dark" : ""}`}
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark/light mode"
          >
            <div className="theme-toggle-thumb">
              {darkMode ? "☀️" : "🌙"}
            </div>
          </button>

          <button
            className={`hamburger-btn ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="hamburger-line" />
            <div className="hamburger-line" />
            <div className="hamburger-line" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map(({ to, label, end }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? "mobile-nav-link-active" : ""}`
                  }
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
