import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Nav } from "@/components/Nav";
import { MorphSection } from "@/components/MorphSection";
import { NotchedCard } from "@/components/NotchedCard";
import { CollageSection } from "@/components/CollageSection";
import { DarkFooter } from "@/components/DarkFooter";

const FACTIONS = [
  { glyph: "⚡", name: "OLYMPUS",    sub: "House of Sky",    description: "Sovereign, proud, relentless. Those who fly highest fall the hardest.",       perk: "LIGHTNING STRIKE", num: "01" },
  { glyph: "🔱", name: "THE DEPTHS", sub: "House of Ocean",  description: "Patience is the weapon. They strike from below when the tide turns.",           perk: "WATER BREATHING",  num: "02" },
  { glyph: "⚔",  name: "ARES",       sub: "House of War",    description: "No fortress holds. Born for the front line — live and die by the blade.",       perk: "+15% MELEE DMG",   num: "03" },
  { glyph: "🦉", name: "ATHENA",     sub: "House of Wisdom", description: "Strategy, traps, outmaneuvering. The grey-eyed goddess rewards patience.",       perk: "REVEAL ENEMIES",   num: "04" },
  { glyph: "💀", name: "HADES",      sub: "House of Death",  description: "Grows stronger with each death — friend's and foe's alike. Inevitable.",        perk: "SOUL HARVEST",     num: "05" },
  { glyph: "☀",  name: "HELIOS",     sub: "House of Sun",    description: "Light is fuel. They dominate open terrain and exposed enemies at dawn.",         perk: "DAYLIGHT SPRINT",  num: "06" },
];

function LeftEdgeTicks({ items }: { items: string[] }) {
  return (
    <div
      style={{
        position: "absolute",
        left: "1.2rem",
        top: "50%",
        transform: "translateY(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "1.8rem",
        zIndex: 30,
      }}
    >
      {items.map((tick) => (
        <span
          key={tick}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            color: "rgba(244,240,230,0.45)",
            letterSpacing: "0.2em",
            writingMode: "vertical-rl",
            textTransform: "uppercase",
          }}
        >
          {tick}
        </span>
      ))}
    </div>
  );
}

