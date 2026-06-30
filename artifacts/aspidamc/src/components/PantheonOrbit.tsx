import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const FACTIONS = [
  { glyph: "⚡", name: "OLYMPUS",     sub: "House of Sky",    description: "Sovereign, proud, relentless. Those who fly highest fall the hardest.",       perk: "LIGHTNING STRIKE" },
  { glyph: "🔱", name: "THE DEPTHS",  sub: "House of Ocean",  description: "Patience is the weapon. They strike from below when the tide turns.",           perk: "WATER BREATHING" },
  { glyph: "⚔",  name: "ARES",        sub: "House of War",    description: "No fortress holds. Born for the front line — live and die by the blade.",       perk: "+15% MELEE DMG" },
  { glyph: "🦉", name: "ATHENA",      sub: "House of Wisdom", description: "Strategy, traps, outmaneuvering. The grey-eyed goddess rewards patience.",       perk: "REVEAL ENEMIES" },
  { glyph: "💀", name: "HADES",       sub: "House of Death",  description: "Grows stronger with each death — friend's and foe's alike. Inevitable.",        perk: "SOUL HARVEST" },
  { glyph: "☀",  name: "HELIOS",      sub: "House of Sun",    description: "Light is fuel. They dominate open terrain and exposed enemies at dawn.",         perk: "DAYLIGHT SPRINT" },
];

// Fixed orbital radius — glyphs never move position, only opacity/weight changes
const ORBITAL_RADIUS = 260;

function orbitalXY(index: number, total: number): { x: number; y: number } {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.cos(angle) * ORBITAL_RADIUS,
    y: Math.sin(angle) * ORBITAL_RADIUS,
  };
}

export function PantheonOrbit() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleScroll = () => {
      const container = document.getElementById("pantheon-container");
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScroll = rect.height - window.innerHeight;
      if (scrolled < 0 || totalScroll <= 0) return;
      const progress = Math.min(1, Math.max(0, scrolled / totalScroll));
      const index = Math.min(FACTIONS.length - 1, Math.floor(progress * FACTIONS.length));
      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  // Mobile: simple stacked list
  if (isMobile) {
    return (
      <div className="w-full bg-[#0A0908] py-20 px-6 space-y-10">
        <h2 className="font-cinzel text-[#D4B14A] text-2xl tracking-[0.2em] text-center border-b border-[#2A2620] pb-6 mb-12">
          THE PANTHEON
        </h2>
        {FACTIONS.map((f, i) => (
          <div key={i} className="flex flex-col items-center text-center border border-[#2A2620] bg-[#131210] p-6">
            <span className="text-3xl mb-3" style={{ color: "#D4B14A" }}>{f.glyph}</span>
            <h3 className="font-cinzel text-xl tracking-widest mb-1" style={{ color: "#D4B14A" }}>{f.name}</h3>
            <p className="font-serif text-sm italic mb-3" style={{ color: "#E8E2D0", opacity: 0.55 }}>{f.sub}</p>
            <p className="font-serif text-sm leading-relaxed mb-5" style={{ color: "#E8E2D0" }}>{f.description}</p>
            <span className="font-mono text-[10px] uppercase border border-[#D4B14A]/50 px-3 py-1 tracking-widest" style={{ color: "#D4B14A" }}>
              {f.perk}
            </span>
          </div>
        ))}
      </div>
    );
  }

  // Desktop: sticky + tall scroll container
  // Glyphs are FIXED in their orbital positions — only opacity/brightness changes.
  // Central content panel crossfades via pure opacity (no scale/zoom/translate toward camera).
  return (
    <div id="pantheon-container" style={{ height: "700vh", backgroundColor: "#0A0908" }}>
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">

        {/* Section label — top center */}
        <div className="absolute top-10 left-0 right-0 flex items-center justify-center gap-6 pointer-events-none" style={{ opacity: 0.5 }}>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: "#2A2620" }} />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: "#D4B14A" }}>
            THE PANTHEON
          </span>
          <div className="h-px flex-1 max-w-[80px]" style={{ background: "#2A2620" }} />
        </div>

        {/* Orbital ring decorations — static SVG circles, purely decorative */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="260" stroke="#D4B14A" strokeWidth="0.5" strokeOpacity="0.12" />
            <circle cx="300" cy="300" r="200" stroke="#2A2620" strokeWidth="0.5" strokeOpacity="0.3" />
          </svg>
        </div>

        {/* Fixed orbital glyphs — position NEVER changes.
            Only opacity and font weight shift to indicate active state.
            NO translateX/Y animation, NO radius change. */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {FACTIONS.map((f, i) => {
            const { x, y } = orbitalXY(i, FACTIONS.length);
            const isActive = i === activeIndex;
            return (
              <div
                key={i}
                className="absolute flex flex-col items-center gap-1 transition-all duration-500"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  opacity: isActive ? 1 : 0.22,
                  filter: isActive ? "drop-shadow(0 0 8px rgba(212,177,74,0.6))" : "none",
                }}
              >
                <span
                  className="transition-all duration-500"
                  style={{
                    fontSize: isActive ? "1.6rem" : "1.1rem",
                    color: "#D4B14A",
                    lineHeight: 1,
                  }}
                >
                  {f.glyph}
                </span>
                {isActive && (
                  <span className="font-mono text-[8px] tracking-widest" style={{ color: "#D4B14A", opacity: 0.7 }}>
                    {f.name}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Central content — pure opacity crossfade, no scale toward camera */}
        <div className="relative z-20 flex flex-col items-center text-center max-w-md px-8 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="flex flex-col items-center"
            >
              <div
                className="text-5xl mb-5"
                style={{ color: "#D4B14A", filter: "drop-shadow(0 0 12px rgba(212,177,74,0.4))" }}
              >
                {FACTIONS[activeIndex].glyph}
              </div>
              <h2
                className="font-cinzel text-4xl tracking-[0.15em] mb-2 font-bold"
                style={{ color: "#D4B14A" }}
              >
                {FACTIONS[activeIndex].name}
              </h2>
              <p
                className="font-serif italic text-sm mb-5"
                style={{ color: "#E8E2D0", opacity: 0.5 }}
              >
                {FACTIONS[activeIndex].sub}
              </p>
              <div className="w-10 h-px mb-5" style={{ background: "#D4B14A", opacity: 0.3 }} />
              <p
                className="font-serif text-base leading-relaxed mb-8"
                style={{ color: "#E8E2D0", opacity: 0.88 }}
              >
                {FACTIONS[activeIndex].description}
              </p>
              <div
                className="font-mono text-[11px] uppercase tracking-widest border px-4 py-2"
                style={{ color: "#D4B14A", borderColor: "rgba(212,177,74,0.4)", background: "rgba(212,177,74,0.05)" }}
              >
                {FACTIONS[activeIndex].perk}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Faction counter — bottom center */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2 pointer-events-none">
          {FACTIONS.map((_, i) => (
            <div
              key={i}
              className="transition-all duration-400"
              style={{
                width: i === activeIndex ? 20 : 6,
                height: 1,
                background: i === activeIndex ? "#D4B14A" : "#2A2620",
              }}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
