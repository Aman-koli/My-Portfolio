import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ID  = "service_wig93jp";
const TEMPLATE_ID = "template_t70z0kk";
const PUBLIC_KEY  = "AYB3DOxWa_EUJllbf";

function SplitText({ text, className, style, delay = 0, triggerRef }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const chars = containerRef.current.querySelectorAll(".s-char");
    gsap.from(chars, {
      scrollTrigger: triggerRef ? {
        trigger: triggerRef.current || containerRef.current,
        start: "top 88%",
        toggleActions: "play none none reverse",
      } : undefined,
      opacity: 0, y: 60, rotateX: -90,
      stagger: 0.03, duration: 0.65, delay,
      ease: "back.out(1.5)",
      transformOrigin: "0% 50% -30px",
    });
  }, []);

  return (
    <span ref={containerRef} className={className} style={{ display: "inline-block", perspective: "600px", ...style }}>
      {text.split("").map((char, i) => (
        <span key={i} className="s-char" style={{ display: "inline-block", whiteSpace: char === " " ? "pre" : "normal" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function Contact() {
  const [form, setForm]     = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const headerRef      = useRef(null);
  const tagRef         = useRef(null);
  const subRef         = useRef(null);
  const leftColRef     = useRef(null);
  const availRef       = useRef(null);
  const socialsRef     = useRef(null);
  const socialItemRefs = useRef([]);
  const respRef        = useRef(null);
  const formRef        = useRef(null);
  const formGroupRefs  = useRef([]);
  const btnRef         = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(tagRef.current, { opacity: 0, y: -20, duration: 0.6, ease: "power3.out" });

      const words = subRef.current?.querySelectorAll(".word");
      if (words?.length) {
        gsap.from(words, { opacity: 0, y: 20, stagger: 0.04, duration: 0.5, delay: 0.6, ease: "power2.out" });
      }

      gsap.from(availRef.current, {
        scrollTrigger: { trigger: availRef.current, start: "top 88%", toggleActions: "play none none reverse" },
        opacity: 0, x: -60, duration: 0.7, ease: "power3.out",
      });

      socialItemRefs.current.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none reverse" },
          opacity: 0, x: -50, duration: 0.55, delay: i * 0.08, ease: "power2.out",
        });
      });

      gsap.from(respRef.current, {
        scrollTrigger: { trigger: respRef.current, start: "top 90%", toggleActions: "play none none reverse" },
        opacity: 0, scale: 0.8, duration: 0.6, ease: "back.out(2)",
      });

      gsap.from(formRef.current, {
        scrollTrigger: { trigger: formRef.current, start: "top 85%", toggleActions: "play none none reverse" },
        opacity: 0, x: 80, duration: 0.9, ease: "power3.out",
      });

      formGroupRefs.current.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 95%", toggleActions: "play none none reverse" },
          opacity: 0, y: 30, duration: 0.5, delay: i * 0.07, ease: "power2.out",
        });
      });

      gsap.from(btnRef.current, {
        scrollTrigger: { trigger: btnRef.current, start: "top 97%", toggleActions: "play none none reverse" },
        opacity: 0, scale: 0.85, duration: 0.55, ease: "back.out(2)",
      });
    });

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: form.name, from_email: form.email,
        subject: form.subject || "New Contact Message",
        message: form.message, to_name: "Aman",
      }, PUBLIC_KEY);
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus(null), 4000);
    }
  };

  const socials = [
    { icon: "𝕏",  label: "Twitter / X", href: "https://x.com/amankoli2882?s=21", handle: "Aman koli"           },
    { icon: "in", label: "LinkedIn",     href: "aman-koli-50684a36b",          handle: "Aman Koli"       },
    { icon: "⌥",  label: "GitHub",       href: "https://github.com/Aman-koli",handle: "github/aman"         },
    { icon: "✉",  label: "Email",        href: "amankoli2882@gmail.com", handle: "amankoli2882@gmail.com" },
  ];

  const wordSplit = (text) =>
    text.split(" ").map((word, i) => (
      <span key={i} className="word" style={{ display: "inline-block", marginRight: "0.28em" }}>{word}</span>
    ));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

        @keyframes shimmer { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
        @keyframes spin    { to{transform:rotate(360deg);} }
        @keyframes pop     { 0%{transform:scale(0.85);opacity:0;} 60%{transform:scale(1.06);} 100%{transform:scale(1);opacity:1;} }
        @keyframes blink   { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
        @keyframes pulse-ring {
          0%  {box-shadow:0 0 0 0 rgba(52,211,153,0.35);}
          70% {box-shadow:0 0 0 10px rgba(52,211,153,0);}
          100%{box-shadow:0 0 0 0 rgba(52,211,153,0);}
        }
        @keyframes shake {
          0%,100%{transform:translateX(0);} 20%{transform:translateX(-6px);}
          40%{transform:translateX(6px);} 60%{transform:translateX(-4px);} 80%{transform:translateX(4px);}
        }

        .contact-page {
          font-family:'DM Sans',sans-serif;
          min-height:100vh;
          padding:3rem 5rem 5rem;
          color:#fff;
          overflow-x:hidden;
        }
        .contact-inner { max-width:1100px; margin:0 auto; }

        .contact-header { margin-bottom:3rem; }
        .c-tag { font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#4b5563;display:block;margin-bottom:14px; }
        .c-title { font-family:'Syne',sans-serif;font-size:clamp(2.5rem,6vw,5rem);font-weight:800;line-height:0.95;letter-spacing:-2px;margin:0 0 16px;color:#fff;overflow:hidden;display:block; }
        .c-title em { font-style:italic;-webkit-text-stroke:1px #374151;-webkit-text-fill-color:transparent; }
        .c-sub { font-size:15px;color:#6b7280;max-width:480px;line-height:1.65; }

        .c-grid { display:grid;grid-template-columns:1fr 1.6fr;gap:28px; }

        .left-col { display:flex;flex-direction:column;gap:14px; }

        .avail-card {
          border:1px solid rgba(52,211,153,0.2);background:rgba(52,211,153,0.03);
          border-radius:16px;padding:20px 22px;display:flex;align-items:center;gap:14px;
        }
        .avail-dot { width:14px;height:14px;border-radius:50%;background:#34d399;flex-shrink:0;animation:pulse-ring 2s ease-in-out infinite,blink 2s ease-in-out infinite; }
        .avail-h { font-weight:700;font-size:14px;color:#34d399;margin:0 0 3px; }
        .avail-p { font-size:12px;color:#4b5563;margin:0; }

        .info-card {
          border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:22px;
          background:rgba(255,255,255,0.02);transition:border-color 0.25s,background 0.25s;
        }
        .info-card:hover { border-color:rgba(255,255,255,0.12);background:rgba(255,255,255,0.035); }
        .info-lbl { font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#4b5563;margin-bottom:14px; }

        .s-item { display:flex;align-items:center;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,0.05);text-decoration:none;transition:all 0.2s; }
        .s-item:last-child { border-bottom:none; }
        .s-item:hover .s-icon { background:rgba(255,255,255,0.09);color:#fff; }
        .s-item:hover .s-handle { color:#fff; }
        .s-icon { width:36px;height:36px;border-radius:8px;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.03);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#6b7280;flex-shrink:0;transition:all 0.2s; }
        .s-lbl   { font-size:12px;color:#4b5563;line-height:1;margin-bottom:2px; }
        .s-handle { font-size:13px;font-weight:600;color:#9ca3af;transition:color 0.2s; }
        .s-arrow { font-size:14px;color:#374151; }

        .resp-card { border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:22px;background:rgba(255,255,255,0.02);text-align:center; }
        .resp-icon { font-size:2rem;margin-bottom:8px; }
        .resp-h { font-family:'Syne',sans-serif;font-weight:800;font-size:1.05rem;color:#fff;margin-bottom:4px; }
        .resp-p { font-size:13px;color:#4b5563; }
        .resp-p strong { color:#9ca3af; }

        .form-card { border:1px solid rgba(255,255,255,0.08);border-radius:20px;padding:36px;background:rgba(255,255,255,0.02);position:relative;overflow:hidden; }
        .f-shimmer { position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent);background-size:200%;animation:shimmer 3s linear infinite; }
        .f-title { font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;color:#fff;letter-spacing:-0.5px;margin:0 0 5px;overflow:hidden; }
        .f-hint { font-size:13px;color:#4b5563;margin:0 0 26px; }
        .f-row { display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px; }
        .f-group { display:flex;flex-direction:column;gap:7px;margin-bottom:14px; }
        .f-lbl { font-size:11px;font-weight:700;color:#4b5563;letter-spacing:0.08em;text-transform:uppercase; }
        .f-input, .f-textarea {
          width:100%;box-sizing:border-box;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.08);
          border-radius:10px;padding:12px 16px;font-size:14px;color:#fff;font-family:'DM Sans',sans-serif;
          outline:none;resize:none;transition:border-color 0.25s,background 0.25s,box-shadow 0.25s;
        }
        .f-input::placeholder, .f-textarea::placeholder { color:#374151; }
        .f-input:focus, .f-textarea:focus { border-color:rgba(255,255,255,0.22);background:rgba(255,255,255,0.05);box-shadow:0 0 0 3px rgba(255,255,255,0.04); }
        .f-textarea { min-height:130px;line-height:1.65; }

        .submit-btn {
          width:100%;padding:14px;border-radius:12px;border:none;font-family:'Syne',sans-serif;
          font-size:15px;font-weight:700;cursor:pointer;transition:all 0.25s;
          display:flex;align-items:center;justify-content:center;gap:9px;letter-spacing:0.02em;margin-top:4px;
        }
        .submit-btn.idle { background:#fff;color:#000; }
        .submit-btn.idle:hover { background:#e5e7eb;transform:translateY(-2px);box-shadow:0 8px 28px rgba(255,255,255,0.1); }
        .submit-btn.sending { background:rgba(255,255,255,0.08);color:#6b7280;cursor:not-allowed; }
        .submit-btn.sent { background:rgba(52,211,153,0.12);color:#34d399;border:1px solid rgba(52,211,153,0.25); }
        .submit-btn.error { background:rgba(239,68,68,0.1);color:#f87171;border:1px solid rgba(239,68,68,0.2);animation:shake 0.45s ease; }
        .spinner { width:16px;height:16px;border:2px solid rgba(255,255,255,0.15);border-top-color:rgba(255,255,255,0.7);border-radius:50%;animation:spin 0.7s linear infinite; }
        .toast { margin-top:14px;padding:14px 18px;border-radius:12px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:10px;animation:pop 0.4s ease both; }
        .toast.success { border:1px solid rgba(52,211,153,0.25);background:rgba(52,211,153,0.06);color:#34d399; }
        .toast.error-toast { border:1px solid rgba(239,68,68,0.2);background:rgba(239,68,68,0.06);color:#f87171; }

        /* ── RESPONSIVE ── */
        @media (max-width: 900px) {
          .contact-page { padding: 2rem 1.5rem 3rem; }
          .c-grid { grid-template-columns: 1fr; }
          .f-row { grid-template-columns: 1fr; }
          .form-card { padding: 24px 20px; }
        }

        @media (max-width: 480px) {
          .contact-page { padding: 1.5rem 1rem 2rem; }
          .s-handle { font-size: 11px; word-break: break-all; }
        }
      `}</style>

      <div className="contact-page">
        <div className="contact-inner">

          <div className="contact-header" ref={headerRef}>
            <span className="c-tag" ref={tagRef}>// Let's connect</span>
            <h1 className="c-title">
              <SplitText text="Get In " delay={0.1} />
              <SplitText text="Touch." delay={0.25} style={{ fontStyle:"italic", WebkitTextStroke:"1px #4b5563", WebkitTextFillColor:"transparent" }} />
            </h1>
            <p className="c-sub" ref={subRef}>
              {wordSplit("Have a project, opportunity, or just want to say hi? Fill the form — I'll reply to your Gmail within 24 hours.")}
            </p>
          </div>

          <div className="c-grid">
            <div className="left-col" ref={leftColRef}>
              <div className="avail-card" ref={availRef}>
                <div className="avail-dot" />
                <div>
                  <p className="avail-h">Available for work</p>
                  <p className="avail-p">Open to freelance &amp; full-time roles</p>
                </div>
              </div>

              <div className="info-card" ref={socialsRef}>
                <p className="info-lbl">Find me on</p>
                {socials.map((s, i) => (
                  <a key={s.label} href={s.href} className="s-item" target="_blank" rel="noreferrer" ref={(el) => (socialItemRefs.current[i] = el)}>
                    <div className="s-icon">{s.icon}</div>
                    <div style={{ flex:1 }}>
                      <div className="s-lbl">{s.label}</div>
                      <div className="s-handle">{s.handle}</div>
                    </div>
                    <span className="s-arrow">↗</span>
                  </a>
                ))}
              </div>

              <div className="resp-card" ref={respRef}>
                <div className="resp-icon">⚡</div>
                <div className="resp-h">Fast Response</div>
                <p className="resp-p">Replies within <strong>24 hours</strong> on Gmail</p>
              </div>
            </div>

            <div className="form-card" ref={formRef}>
              <div className="f-shimmer" />
              <h3 className="f-title">
                <SplitText text="Send a Message" delay={0.1} triggerRef={formRef} />
              </h3>
              <p className="f-hint">Directly lands in my Gmail inbox 📬</p>

              <form onSubmit={handleSubmit} autoComplete="off">
                <div className="f-row">
                  <div className="f-group" style={{ marginBottom:0 }} ref={(el) => (formGroupRefs.current[0] = el)}>
                    <label className="f-lbl">Your Name *</label>
                    <input className="f-input" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
                  </div>
                  <div className="f-group" style={{ marginBottom:0 }} ref={(el) => (formGroupRefs.current[1] = el)}>
                    <label className="f-lbl">Email *</label>
                    <input className="f-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@gmail.com" required />
                  </div>
                </div>

                <div className="f-group" ref={(el) => (formGroupRefs.current[2] = el)}>
                  <label className="f-lbl">Subject</label>
                  <input className="f-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Project / Job / Collaboration" />
                </div>

                <div className="f-group" ref={(el) => (formGroupRefs.current[3] = el)}>
                  <label className="f-lbl">Message *</label>
                  <textarea className="f-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your idea or project..." required />
                </div>

                <button type="submit" ref={btnRef}
                  className={`submit-btn ${status === "sending" ? "sending" : status === "sent" ? "sent" : status === "error" ? "error" : "idle"}`}
                  disabled={status === "sending" || status === "sent"}
                >
                  {status === "sending" && <><div className="spinner" /> Sending to Gmail...</>}
                  {status === "sent"    && <>✓ Message Sent to Gmail!</>}
                  {status === "error"   && <>✗ Failed — Try Again</>}
                  {!status              && <>Send Message ↗</>}
                </button>

                {status === "sent"  && <div className="toast success">✓ &nbsp; Message delivered! I'll reply within 24 hours.</div>}
                {status === "error" && <div className="toast error-toast">✗ &nbsp; Something went wrong. Try again.</div>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;