function Eyebrow({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        color: light ? "rgba(201,162,39,0.8)" : "#C9A227",
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        marginBottom: "0.75rem",
      }}
    >
      {label}
    </div>
  );
}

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

      {/* ── 01 HERO MORPH SECTION ──────────────────────────────────────── */}
      <MorphSection
        id="hero"
        scrollHeight={280}
        cardBg="radial-gradient(ellipse at 38% 42%, #C9A227 0%, #6B4A10 28%, #1A1614 60%, #0A0908 100%)"
        overlayGradient="linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)"
        parchmentContent={
          <div style={{ paddingLeft: "2rem" }}>
            <Eyebrow label="■ 001" />
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              ASPIDAMC — FACTIONS PvP
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                color: "#1A1614",
                lineHeight: 1,
                opacity: 0.15,
                marginTop: "1rem",
              }}
            >
              FORGE
            </div>
          </div>
        }
      >
        {/* Full-bleed hero overlay */}
        <LeftEdgeTicks items={["01Α", "02Σ", "03Π"]} />

        <div style={{ paddingLeft: "2rem", paddingBottom: "1vh" }}>
          <Eyebrow label="■ 001 — ASPIDAMC" light />
          <h1
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              color: "#F4F0E6",
              lineHeight: 0.9,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <span style={{ fontSize: "clamp(3rem, 7vw, 7rem)" }}>RAISE.</span>
            <span style={{ fontSize: "clamp(4rem, 9vw, 9.5rem)" }}>DEFEND.</span>
            <span
              style={{
                fontSize: "clamp(5rem, 11vw, 12rem)",
                position: "relative",
                display: "inline-block",
              }}
            >
              CONQUER.
              <span
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: 0,
                  right: 0,
                  height: "4px",
                  background: "#C9A227",
                }}
              />
            </span>
          </h1>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              marginTop: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            <a
              href="#join"
              data-testid="link-hero-join"
              style={{
                fontFamily: "'Cinzel', serif",
                fontWeight: 700,
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                background: "#C9A227",
                color: "#0A0908",
                padding: "11px 28px",
                borderRadius: "999px",
                transition: "filter 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.12)")}
              onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
            >
              JOIN THE SERVER
            </a>
            <a
              href="#pantheon"
              data-testid="link-hero-pantheon"
              style={{
                fontFamily: "'Cinzel', serif",
                fontWeight: 700,
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "1.5px solid rgba(244,240,230,0.5)",
                color: "#F4F0E6",
                padding: "11px 28px",
                borderRadius: "999px",
                background: "transparent",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#C9A227";
                e.currentTarget.style.color = "#C9A227";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(244,240,230,0.5)";
                e.currentTarget.style.color = "#F4F0E6";
              }}
            >
              MEET THE GODS
            </a>
          </div>
        </div>
      </MorphSection>

      {/* ── PARCHMENT BRIDGE — artifact context ────────────────────────── */}
      <section
        style={{
          background: "#F4F0E6",
          padding: "10vh 8vw",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "0.75rem",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            color: "#C9A227",
            letterSpacing: "0.2em",
            writingMode: "vertical-rl",
            textTransform: "uppercase",
          }}
        >
          02Σ
        </div>

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "5rem",
            alignItems: "center",
          }}
        >
          <div>
            <Eyebrow label="■ 002" />
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(4rem, 10vw, 8rem)",
                color: "rgba(201,162,39,0.12)",
                lineHeight: 0.85,
                position: "absolute",
                left: "6vw",
                marginTop: "-1rem",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              03Κ
            </div>
            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "#1A1614",
                lineHeight: 1,
                marginBottom: "0.5rem",
                position: "relative",
                zIndex: 1,
              }}
            >
              ARTIFACT V.001
            </h2>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#C9A227",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              THE ASPIDA SHIELD — INITIAL COLLECTION
            </div>
            <div style={{ width: 64, height: 1, background: "#C9A227", marginBottom: "1.5rem" }} />
            <p
              style={{
                fontFamily: "'Spectral', serif",
                fontStyle: "italic",
                fontSize: "1rem",
                color: "#6B5E4A",
                lineHeight: 1.75,
                maxWidth: 380,
              }}
            >
              The Aspida is more than a weapon — it is identity, allegiance, and fate.
              Each shield fragment tells the story of a house rising or falling in
              the eternal war for Olympus.
            </p>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <NotchedCard
              notch={["tl", "br"]}
              notchSize={28}
              bg="linear-gradient(145deg, #F4F0E6 0%, #E8E2D0 60%, #D4C9B0 100%)"
              border="#E8E2D0"
              style={{ width: 280, height: 340, position: "relative", overflow: "hidden" }}
            >
              {/* PLACEHOLDER ART — swap for artifact/shield illustration, 280×340px */}
              <svg
                style={{ position: "absolute", inset: 0, opacity: 0.2 }}
                viewBox="0 0 280 340"
                fill="none"
              >
                <path d="M140 40 L220 70 L220 170 L140 240 L60 170 L60 70 Z"
                  stroke="#C9A227" strokeWidth="2" />
                <path d="M140 90 L175 135 L140 180 L105 135 Z"
                  stroke="#C9A227" strokeWidth="1.5" />
                <line x1="140" y1="90" x2="140" y2="180" stroke="#C9A227" strokeWidth="1" />
                <line x1="105" y1="135" x2="175" y2="135" stroke="#C9A227" strokeWidth="1" />
              </svg>
              <div
                style={{
                  position: "absolute",
                  bottom: "1.2rem",
                  left: "1.4rem",
                  right: "1.4rem",
                }}
              >
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "8px",
                  color: "#C9A227",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  marginBottom: "0.3rem",
                }}>
                  ARTIFACT V.001
                </div>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  color: "#1A1614",
                  letterSpacing: "0.1em",
                }}>
                  THE ASPIDA SHIELD
                </div>
              </div>
              <div style={{
                position: "absolute",
                top: "1rem",
                right: "1.2rem",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "2.5rem",
                color: "#C9A227",
                opacity: 0.25,
                lineHeight: 1,
              }}>
                01
              </div>
            </NotchedCard>
          </div>
        </div>
      </section>

      {/* ── 02 ARTIFACT MORPH SECTION ─────────────────────────────────── */}
      <MorphSection
        id="artifact"
        scrollHeight={260}
        cardBg="linear-gradient(145deg, #E8E2D0 0%, #D4C9B0 30%, #8B7355 65%, #1A1614 100%)"
        overlayGradient="linear-gradient(to top, rgba(10,9,8,0.7) 0%, rgba(10,9,8,0.3) 45%, transparent 75%)"
        parchmentContent={
          <div style={{ paddingLeft: "2rem" }}>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(5rem, 15vw, 12rem)",
                color: "rgba(201,162,39,0.07)",
                lineHeight: 0.85,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                userSelect: "none",
                whiteSpace: "nowrap",
              }}
            >
              01Α
            </div>
            <Eyebrow label="■ 002" />
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              color: "#6B5E4A",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              ARTIFACT — THE SHIELD
            </div>
          </div>
        }
      >
        <LeftEdgeTicks items={["02Σ"]} />
        <div style={{ paddingLeft: "2rem" }}>
          <Eyebrow label="■ 002 — THE SHIELD" light />
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              color: "#F4F0E6",
              lineHeight: 0.92,
              marginBottom: "1rem",
            }}
          >
            FORGED IN BRONZE.
            <br />
            TESTED IN WAR.
          </h2>
          <p style={{
            fontFamily: "'Spectral', serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "rgba(244,240,230,0.7)",
            maxWidth: 480,
            lineHeight: 1.7,
          }}>
            Every shield fragment carries the mark of its house.
            The Aspida does not merely protect — it declares who you are
            and what you are willing to die for.
          </p>
        </div>
      </MorphSection>

      {/* ── 03 FACTIONS MORPH SECTION ─────────────────────────────────── */}
      <MorphSection
        id="pantheon"
        scrollHeight={260}
        cardBg="radial-gradient(ellipse at 55% 45%, #3D2E10 0%, #1A1614 50%, #0A0908 100%)"
        overlayGradient="linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.25) 50%, transparent 80%)"
        parchmentContent={
          <div style={{ paddingLeft: "2rem" }}>
            <Eyebrow label="■ 003" />
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              color: "#6B5E4A",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}>
              THE PANTHEON — SIX HOUSES
            </div>
          </div>
        }
      >
        <LeftEdgeTicks items={["03Π"]} />
        <div style={{ paddingLeft: "2rem" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1rem",
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#C9A227",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}>
              002 ■ PANTHEON
            </div>
          </div>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
            color: "#F4F0E6",
            lineHeight: 0.92,
            marginBottom: "1rem",
          }}>
            ONE WORLD.
            <br />
            SIX HOUSES.
          </h2>
          <p style={{
            fontFamily: "'Spectral', serif",
            fontStyle: "italic",
            fontSize: "1rem",
            color: "rgba(244,240,230,0.65)",
            maxWidth: 440,
            lineHeight: 1.65,
            marginBottom: "2rem",
          }}>
            Divided in allegiance, united by the shield. Scroll to meet them.
          </p>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            color: "rgba(201,162,39,0.6)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}>
            ↓ SCROLL
          </div>
        </div>
      </MorphSection>

      {/* ── FACTION CARDS GRID ────────────────────────────────────────── */}
      <section
        style={{
          background: "#F4F0E6",
          padding: "10vh 8vw 8vh",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ marginBottom: "4rem" }}>
            <Eyebrow label="■ 003 — CHOOSE YOUR HOUSE" />
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              color: "#1A1614",
              lineHeight: 1,
              marginBottom: "0.5rem",
            }}>
              THE PANTHEON
            </h2>
            <p style={{
              fontFamily: "'Spectral', serif",
              fontStyle: "italic",
              color: "#6B5E4A",
              fontSize: "1rem",
            }}>
              Six factions. One victor. Choose wisely.
            </p>
            <div style={{ height: 1, background: "#E8E2D0", marginTop: "2rem" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {FACTIONS.map((faction, i) => (
              <motion.div
                key={faction.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <NotchedCard
                  notch="br"
                  notchSize={20}
                  className="group"
                  style={{
                    padding: "2rem",
                    position: "relative",
                    transition: "transform 0.25s, box-shadow 0.25s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 32px rgba(201,162,39,0.1)";
                  }}
                  onMouseLeave={(e: React.MouseEvent<HTMLDivElement>) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div style={{
                    position: "absolute",
                    top: "1.2rem",
                    right: "1.4rem",
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: "2.2rem",
                    color: "#C9A227",
                    opacity: 0.3,
                    lineHeight: 1,
                  }}>
                    {faction.num}
                  </div>
                  <div style={{ fontSize: "2.2rem", marginBottom: "1rem", lineHeight: 1 }}>
                    {faction.glyph}
                  </div>
                  <h3 style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#1A1614",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "0.3rem",
                  }}>
                    {faction.name}
                  </h3>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "8px",
                    color: "#C9A227",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    marginBottom: "1rem",
                  }}>
                    {faction.sub}
                  </div>
                  <div style={{ height: 1, background: "#E8E2D0", marginBottom: "1rem" }} />
                  <p style={{
                    fontFamily: "'Spectral', serif",
                    fontSize: "0.88rem",
                    color: "#6B5E4A",
                    lineHeight: 1.65,
                    marginBottom: "1.25rem",
                    minHeight: "4.5em",
                  }}>
                    {faction.description}
                  </p>
                  <span style={{
                    display: "inline-block",
                    border: "1px solid rgba(201,162,39,0.4)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "8px",
                    color: "#C9A227",
                    padding: "3px 10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}>
                    {faction.perk}
                  </span>
                </NotchedCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── JOIN / SERVER SECTION ─────────────────────────────────────── */}
      <section
        id="join"
        style={{
          background: "#F4F0E6",
          padding: "8vh 8vw 10vh",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "0.75rem",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9px",
            color: "#C9A227",
            letterSpacing: "0.2em",
            writingMode: "vertical-rl",
            textTransform: "uppercase",
          }}
        >
          03Π
        </div>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <Eyebrow label="■ 004" />
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 7vw, 6rem)",
              color: "#1A1614",
              lineHeight: 0.92,
            }}>
              RAISE YOUR SHIELD
            </h2>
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
                justifyContent: "space-between",
                alignItems: "flex-start",
                flexWrap: "wrap",
                gap: "1.5rem",
                marginBottom: "2rem",
              }}>
                <div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9px",
                    color: "#C9A227",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem",
                  }}>
                    SERVER ADDRESS
                  </div>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "clamp(1.2rem, 3vw, 1.8rem)",
                    color: "#1A1614",
                    fontWeight: 500,
                  }}>
                    play.aspidamc.net
                  </div>
                </div>
                <button
                  onClick={handleCopyIp}
                  data-testid="button-copy-ip"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    border: "1.5px solid #C9A227",
                    color: "#C9A227",
                    padding: "8px 22px",
                    borderRadius: "999px",
                    background: "transparent",
                    cursor: "pointer",
                    transition: "background 0.2s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,162,39,0.08)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  {copied ? "COPIED ✓" : "COPY IP"}
                </button>
              </div>

              <div style={{ height: 1, background: "#E8E2D0", marginBottom: "2rem" }} />

              <div style={{
                display: "flex",
                gap: "2.5rem",
                flexWrap: "wrap",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.2em",
              }}>
                {[
                  { label: "VERSION", val: "1.20+" },
                  { label: "MODE", val: "FACTIONS PvP" },
                  { label: "PLAYERS", val: "150/500" },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <span style={{ color: "#C9A227", marginRight: "0.5rem" }}>{label}</span>
                    <span style={{ color: "#1A1614" }}>{val}</span>
                  </div>
                ))}
              </div>

              <div style={{
                position: "absolute",
                bottom: "1.2rem",
                right: "1.8rem",
                fontFamily: "'Spectral', serif",
                fontStyle: "italic",
                fontSize: "11px",
                color: "#6B5E4A",
              }}>
                Forged in bronze. Tested in war.
              </div>
            </NotchedCard>
          </motion.div>
        </div>
      </section>

      {/* ── COLLAGE ───────────────────────────────────────────────────── */}
      <CollageSection />

      {/* ── DARK FOOTER ───────────────────────────────────────────────── */}
      <DarkFooter />
    </div>
  );
}
