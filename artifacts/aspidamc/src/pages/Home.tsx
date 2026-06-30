import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Nav } from "@/components/Nav";
import { PatternASection } from "@/components/PatternASection";
import { PatternBSection } from "@/components/PatternBSection";
import { NotchedCard } from "@/components/NotchedCard";
import { CollageSection } from "@/components/CollageSection";
import { DarkFooter } from "@/components/DarkFooter";

// ── FACTION DATA ──────────────────────────────────────────────────────────────
const FACTIONS = [
  { glyph: "⚡", name: "OLYMPUS",    sub: "House of Sky",    description: "Sovereign, proud, relentless. Those who fly highest fall the hardest.",    perk: "LIGHTNING STRIKE", num: "01" },
  { glyph: "🔱", name: "THE DEPTHS", sub: "House of Ocean",  description: "Patience is the weapon. They strike from below when the tide turns.",      perk: "WATER BREATHING",  num: "02" },
  { glyph: "⚔",  name: "ARES",       sub: "House of War",    description: "No fortress holds. Born for the front line — live and die by the blade.", perk: "+15% MELEE DMG",   num: "03" },
  { glyph: "🦉", name: "ATHENA",     sub: "House of Wisdom", description: "Strategy, traps, outmaneuvering. The grey-eyed goddess rewards patience.", perk: "REVEAL ENEMIES",   num: "04" },
  { glyph: "💀", name: "HADES",      sub: "House of Death",  description: "Grows stronger with each death — friend's and foe's alike. Inevitable.",  perk: "SOUL HARVEST",     num: "05" },
  { glyph: "☀",  name: "HELIOS",     sub: "House of Sun",    description: "Light is fuel. They dominate open terrain and exposed enemies at dawn.",   perk: "DAYLIGHT SPRINT",  num: "06" },
];

// ── PLACEHOLDER ART ───────────────────────────────────────────────────────────
// Replace these SVG/gradient nodes with real commissioned artwork.

/** FORGE HERO — swap for full-bleed forge/god-war illustration, 100vw × 100vh */
const ForgePlaceholderArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 38% 42%, #C9A227 0%, #6B4A10 28%, #1A1614 62%, #0A0908 100%)",
    }} />
    <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -55%)", opacity: 0.07 }}
      width="340" height="380" viewBox="0 0 340 380" fill="none">
      <path d="M170 30 L310 80 L310 220 L170 350 L30 220 L30 80 Z" stroke="#F4F0E6" strokeWidth="3" />
      <path d="M170 100 L230 175 L170 250 L110 175 Z" stroke="#F4F0E6" strokeWidth="2" />
      <line x1="170" y1="100" x2="170" y2="250" stroke="#F4F0E6" strokeWidth="1.5" />
      <line x1="110" y1="175" x2="230" y2="175" stroke="#F4F0E6" strokeWidth="1.5" />
    </svg>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(circle at 45% 45%, rgba(201,162,39,0.22) 0%, transparent 52%)",
    }} />
  </>
);

/** PANTHEON — swap for full-bleed atmospheric faction-war illustration, 100vw × 100vh */
const PantheonPlaceholderArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 55% 48%, #3D2E10 0%, #1A1614 52%, #0A0908 100%)",
    }} />
    <svg style={{ position: "absolute", bottom: "10%", left: "50%", transform: "translateX(-50%)", opacity: 0.06 }}
      width="600" height="200" viewBox="0 0 600 200" fill="none">
      <path d="M300 20 L20 80 L580 80 Z" stroke="#C9A227" strokeWidth="2" />
      {[60,120,180,240,300,360,420,480,540].map(x => (
        <line key={x} x1={x} y1="80" x2={x} y2="200" stroke="#C9A227" strokeWidth="1.5" />
      ))}
      <line x1="20" y1="90" x2="580" y2="90" stroke="#C9A227" strokeWidth="2" />
      <line x1="20" y1="195" x2="580" y2="195" stroke="#C9A227" strokeWidth="2" />
    </svg>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 50% 60%, rgba(201,162,39,0.1) 0%, transparent 55%)",
    }} />
  </>
);

