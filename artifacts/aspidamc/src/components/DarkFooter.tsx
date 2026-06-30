import { useState } from "react";
import { SiDiscord, SiX, SiMinetest } from "react-icons/si";

const TERMINAL_LINES = [
  "// initializing...",
  "// loading faction registry......OK",
  "// mounting olympus servers......OK",
  "// calibrating bronze forge......OK",
  "// activate console for access",
];

export function DarkFooter() {
  const [email, setEmail] = useState("");

  return (
    <footer
      style={{
        background: "#0A0908",
        color: "#E8E2D0",
        padding: "8vh 8vw 4vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 80%, rgba(201,162,39,0.04) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "4rem",
            marginBottom: "6rem",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              MORE DETAILS
            </div>
            <p
              style={{
                fontFamily: "'Spectral', serif",
                fontSize: "0.9rem",
                color: "#6B5E4A",
                lineHeight: 1.7,
                marginBottom: "1.5rem",
              }}
            >
              A Greek-mythology Minecraft Factions server.
              <br />
              Choose your house. Raise your shield. War is eternal.
            </p>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: "#6B5E4A",
                marginBottom: "0.4rem",
              }}
            >
              contact@aspidamc.net
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                color: "#6B5E4A",
              }}
            >
              play.aspidamc.net
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              TERMINAL LOG
            </div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "10px",
                lineHeight: 2,
              }}
            >
              {TERMINAL_LINES.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color: i < TERMINAL_LINES.length - 1 ? "#3D3630" : "#C9A227",
                  }}
                >
                  {line}
                </div>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              BRAND ARCHIVE
            </div>
            <a
              href="#brand-book"
              style={{
                display: "inline-block",
                fontFamily: "'Cinzel', serif",
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#C9A227",
                border: "1.5px solid rgba(201,162,39,0.4)",
                padding: "10px 24px",
                borderRadius: "999px",
                textDecoration: "none",
                transition: "border-color 0.2s, background 0.2s",
                marginBottom: "3rem",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#C9A227";
                e.currentTarget.style.background = "rgba(201,162,39,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,162,39,0.4)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              DOWNLOAD BRAND BOOK
            </a>

            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              COMMUNITY
            </div>
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {[
                { href: "#discord", label: "Discord", Icon: SiDiscord, testId: "link-footer-discord" },
                { href: "#twitter", label: "Twitter", Icon: SiX, testId: "link-footer-twitter" },
                { href: "#store", label: "Store", Icon: SiMinetest, testId: "link-footer-store" },
              ].map(({ href, label, Icon, testId }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={testId}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    textDecoration: "none",
                    color: "#6B5E4A",
                    transition: "color 0.2s",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A227")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#6B5E4A")}
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #1E1A16",
            paddingTop: "4rem",
            paddingBottom: "2rem",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(4rem, 14vw, 11rem)",
              color: "#1A1614",
              letterSpacing: "0.06em",
              lineHeight: 0.9,
              userSelect: "none",
              marginBottom: "2.5rem",
              backgroundImage:
                "linear-gradient(135deg, #2A2420 0%, #3D3630 50%, #2A2420 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ΑΣΠΙΔΑMC
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "2rem",
              flexWrap: "wrap",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              color: "#3D3630",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {["Privacy Policy", "Terms of Service", "Legal"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#6B5E4A")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#3D3630")}
              >
                {item}
              </a>
            ))}
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              color: "#2A2420",
              letterSpacing: "0.15em",
            }}
          >
            © 2024 ASPIDAMC. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
}
