import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function GatesScene() {
  const [isMobile, setIsMobile] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const container = document.getElementById("gates-container");
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = rect.height - window.innerHeight;

      if (scrolled >= 0 && scrolled <= totalScroll) {
        setProgress(scrolled / totalScroll);
      } else if (scrolled < 0) {
        setProgress(0);
      } else if (scrolled > totalScroll) {
        setProgress(1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  const copyIp = () => {
    navigator.clipboard.writeText("play.aspidamc.net");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const JoinPanel = () => (
    <div className="flex flex-col items-center text-center">
      <h2 className="font-cinzel text-3xl md:text-4xl tracking-[0.2em] font-bold mb-8" style={{ color: "#D4B14A" }}>
        RAISE YOUR SHIELD
      </h2>
      <div className="w-full h-px bg-[#D4B14A] opacity-30 mb-8" />
      <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: "#E8E2D0", opacity: 0.6 }}>
        SERVER ADDRESS
      </p>
      <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
        <h3 className="font-mono text-3xl md:text-4xl font-bold" style={{ color: "#D4B14A" }}>
          play.aspidamc.net
        </h3>
        <button
          onClick={copyIp}
          className="bg-transparent border border-[#D4B14A] text-[#D4B14A] font-cinzel text-sm tracking-wider px-6 py-2 transition-all hover:bg-[#D4B14A]/10 min-w-[140px] uppercase rounded-none"
        >
          {copied ? "COPIED ✓" : "COPY IP"}
        </button>
      </div>
      <div className="w-full h-px bg-[#D4B14A] opacity-30 mb-8" />
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "#D4B14A" }}>VERSION</span>
          <span className="font-mono text-sm" style={{ color: "#E8E2D0" }}>1.21.x</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "#D4B14A" }}>MODE</span>
          <span className="font-mono text-sm" style={{ color: "#E8E2D0" }}>Factions PvP</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-mono text-[10px] uppercase tracking-wider mb-1" style={{ color: "#D4B14A" }}>PLAYERS</span>
          <span className="font-mono text-sm" style={{ color: "#E8E2D0" }}>0 / 200</span>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="w-full bg-[#0A0908] py-32 px-6 border-t border-[#D4B14A]/20 relative z-20">
        <JoinPanel />
      </div>
    );
  }

  // Phase 1 (0-40%): text visible, gates closed.
  // Phase 2 (40-100%): gates open, text fades, panel reveals.
  const phase1 = Math.min(progress / 0.4, 1);
  const phase2 = Math.max((progress - 0.4) / 0.6, 0);

  const gateTranslate = phase2 * 100; // %
  const textOpacity = 1 - phase2 * 2;
  const panelOpacity = phase2;
  const glowIntensity = phase2;

  return (
    <div id="gates-container" style={{ height: "400vh", backgroundColor: "#0A0908" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0908]">
        
        {/* The Gates */}
        <div className="absolute inset-0 z-30 pointer-events-none flex">
          {/* Left Gate */}
          <div 
            className="w-1/2 h-full border-r-2 border-[#131210] flex items-center justify-end pr-4"
            style={{ 
              transform: `translateX(-${gateTranslate}%)`,
              background: "linear-gradient(90deg, #0A0908 0%, #131210 100%)",
              boxShadow: "inset -10px 0 30px rgba(0,0,0,0.8)"
            }}
          >
            <div className="w-px h-full bg-[#2A2620] absolute right-8 opacity-30" />
            <div className="w-px h-full bg-[#2A2620] absolute right-16 opacity-10" />
          </div>
          {/* Right Gate */}
          <div 
            className="w-1/2 h-full border-l-2 border-[#131210] flex items-center justify-start pl-4"
            style={{ 
              transform: `translateX(${gateTranslate}%)`,
              background: "linear-gradient(-90deg, #0A0908 0%, #131210 100%)",
              boxShadow: "inset 10px 0 30px rgba(0,0,0,0.8)"
            }}
          >
            <div className="w-px h-full bg-[#2A2620] absolute left-8 opacity-30" />
            <div className="w-px h-full bg-[#2A2620] absolute left-16 opacity-10" />
          </div>
        </div>

        {/* Closed Gates Label */}
        <div 
          className="absolute inset-0 z-40 flex items-center justify-center pointer-events-none"
          style={{ opacity: Math.max(0, textOpacity) }}
        >
          <div className="flex items-center gap-6">
            <div className="w-24 h-px bg-[#D4B14A] opacity-20" />
            <h2 className="font-cinzel text-4xl tracking-[0.4em] font-bold" style={{ color: "#D4B14A", opacity: 0.8 }}>
              THE GATES
            </h2>
            <div className="w-24 h-px bg-[#D4B14A] opacity-20" />
          </div>
        </div>

        {/* Background Glow when opening */}
        <div 
          className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          style={{ opacity: glowIntensity }}
        >
          <div className="w-[80vw] h-[80vh] bg-[#D4B14A] blur-[150px] opacity-10 rounded-full" />
        </div>

        {/* Revealed Content */}
        <div 
          className="absolute inset-0 z-20 flex items-center justify-center px-6"
          style={{ 
            opacity: panelOpacity,
            transform: `scale(${0.9 + panelOpacity * 0.1})`,
            pointerEvents: phase2 > 0.8 ? "auto" : "none"
          }}
        >
          <div className="max-w-3xl w-full bg-[#131210]/80 backdrop-blur-md border border-[#2A2620] p-12">
            <JoinPanel />
          </div>
        </div>

      </div>
    </div>
  );
}