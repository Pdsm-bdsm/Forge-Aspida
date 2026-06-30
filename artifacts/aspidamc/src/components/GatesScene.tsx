import { useEffect, useState } from "react";

// SERVER DETAILS — edit these placeholders
const SERVER_IP = "play.aspidamc.net";
const SERVER_VERSION = "1.21.x";
const SERVER_MODE = "Factions PvP";
const SERVER_PLAYERS = "0 / 200";

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

// Map progress within a sub-range [from, to] to 0→1
function subRange(progress: number, from: number, to: number) {
  return clamp((progress - from) / (to - from), 0, 1);
}

function JoinPanel({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
  return (
    <div className="flex flex-col items-center text-center w-full max-w-2xl mx-auto px-6">
      <h2
        className="font-cinzel text-3xl md:text-4xl tracking-[0.2em] font-bold mb-8"
        style={{ color: "#D4B14A" }}
      >
        RAISE YOUR SHIELD
      </h2>

      <div className="w-full h-px mb-8" style={{ background: "rgba(212,177,74,0.25)" }} />

      <p
        className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
        style={{ color: "#E8E2D0", opacity: 0.55 }}
      >
        Server Address
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-5 mb-8">
        <span
          className="font-mono text-2xl md:text-3xl font-bold"
          style={{ color: "#D4B14A" }}
          data-testid="text-server-ip"
        >
          {SERVER_IP}
        </span>
        <button
          onClick={onCopy}
          data-testid="button-copy-ip"
          className="font-cinzel text-xs tracking-widest uppercase px-6 py-2 border transition-all"
          style={{
            color: "#D4B14A",
            borderColor: "rgba(212,177,74,0.45)",
            background: "transparent",
            minWidth: 130,
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(212,177,74,0.08)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          {copied ? "COPIED ✓" : "COPY IP"}
        </button>
      </div>

      <div className="w-full h-px mb-8" style={{ background: "rgba(212,177,74,0.25)" }} />

      <div className="flex flex-wrap justify-center gap-10 md:gap-16">
        {[
          { label: "VERSION", value: SERVER_VERSION },
          { label: "MODE",    value: SERVER_MODE },
          { label: "PLAYERS", value: SERVER_PLAYERS },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center">
            <span
              className="font-mono text-[9px] uppercase tracking-[0.25em] mb-1"
              style={{ color: "#D4B14A" }}
            >
              {label}
            </span>
            <span className="font-mono text-sm" style={{ color: "#E8E2D0" }}>
              {value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GatesScene() {
  const [isMobile, setIsMobile]   = useState(false);
  const [progress, setProgress]   = useState(0);
  const [copied, setCopied]       = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const handleScroll = () => {
      const container = document.getElementById("gates-container");
      if (!container) return;
      const rect       = container.getBoundingClientRect();
      const scrolled   = -rect.top;
      const totalScroll = rect.height - window.innerHeight;
      if (totalScroll <= 0) return;
      setProgress(clamp(scrolled / totalScroll, 0, 1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobile]);

  const copyIp = () => {
    navigator.clipboard.writeText(SERVER_IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mobile: static, normally-scrolling join panel
  if (isMobile) {
    return (
      <div
        className="w-full py-28 px-6 border-t"
        style={{ background: "#0A0908", borderColor: "rgba(212,177,74,0.18)" }}
      >
        <JoinPanel onCopy={copyIp} copied={copied} />
      </div>
    );
  }

  // --- Crossfade layer opacities ---
  // Layer 0 — "THE GATES" inscription: visible 0→0.45, fade out 0.45→0.65
  const inscriptionOpacity = 1 - subRange(progress, 0.35, 0.65);

  // Layer 1 — horizontal bronze beam + glow: fade in 0.2→0.4, hold, fade out 0.55→0.75
  const beamIn  = subRange(progress, 0.2, 0.42);
  const beamOut = 1 - subRange(progress, 0.55, 0.75);
  const beamOpacity = Math.min(beamIn, beamOut);

  // Layer 2 — join panel: fade in 0.6→0.85, stays at 1 through end
  const panelOpacity = subRange(progress, 0.6, 0.85);

  return (
    <div
      id="gates-container"
      style={{ height: "400vh", backgroundColor: "#0A0908" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0A0908] flex items-center justify-center">

        {/* ── LAYER 0: Gate inscription ─────────────────────────────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: inscriptionOpacity, transition: "opacity 0.1s linear" }}
        >
          {/* Thin vertical stone-pillar lines at left/right edges */}
          <div
            className="absolute left-16 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent 0%, #2A2620 20%, #2A2620 80%, transparent 100%)" }}
          />
          <div
            className="absolute left-20 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(42,38,32,0.4) 20%, rgba(42,38,32,0.4) 80%, transparent 100%)" }}
          />
          <div
            className="absolute right-16 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent 0%, #2A2620 20%, #2A2620 80%, transparent 100%)" }}
          />
          <div
            className="absolute right-20 top-0 bottom-0 w-px"
            style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(42,38,32,0.4) 20%, rgba(42,38,32,0.4) 80%, transparent 100%)" }}
          />

          {/* Section inscription */}
          <div className="flex items-center gap-8">
            <div className="h-px w-24" style={{ background: "rgba(212,177,74,0.2)" }} />
            <div className="text-center">
              <p className="font-mono text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: "#D4B14A", opacity: 0.5 }}>
                03 — GATES
              </p>
              <h2
                className="font-cinzel text-4xl md:text-5xl tracking-[0.35em] font-bold"
                style={{ color: "#D4B14A", opacity: 0.85 }}
              >
                THE GATES
              </h2>
            </div>
            <div className="h-px w-24" style={{ background: "rgba(212,177,74,0.2)" }} />
          </div>
        </div>

        {/* ── LAYER 1: Bronze beam — the "gate opening" light ───────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ opacity: beamOpacity, transition: "opacity 0.1s linear" }}
        >
          {/* Horizontal expanding beam line */}
          <div className="relative w-full flex items-center justify-center">
            <div
              className="h-px"
              style={{
                width: `${40 + beamOpacity * 40}%`,
                background: "linear-gradient(to right, transparent, #D4B14A, transparent)",
                boxShadow: "0 0 20px 4px rgba(212,177,74,0.3)",
                transition: "width 0.1s linear",
              }}
            />
          </div>
          {/* Radial glow behind the beam */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: `radial-gradient(ellipse 50% 30% at 50% 50%, rgba(212,177,74,${0.06 * beamOpacity}) 0%, transparent 70%)`,
            }}
          />
        </div>

        {/* ── LAYER 2: Join panel — revealed content ────────────────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center px-6"
          style={{
            opacity: panelOpacity,
            transition: "opacity 0.1s linear",
            pointerEvents: panelOpacity > 0.7 ? "auto" : "none",
          }}
        >
          {/* Subtle background glow behind the panel */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,177,74,${0.04 * panelOpacity}) 0%, transparent 70%)`,
            }}
          />
          <div
            className="relative border p-10 md:p-14 w-full max-w-2xl"
            style={{
              borderColor: "rgba(212,177,74,0.2)",
              background: "rgba(19,18,16,0.7)",
            }}
          >
            <JoinPanel onCopy={copyIp} copied={copied} />
          </div>
        </div>

      </div>
    </div>
  );
}