/** ARTIFACT primary card — swap for artifact/shield closeup, ~500×520px */
const ArtifactPrimaryArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 40% 38%, #C9A227 0%, #6B4A10 35%, #1A1614 100%)",
    }} />
    <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -55%)", opacity: 0.1 }}
      width="200" height="230" viewBox="0 0 200 230" fill="none">
      <path d="M100 15 L185 45 L185 135 L100 210 L15 135 L15 45 Z" stroke="#F4F0E6" strokeWidth="2.5" />
      <path d="M100 60 L135 100 L100 140 L65 100 Z" stroke="#F4F0E6" strokeWidth="2" />
      <line x1="100" y1="60" x2="100" y2="140" stroke="#F4F0E6" strokeWidth="1.5" />
      <line x1="65" y1="100" x2="135" y2="100" stroke="#F4F0E6" strokeWidth="1.5" />
    </svg>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 42%, rgba(201,162,39,0.25) 0%, transparent 55%)" }} />
  </>
);

/** ARTIFACT secondary card — swap for temple/architecture scene, ~380×375px */
const ArtifactSecondaryArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "linear-gradient(145deg, #F4F0E6 0%, #E8E2D0 45%, #D4C9B0 100%)",
    }} />
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18 }}
      viewBox="0 0 300 280" fill="none">
      <path d="M150 28 L48 88 L252 88 Z" stroke="#6B5E4A" strokeWidth="1.5" />
      {[60,100,150,200,240].map(x => (
        <line key={x} x1={x} y1="88" x2={x} y2="264" stroke="#6B5E4A" strokeWidth="1" />
      ))}
      <line x1="42" y1="99" x2="258" y2="99" stroke="#6B5E4A" strokeWidth="1.5" />
      <line x1="42" y1="260" x2="258" y2="260" stroke="#6B5E4A" strokeWidth="1.5" />
    </svg>
  </>
);

/** FACTION LORE primary card — swap for faction-battle scene, ~500×520px */
const FactionLorePrimaryArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 35% 55%, #8B6010 0%, #3D2E10 40%, #0A0908 100%)",
    }} />
    {FACTIONS.slice(0, 3).map((f, i) => (
      <div key={i} style={{
        position: "absolute",
        top: `${20 + i * 25}%`,
        left: `${15 + i * 22}%`,
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: "1.8rem",
        color: "rgba(201,162,39,0.12)",
        letterSpacing: "0.1em",
      }}>{f.name}</div>
    ))}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 55% 45%, rgba(201,162,39,0.14) 0%, transparent 55%)" }} />
  </>
);

