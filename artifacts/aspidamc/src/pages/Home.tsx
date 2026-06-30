import { useState, useEffect, useRef } from "react";
import { ShieldScene } from "@/components/ShieldScene";
import { LoadingScreen } from "@/components/LoadingScreen";
import { NavCrest } from "@/components/NavCrest";
import { SectionProgress } from "@/components/SectionProgress";
import { PantheonOrbit } from "@/components/PantheonOrbit";
import { GatesScene } from "@/components/GatesScene";
import { SiDiscord, SiX, SiMinetest } from "react-icons/si";

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v));
}

export default function Home() {
  const [isLoading,     setIsLoading]     = useState(true);
  const [navScrolled,   setNavScrolled]   = useState(false);
  const [activeSection, setActiveSection] = useState(0);
  const [forgeProgress, setForgeProgress] = useState(0);

  const forgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setNavScrolled(scrollY > 50);

      // --- Forge crossfade progress ---
      if (forgeRef.current) {
        const el          = forgeRef.current;
        const scrolled    = scrollY - el.offsetTop;
        const totalScroll = el.offsetHeight - window.innerHeight;
        setForgeProgress(clamp(scrolled / totalScroll, 0, 1));
      }

      // --- Active section for SectionProgress ---
      const pantheon = document.getElementById("pantheon");
      const gates    = document.getElementById("gates");
      const mid      = scrollY + window.innerHeight * 0.5;

      if (gates    && mid >= gates.offsetTop)    { setActiveSection(2); return; }
      if (pantheon && mid >= pantheon.offsetTop) { setActiveSection(1); return; }
      setActiveSection(0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Layer opacities driven by forgeProgress (0 → 1 as user scrolls through forge)
  // Hero content (title + tagline + CTAs): full at progress 0, gone by 0.55
  const heroContentOpacity  = clamp(1 - forgeProgress / 0.5, 0, 1);
  // Scroll indicator: visible only at the very start
  const scrollHintOpacity   = clamp(1 - forgeProgress / 0.15, 0, 1);

  return (
    <div className="bg-[#0A0908] text-[#E8E2D0] overflow-x-hidden scanlines">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Fixed chrome — never scrolls, never shifts */}
      <NavCrest scrolled={navScrolled} />
      <SectionProgress active={activeSection} />

      {/* ══════════════════════════════════════════════════════════════════
          01 — THE FORGE
          Tall scroll container: 280vh. Sticky inner fills the viewport.
          Scroll progress drives opacity crossfades ONLY — camera never moves.
      ══════════════════════════════════════════════════════════════════ */}
      <div
        id="forge"
        ref={forgeRef}
        style={{ height: "280vh", backgroundColor: "#0A0908" }}
      >
        <div
          className="sticky top-0 overflow-hidden"
          style={{ height: "100vh", width: "100%" }}
        >
          {/* Background: shield scene (WebGL or CSS fallback) — always present */}
          <ShieldScene />

          {/* Bottom gradient bleed — always present */}
          <div
            className="absolute bottom-0 left-0 right-0 pointer-events-none z-10"
            style={{
              height: "25vh",
              background: "linear-gradient(to top, #0A0908 0%, transparent 100%)",
            }}
          />

          {/* ── LAYER A: Hero content ──
              Fades out as forge progress increases.
              Pure opacity — NO translateY, NO scale. */}
          <div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 pt-14 pointer-events-none"
            style={{ opacity: heroContentOpacity, transition: "opacity 0.05s linear" }}
          >
            <h1
              className="font-cinzel font-black tracking-[0.2em] mb-6"
              style={{
                fontSize: "clamp(3rem, 9vw, 7rem)",
                color: "#D4B14A",
                textShadow: "0 0 50px rgba(212,177,74,0.25)",
              }}
            >
              ASPIDAMC
            </h1>

            <div
              className="mb-6"
              style={{ width: 100, height: 1, background: "rgba(212,177,74,0.35)" }}
            />

            <p
              className="font-serif italic mb-10"
              style={{
                fontSize: "clamp(0.9rem, 2vw, 1.15rem)",
                color: "#E8E2D0",
                opacity: 0.85,
                maxWidth: "36rem",
              }}
            >
              Raise your shield. Choose your house. War is coming to Olympus.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-5"
              style={{ pointerEvents: heroContentOpacity > 0.3 ? "auto" : "none" }}
            >
              <a
                href="#gates"
                data-testid="link-hero-join"
                className="font-cinzel text-sm tracking-[0.12em] uppercase px-8 py-3 border transition-colors"
                style={{ color: "#D4B14A", borderColor: "rgba(212,177,74,0.5)", background: "transparent" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(212,177,74,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                JOIN THE SERVER
              </a>
              <a
                href="#pantheon"
                data-testid="link-hero-pantheon"
                className="font-cinzel text-sm tracking-[0.12em] uppercase px-8 py-3 border transition-colors"
                style={{ color: "#D4B14A", borderColor: "rgba(212,177,74,0.5)", background: "transparent" }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(212,177,74,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                VIEW THE PANTHEON
              </a>
            </div>
          </div>

          {/* ── LAYER B: Scroll hint ── fades out almost immediately */}
          <div
            className="absolute bottom-10 left-0 right-0 z-20 flex justify-center pointer-events-none"
            style={{ opacity: scrollHintOpacity, transition: "opacity 0.05s linear" }}
          >
            <span
              className="font-mono text-xs animate-bounce"
              style={{ color: "#D4B14A", opacity: 0.6, letterSpacing: "0.2em" }}
            >
              ↓ SCROLL
            </span>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          02 — THE PANTHEON
          PantheonOrbit is itself a tall scroll container with sticky inner.
      ══════════════════════════════════════════════════════════════════ */}
      <section id="pantheon" style={{ backgroundColor: "#0A0908" }}>
        <PantheonOrbit />
      </section>

      {/* ══════════════════════════════════════════════════════════════════
          03 — THE GATES
          GatesScene is itself a tall scroll container with sticky inner.
      ══════════════════════════════════════════════════════════════════ */}
      <section id="gates" style={{ backgroundColor: "#0A0908" }}>
        <GatesScene />
      </section>

      {/* Footer — normal flow after all pinned sections release */}
      <footer
        className="py-8 px-6 md:px-12 relative z-30"
        style={{ background: "#080706", borderTop: "1px solid #2A2620" }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div
            className="font-cinzel text-sm font-bold tracking-[0.3em]"
            style={{ color: "#D4B14A" }}
          >
            ASPIDAMC
          </div>

          <div className="flex gap-8">
            {[
              { href: "#discord", label: "Discord", Icon: SiDiscord, testId: "link-footer-discord" },
              { href: "#twitter", label: "Twitter",  Icon: SiX,       testId: "link-footer-twitter" },
              { href: "#store",   label: "Store",    Icon: SiMinetest, testId: "link-footer-store"  },
            ].map(({ href, label, Icon, testId }) => (
              <a
                key={label}
                href={href}
                data-testid={testId}
                className="flex items-center gap-2 group"
              >
                <Icon className="text-xs" style={{ color: "rgba(232,226,208,0.5)" }} />
                <span
                  className="font-mono text-[0.6rem] uppercase tracking-widest transition-colors"
                  style={{ color: "rgba(232,226,208,0.5)" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#D4B14A")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(232,226,208,0.5)")}
                >
                  {label}
                </span>
              </a>
            ))}
          </div>

          <div className="font-serif text-[0.65rem]" style={{ color: "rgba(232,226,208,0.35)" }}>
            © 2024 AspidaMC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
