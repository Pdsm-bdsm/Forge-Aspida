import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";

const FACTIONS = [
  { glyph: "⚡", name: "OLYMPUS", sub: "House of Sky", description: "Sovereign, proud, relentless. Those who fly highest fall the hardest.", perk: "LIGHTNING STRIKE" },
  { glyph: "🔱", name: "THE DEPTHS", sub: "House of Ocean", description: "Patience is the weapon. They strike from below when the tide turns.", perk: "WATER BREATHING" },
  { glyph: "⚔", name: "ARES", sub: "House of War", description: "No fortress holds. Born for the front line — live and die by the blade.", perk: "+15% MELEE DMG" },
  { glyph: "🦉", name: "ATHENA", sub: "House of Wisdom", description: "Strategy, traps, outmaneuvering. The grey-eyed goddess rewards patience.", perk: "REVEAL ENEMIES" },
  { glyph: "💀", name: "HADES", sub: "House of Death", description: "Grows stronger with each death — friend's and foe's alike. Inevitable.", perk: "SOUL HARVEST" },
  { glyph: "☀", name: "HELIOS", sub: "House of Sun", description: "Light is fuel. They dominate open terrain and exposed enemies at dawn.", perk: "DAYLIGHT SPRINT" },
];

export function PantheonOrbit() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    
    const handleScroll = () => {
      const container = document.getElementById("pantheon-container");
      if (!container) return;
      
      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = rect.height - window.innerHeight;
      
      if (scrolled >= 0 && scrolled <= totalScroll) {
        const progress = scrolled / totalScroll;
        const index = Math.min(
          FACTIONS.length - 1,
          Math.max(0, Math.floor(progress * FACTIONS.length))
        );
        setActiveIndex(index);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  if (isMobile) {
    return (
      <div className="w-full bg-[#0A0908] py-20 px-6 space-y-12">
        <h2 className="font-cinzel text-[#D4B14A] text-2xl tracking-[0.2em] text-center border-b border-[#2A2620] pb-6 mb-12">THE PANTHEON</h2>
        {FACTIONS.map((f, i) => (
          <div key={i} className="flex flex-col items-center text-center border border-[#2A2620] bg-[#131210] p-6 rounded-none">
            <span className="text-4xl mb-4" style={{ color: "#D4B14A" }}>{f.glyph}</span>
            <h3 className="font-cinzel text-2xl" style={{ color: "#D4B14A" }}>{f.name}</h3>
            <p className="font-serif text-sm italic mb-4" style={{ color: "#E8E2D0", opacity: 0.6 }}>{f.sub}</p>
            <p className="font-serif text-base mb-6" style={{ color: "#E8E2D0" }}>{f.description}</p>
            <span className="font-mono text-[10px] uppercase border border-[#D4B14A] px-3 py-1" style={{ color: "#D4B14A" }}>
              {f.perk}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div id="pantheon-container" style={{ height: "700vh", backgroundColor: "#0A0908" }}>
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Orbital Ring Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <div className="w-[60vh] h-[60vh] rounded-full border border-[#D4B14A] absolute" />
          <div className="w-[80vh] h-[80vh] rounded-full border border-[#2A2620] absolute" />
        </div>

        {/* Orbiting Glyphs */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {FACTIONS.map((f, i) => {
            const isActive = i === activeIndex;
            const angle = (i - activeIndex) * (Math.PI * 2) / FACTIONS.length - Math.PI / 2;
            const radius = isActive ? 0 : 350; // px
            
            return (
              <motion.div
                key={i}
                className="absolute flex items-center justify-center transition-all duration-1000 ease-[cubic-bezier(0.23,1,0.32,1)]"
                style={{
                  transform: `translate(${Math.cos(angle) * radius}px, ${Math.sin(angle) * radius}px)`,
                  opacity: isActive ? 0 : 0.3,
                  fontSize: isActive ? "4rem" : "1.5rem",
                  color: "#D4B14A",
                  zIndex: isActive ? 0 : 10
                }}
              >
                {f.glyph}
              </motion.div>
            );
          })}
        </div>

        {/* Active Content */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-lg px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="text-6xl mb-6 drop-shadow-[0_0_15px_rgba(212,177,74,0.5)]" style={{ color: "#D4B14A" }}>
                {FACTIONS[activeIndex].glyph}
              </div>
              <h2 className="font-cinzel text-5xl tracking-[0.15em] mb-2 drop-shadow-[0_0_10px_rgba(212,177,74,0.3)]" style={{ color: "#D4B14A" }}>
                {FACTIONS[activeIndex].name}
              </h2>
              <p className="font-serif italic text-lg mb-6" style={{ color: "#E8E2D0", opacity: 0.5 }}>
                {FACTIONS[activeIndex].sub}
              </p>
              <div className="w-12 h-px bg-[#D4B14A] mb-6 opacity-30" />
              <p className="font-serif text-lg leading-relaxed mb-10" style={{ color: "#E8E2D0" }}>
                {FACTIONS[activeIndex].description}
              </p>
              <div className="font-mono text-xs uppercase tracking-widest border border-[#D4B14A] px-4 py-2 bg-[#D4B14A]/10" style={{ color: "#D4B14A" }}>
                {FACTIONS[activeIndex].perk}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}