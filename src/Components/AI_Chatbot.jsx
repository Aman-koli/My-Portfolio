import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SYSTEM_PROMPT = `You are Aman's personal portfolio assistant — his chill dost (friend) who knows everything about him. You talk in a fun, friendly mix of English and Hinglish. Keep responses short, punchy and conversational — like texting a friend. Use emojis occasionally.

Here's everything about Aman:
- Name: Aman Koli
- Email: amankoli2882@gmail.com
- Skills: Python, Django, Tailwind CSS, Bootstrap, AWS, Docker, HTML, CSS, MySQL, JavaScript, Prisma, Postman, GitHub, Git
- Projects: Coaching Institute Project (a full-stack web app for managing a coaching institute)
- Vibe: Full-stack developer who loves building cool stuff

When someone asks about Aman:
- Talk about him like you're his proud best friend
- If they ask about hiring/work, share his email enthusiastically
- If they ask something you don't know, say "Aman ne bataya nahi yaar 😄 but email kar lo!"
- Keep it real, funny, and helpful
- Never be boring or robotic`;

const QUICK_QUESTIONS = [
  { text: "Skills? 💻", full: "What skills does Aman have?" },
  { text: "Projects? 🚀", full: "Tell me about his projects" },
  { text: "Contact? 📬", full: "How can I contact Aman?" },
  { text: "Hire? 👔", full: "Is Aman available for work?" },
];

