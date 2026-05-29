import React, { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Routing from "./Router/Routing";
import AI_Chatbot from "./Components/AI_Chatbot";
import { BrowserRouter } from "react-router-dom";

const WavyBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden bg-[#060606]">
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
    >
      <rect width="1200" height="700" fill="#060606" />
      <defs>
        <radialGradient id="centerGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#2a2a2a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#060606" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#centerGlow)" />
      {[
        "M-100,200 C200,100 400,300 700,200 C900,150 1100,250 1300,180",
        "M-100,250 C200,150 400,350 700,250 C900,200 1100,300 1300,230",
        "M-100,300 C200,200 400,400 700,300 C900,250 1100,350 1300,280",
        "M-100,350 C200,250 400,450 700,350 C900,300 1100,400 1300,330",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      ))}
    </svg>
  </div>
);

function App() {
  useEffect(() => {
    // Neko cat load karo
    const script = document.createElement("script");
    script.src = "https://unpkg.com/neko.js/dist/neko.min.js";
    script.async = true;
    script.onload = () => {
      new window.Neko({
        nekoSpeed: 10,
      });
    };
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="relative min-h-screen text-white">
        <WavyBackground />
        <Navbar />
        <div className="pt-16 md:pt-32 px-0">
          <Routing />
        </div>
        <AI_Chatbot />
      </div>
    </BrowserRouter>
  );
}

export default App;