/** FACTION LORE secondary card — swap for house crest/sigil art, ~380×375px */
const FactionLoreSecondaryArt = () => (
  <>
    <div style={{
      position: "absolute", inset: 0,
      background: "linear-gradient(145deg, #1A1614 0%, #2D2218 50%, #3D2E10 100%)",
    }} />
    <svg style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", opacity: 0.1 }}
      width="160" height="160" viewBox="0 0 160 160" fill="none">
      <circle cx="80" cy="80" r="70" stroke="#C9A227" strokeWidth="1.5" />
      <circle cx="80" cy="80" r="50" stroke="#C9A227" strokeWidth="1" />
      <path d="M80 10 L80 150 M10 80 L150 80" stroke="#C9A227" strokeWidth="1" />
      <path d="M80 30 L95 65 L130 80 L95 95 L80 130 L65 95 L30 80 L65 65 Z" stroke="#C9A227" strokeWidth="1.5" />
    </svg>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(201,162,39,0.08) 0%, transparent 60%)" }} />
  </>
);

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyIp = () => {
    navigator.clipboard.writeText("play.aspidamc.net");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ background: "#F4F0E6", overflowX: "hidden" }}>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <Nav scrolled={navScrolled} />

      {/* ══ PATTERN A — HERO / FORGE ════════════════════════════════════
          Full-bleed cinematic section. Small notched card grows to fill
          entire viewport, holds, text staggers in, then card shrinks out.
          Replace ForgePlaceholderArt with commissioned illustration.       */}
      <PatternASection
        id="hero"
        scrollHeight={450}
        cardBg="transparent"
        placeholderArt={<ForgePlaceholderArt />}
        leftTick="01Α — 02Σ — 03Π"
        eyebrow="■ 001 — ASPIDAMC"
        headlineLines={["RAISE.", "DEFEND.", "CONQUER."]}
        tagline="Raise your shield. Choose your house. War is coming to Olympus."
        cta={{
          primary:   { label: "JOIN THE SERVER",  href: "#join",    testId: "link-hero-join" },
          secondary: { label: "MEET THE GODS",     href: "#pantheon", testId: "link-hero-pantheon" },
        }}
      />

      {/* ══ PATTERN B — ARTIFACT / WORLD ════════════════════════════════
          Normal-scroll section. Two overlapping notched cards with
          typewriter labels and a play icon.                               */}
      <PatternBSection
        id="artifact"
        sectionEyebrow="■ 002 — THE WORLD"
        headlineLines={["FORGED IN BRONZE.", "TESTED IN WAR."]}
        bodyText="The Aspida is more than a weapon — it is identity, allegiance, and fate. Each shield fragment tells the story of a house rising or falling in the eternal war for Olympus."
        primaryCard={{
          bg: "transparent",
          placeholderArt: <ArtifactPrimaryArt />,
          typewriterLabel: "ARTIFACT V.001",
          sublabel: "THE ASPIDA SHIELD",
        }}
        secondaryCard={{
          bg: "transparent",
          placeholderArt: <ArtifactSecondaryArt />,
          typewriterLabel: "THE NEW OLYMPUS",
        }}
      />

      {/* ══ PATTERN A — PANTHEON / FACTIONS ═════════════════════════════
          Second cinematic full-bleed section.
          Replace PantheonPlaceholderArt with commissioned illustration.   */}
      <PatternASection
        id="pantheon"
        scrollHeight={420}
        cardBg="transparent"
        placeholderArt={<PantheonPlaceholderArt />}
        leftTick="02Σ"
        eyebrow="002 ■ PANTHEON"
        headlineLines={["ONE WORLD.", "SIX HOUSES."]}
        tagline="Divided in allegiance, united by the shield. Scroll to choose your faction."
        cta={{
          primary:   { label: "DISCOVER THE FACTIONS", href: "#faction-grid", testId: "link-pantheon-discover" },
        }}
      />

      {/* ══ PATTERN B — FACTION LORE ═════════════════════════════════════
          Normal-scroll section with faction art and typewriter labels.    */}
      <PatternBSection
        id="faction-lore"
        sectionEyebrow="■ 003 — CHOOSE YOUR HOUSE"
        headlineLines={["SIX FACTIONS.", "ONE VICTOR."]}
        bodyText="Each house carries the blessing of its god and the weight of its allegiance. Choose wisely — your house determines your powers, your enemies, and your fate."
        primaryCard={{
          bg: "transparent",
          placeholderArt: <FactionLorePrimaryArt />,
          typewriterLabel: "FACTIONS V.001",
          sublabel: "SIX HOUSES OF OLYMPUS",
        }}
        secondaryCard={{
          bg: "transparent",
          placeholderArt: <FactionLoreSecondaryArt />,
          typewriterLabel: "HOUSE SIGILS",
        }}
      />

      {/* ══ FACTION CARD GRID ════════════════════════════════════════════ */}
      <section
        id="faction-grid"
        style={{ background: "#F4F0E6", padding: "10vh 8vw 8vh", position: "relative" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#C9A227",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}>
              ■ 003 — SELECT YOUR ALLEGIANCE
            </div>
            <div style={{ height: 1, background: "#E8E2D0" }} />
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}>
            {FACTIONS.map((faction, i) => (
              <motion.div
                key={faction.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
              >
                {/* PLACEHOLDER — swap inner content for faction-specific illustration */}
                <NotchedCard
                  notch="br"
                  notchSize={20}
                  style={{
                    padding: "2rem",
                    position: "relative",
                    transition: "transform 0.25s, box-shadow 0.25s",
                    cursor: "default",
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,162,39,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    position: "absolute",
                    top: "1.2rem", right: "1.4rem",
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "2.2rem",
                    color: "#C9A227",
                    opacity: 0.28,
                    lineHeight: 1,
                  }}>
                    {faction.num}
                  </div>
                  <div style={{ fontSize: "2.2rem", marginBottom: "1rem", lineHeight: 1 }}>
                    {faction.glyph}
                  </div>
                  <h3 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "1rem", fontWeight: 700,
                    color: "#1A1614",
                    letterSpacing: "0.15em", textTransform: "uppercase",
                    marginBottom: "0.3rem",
                  }}>
                    {faction.name}
                  </h3>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "8px", color: "#C9A227",
                    letterSpacing: "0.25em", textTransform: "uppercase",
                    marginBottom: "1rem",
                  }}>
                    {faction.sub}
                  </div>
                  <div style={{ height: 1, background: "#E8E2D0", marginBottom: "1rem" }} />
                  <p style={{
                    fontFamily: "'Spectral', serif",
                    fontSize: "0.88rem", color: "#6B5E4A",
                    lineHeight: 1.65, marginBottom: "1.25rem", minHeight: "4.5em",
                  }}>
                    {faction.description}
                  </p>
                  <span style={{
                    display: "inline-block",
                    border: "1px solid rgba(201,162,39,0.4)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "8px", color: "#C9A227",
                    padding: "3px 10px",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                  }}>
                    {faction.perk}
                  </span>
                </NotchedCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ JOIN / SERVER CTA ════════════════════════════════════════════ */}
      <section
        id="join"
        style={{ background: "#F4F0E6", padding: "8vh 8vw 10vh", position: "relative" }}
      >
        <div style={{
          position: "absolute",
          left: "0.75rem", top: "50%", transform: "translateY(-50%)",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "9px", color: "#C9A227",
          letterSpacing: "0.2em", writingMode: "vertical-rl",
          textTransform: "uppercase",
        }}>
          03Π
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px", color: "#C9A227",
              letterSpacing: "0.3em", textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}>
              ■ 004
            </div>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              color: "#1A1614", lineHeight: 0.92,
            }}>
              RAISE YOUR SHIELD
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <NotchedCard
              notch={["tl", "br"]}
              notchSize={36}
              style={{ width: "100%", maxWidth: 640, padding: "2.5rem 3rem", position: "relative" }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between", alignItems: "flex-start",
                flexWrap: "wrap", gap: "1.5rem", marginBottom: "2rem",
              }}>
                <div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9px", color: "#C9A227",
                    letterSpacing: "0.25em", textTransform: "uppercase",
                    marginBottom: "0.4rem",
                  }}>
                    SERVER ADDRESS
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                    color: "#1A1614", fontWeight: 500,
                  }}>
                    play.aspidamc.net
                  </div>
                </div>
                <button
                  onClick={handleCopyIp}
                  data-testid="button-copy-ip"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "11px", letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    border: "1.5px solid #C9A227", color: "#C9A227",
                    padding: "8px 22px", borderRadius: "999px",
                    background: "transparent", cursor: "pointer",
                    transition: "background 0.2s", whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,162,39,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  {copied ? "COPIED ✓" : "COPY IP"}
                </button>
              </div>

              <div style={{ height: 1, background: "#E8E2D0", marginBottom: "2rem" }} />

              <div style={{
                display: "flex", gap: "2.5rem", flexWrap: "wrap",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px", letterSpacing: "0.2em",
              }}>
                {[
                  { label: "VERSION", val: "1.20+" },
                  { label: "MODE",    val: "FACTIONS PvP" },
                  { label: "PLAYERS", val: "150/500" },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <span style={{ color: "#C9A227", marginRight: "0.5rem" }}>{label}</span>
                    <span style={{ color: "#1A1614" }}>{val}</span>
                  </div>
                ))}
              </div>

              <div style={{
                position: "absolute", bottom: "1.2rem", right: "1.8rem",
                fontFamily: "'Spectral', serif",
                fontStyle: "italic", fontSize: "11px", color: "#6B5E4A",
              }}>
                Forged in bronze. Tested in war.
              </div>
            </NotchedCard>
          </motion.div>
        </div>
      </section>

      {/* ══ TORN-EDGE COLLAGE ════════════════════════════════════════════ */}
      <CollageSection />

      {/* ══ DARK FOOTER ══════════════════════════════════════════════════ */}
      <DarkFooter />
    </div>
  );
}