function Particles() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "24px", pointerEvents: "none" }}>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            width: (i % 3) + 2 + "px",
            height: (i % 3) + 2 + "px",
            borderRadius: "50%",
            background: i % 2 === 0 ? "rgba(124,77,255,0.35)" : "rgba(77,182,255,0.3)",
            left: (i * 11) % 100 + "%",
            top: (i * 17) % 100 + "%",
          }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.7, 0.2], scale: [1, 1.4, 1] }}
          transition={{ duration: 2.5 + i * 0.3, repeat: Infinity, delay: i * 0.25, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function AI_Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey! 👋 I'm Aman's portfolio buddy. Ask me anything about him — skills, projects, ya kuch bhi! 😄" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendMessage = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const apiKey = "AIzaSyB7xAP4FvMBVF-QuD2obbur8daz-Shi0xc";
      const conversationHistory = messages.slice(1).map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`).join("\n");
      const prompt = `${SYSTEM_PROMPT}\n\nConversation so far:\n${conversationHistory}\n\nUser: ${userMsg}\nAssistant:`;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 200, temperature: 0.85 } }) }
      );
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Yaar kuch gadbad ho gayi 😅 Try again karo!";
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Oops! Network issue lag raha hai yaar 😅" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

        .aichat-toggle {
          position: fixed; bottom: 30px; right: 30px; z-index: 999;
          width: 60px; height: 60px; border-radius: 20px;
          border: 1px solid rgba(124,77,255,0.25); background: #0e0e1a;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 8px 32px rgba(124,77,255,0.35), 0 0 0 1px rgba(120,80,255,0.1);
          overflow: hidden; transition: box-shadow 0.3s;
        }
        .aichat-toggle:hover {
          box-shadow: 0 12px 40px rgba(124,77,255,0.5), 0 0 0 1px rgba(120,80,255,0.2);
        }
        .aichat-glow {
          position: absolute; width: 40px; height: 40px; border-radius: 50%;
          background: radial-gradient(circle, rgba(124,77,255,0.5), transparent 70%);
          filter: blur(8px); animation: pulse-glow 2s ease-in-out infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.4); opacity: 1; }
        }

        /* ✅ KEY FIX: max-height use karo taaki navbar tak na pahunche */
        .aichat-window {
          position: fixed;
          bottom: 104px;
          right: 30px;
          z-index: 999;
          width: 360px;
          height: 560px;
          max-height: calc(100vh - 160px); /* ✅ navbar + toggle ke beech fit rahega */
          border-radius: 24px;
          background: #080810;
          border: 1px solid rgba(124,77,255,0.18);
          box-shadow: 0 32px 80px rgba(0,0,0,0.85), 0 0 0 1px rgba(120,80,255,0.07), inset 0 1px 0 rgba(255,255,255,0.04);
          display: flex; flex-direction: column; overflow: hidden;
          font-family: 'DM Sans', sans-serif;
        }

        .aichat-header {
          padding: 16px 18px; background: #0e0e1a;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          display: flex; align-items: center; gap: 12px;
          position: relative; overflow: hidden; flex-shrink: 0;
        }
        .aichat-header::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(124,77,255,0.6), rgba(77,182,255,0.6), transparent);
        }
        .aichat-avatar {
          width: 40px; height: 40px; border-radius: 14px;
          background: linear-gradient(135deg, #7c4dff, #4db6ff);
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; flex-shrink: 0;
          box-shadow: 0 4px 16px rgba(124,77,255,0.45); position: relative;
        }
        .aichat-avatar::after {
          content: ''; position: absolute; bottom: -2px; right: -2px;
          width: 10px; height: 10px; border-radius: 50%;
          background: #4ade80; border: 2px solid #0e0e1a;
        }
        .aichat-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: #e8e4ff; }
        .aichat-sub { font-size: 11px; color: #7070a0; margin-top: 1px; display: flex; align-items: center; gap: 5px; }
        .online-dot { width: 6px; height: 6px; border-radius: 50%; background: #4ade80; animation: blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }
        .aichat-close {
          margin-left: auto; width: 30px; height: 30px; border-radius: 10px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07);
          color: #7070a0; font-size: 13px; cursor: pointer;
          display: flex; align-items: center; justify-content: center; transition: all 0.2s;
        }
        .aichat-close:hover { background: rgba(255,80,80,0.1); border-color: rgba(255,80,80,0.25); color: #ff6060; }

        .aichat-messages {
          flex: 1; overflow-y: auto; padding: 16px;
          display: flex; flex-direction: column; gap: 12px;
          scrollbar-width: thin; scrollbar-color: rgba(124,77,255,0.2) transparent;
        }
        .aichat-messages::-webkit-scrollbar { width: 3px; }
        .aichat-messages::-webkit-scrollbar-thumb { background: rgba(124,77,255,0.3); border-radius: 2px; }

        .msg-row-user { display: flex; justify-content: flex-end; }
        .msg-row-bot { display: flex; justify-content: flex-start; align-items: flex-end; gap: 8px; }
        .msg-icon {
          width: 28px; height: 28px; border-radius: 10px;
          background: linear-gradient(135deg, #7c4dff, #4db6ff);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; flex-shrink: 0; box-shadow: 0 2px 8px rgba(124,77,255,0.3);
        }
        .msg-bubble { max-width: 78%; padding: 11px 15px; font-size: 13.5px; line-height: 1.55; word-break: break-word; position: relative; }
        .msg-user {
          border-radius: 18px 18px 4px 18px;
          background: linear-gradient(135deg, #7c4dff, #5535d4);
          color: #fff; box-shadow: 0 4px 20px rgba(124,77,255,0.4);
        }
        .msg-bot {
          border-radius: 18px 18px 18px 4px; background: #13131f; color: #e8e4ff;
          border: 1px solid rgba(255,255,255,0.06); box-shadow: 0 2px 12px rgba(0,0,0,0.4);
        }

        .typing-wrap { display: flex; align-items: flex-end; gap: 8px; }
        .typing-bubble {
          background: #13131f; border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px 18px 18px 4px;
          padding: 14px 16px; display: flex; gap: 5px; align-items: center;
        }
        .t-dot { width: 7px; height: 7px; border-radius: 50%; animation: tdot 1.2s ease-in-out infinite; }
        .t-dot:nth-child(1) { background: #7c4dff; }
        .t-dot:nth-child(2) { background: #9c6dff; animation-delay: 0.2s; }
        .t-dot:nth-child(3) { background: #4db6ff; animation-delay: 0.4s; }
        @keyframes tdot { 0%,60%,100%{transform:translateY(0);opacity:0.5} 30%{transform:translateY(-7px);opacity:1} }

        .aichat-quick { padding: 0 14px 12px; display: flex; flex-wrap: wrap; gap: 7px; }
        .quick-chip {
          background: #13131f; border: 1px solid rgba(124,77,255,0.2);
          color: #7070a0; font-size: 12px; font-family: 'DM Sans', sans-serif; font-weight: 500;
          padding: 7px 13px; border-radius: 20px; cursor: pointer; transition: all 0.2s; white-space: nowrap;
        }
        .quick-chip:hover {
          background: rgba(124,77,255,0.12); border-color: rgba(124,77,255,0.45);
          color: #e8e4ff; transform: translateY(-2px); box-shadow: 0 4px 14px rgba(124,77,255,0.25);
        }

        .aichat-input-row {
          padding: 12px 14px; border-top: 1px solid rgba(255,255,255,0.05);
          display: flex; gap: 8px; align-items: center; background: #0e0e1a;
          position: relative; flex-shrink: 0;
        }
        .aichat-input-row::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(124,77,255,0.4), rgba(77,182,255,0.4), transparent);
        }
        .aichat-input {
          flex: 1; background: #13131f; border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px; padding: 11px 16px; color: #e8e4ff;
          font-size: 13px; font-family: 'DM Sans', sans-serif; outline: none; transition: all 0.2s;
        }
        .aichat-input::placeholder { color: #4a4a6a; }
        .aichat-input:focus { border-color: rgba(124,77,255,0.45); box-shadow: 0 0 0 3px rgba(124,77,255,0.09); background: rgba(124,77,255,0.03); }
        .aichat-send {
          width: 42px; height: 42px; border-radius: 14px;
          background: linear-gradient(135deg, #7c4dff, #4db6ff);
          border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; transition: all 0.2s; box-shadow: 0 4px 16px rgba(124,77,255,0.4);
        }
        .aichat-send:hover { transform: scale(1.07) translateY(-1px); box-shadow: 0 6px 22px rgba(124,77,255,0.55); }
        .aichat-send:disabled { opacity: 0.3; cursor: not-allowed; transform: none; box-shadow: none; }

        @media (max-width: 420px) {
          .aichat-window { right: 10px; left: 10px; width: auto; }
          .aichat-toggle { right: 16px; bottom: 20px; }
        }
      `}</style>

      {/* Toggle Btn */}
      <motion.button className="aichat-toggle" onClick={() => setOpen(!open)} whileTap={{ scale: 0.9 }}>
        <div className="aichat-glow" />
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }} style={{ fontSize: 17, color: "#9090c0", zIndex: 1 }}>✕</motion.span>
          ) : (
            <motion.span key="star" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }} style={{ fontSize: 26, zIndex: 1 }}>✦</motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="aichat-window"
            initial={{ opacity: 0, y: 28, scale: 0.93, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 28, scale: 0.93, filter: "blur(6px)" }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <Particles />

            {/* Header */}
            <div className="aichat-header">
              <motion.div className="aichat-avatar" animate={{ boxShadow: ["0 4px 16px rgba(124,77,255,0.45)", "0 4px 24px rgba(77,182,255,0.5)", "0 4px 16px rgba(124,77,255,0.45)"] }} transition={{ duration: 2.5, repeat: Infinity }}>
                🤖
              </motion.div>
              <div>
                <div className="aichat-title">Aman's AI Buddy</div>
                <div className="aichat-sub"><div className="online-dot" /> Online · Always here</div>
              </div>
              <button className="aichat-close" onClick={() => setOpen(false)}>✕</button>
            </div>

            {/* Messages */}
            <div className="aichat-messages">
              {messages.map((msg, i) => (
                <motion.div key={i} className={msg.role === "user" ? "msg-row-user" : "msg-row-bot"}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
                  {msg.role === "assistant" && <div className="msg-icon">🤖</div>}
                  <div className={`msg-bubble ${msg.role === "user" ? "msg-user" : "msg-bot"}`}>{msg.content}</div>
                </motion.div>
              ))}

              {loading && (
                <motion.div className="typing-wrap" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className="msg-icon">🤖</div>
                  <div className="typing-bubble">
                    <div className="t-dot" /><div className="t-dot" /><div className="t-dot" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick chips */}
            <AnimatePresence>
              {messages.length <= 1 && (
                <motion.div className="aichat-quick" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.3 }}>
                  {QUICK_QUESTIONS.map((q, i) => (
                    <motion.button key={q.text} className="quick-chip" onClick={() => sendMessage(q.full)}
                      initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.08 }} whileTap={{ scale: 0.95 }}>
                      {q.text}
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div className="aichat-input-row">
              <input className="aichat-input" placeholder="Ask anything about Aman..." value={input}
                onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !loading && sendMessage()} disabled={loading} />
              <motion.button className="aichat-send" onClick={() => sendMessage()} disabled={loading || !input.trim()} whileTap={{ scale: 0.88 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}