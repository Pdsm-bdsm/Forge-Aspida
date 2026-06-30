import { motion } from "framer-motion";

const TORN_CLIPS = [
  "polygon(0% 4%, 3% 0%, 7% 2%, 11% 0%, 15% 3%, 19% 0%, 100% 0%, 100% 96%, 97% 100%, 92% 98%, 88% 100%, 84% 97%, 80% 100%, 4% 100%, 0% 97%)",
  "polygon(2% 0%, 98% 0%, 100% 3%, 97% 7%, 100% 11%, 100% 97%, 96% 100%, 91% 98%, 87% 100%, 83% 97%, 0% 100%, 0% 4%, 3% 7%, 0% 11%)",
  "polygon(5% 0%, 100% 2%, 98% 6%, 100% 10%, 97% 15%, 100% 100%, 4% 98%, 0% 100%, 2% 94%, 0% 90%, 3% 85%, 0% 4%)",
  "polygon(0% 0%, 96% 2%, 100% 0%, 98% 5%, 100% 9%, 96% 14%, 100% 100%, 2% 97%, 0% 100%, 3% 93%, 0% 88%, 2% 82%, 0% 3%)",
];

const CARDS = [
  {
    bg: "radial-gradient(ellipse at 30% 40%, #C9A227 0%, #6B4A10 45%, #1A1614 100%)",
    label: "OLYMPUS SIEGE",
    sub: "FACTION EVENT",
    w: 280,
    h: 340,
    top: "8%",
    left: "4%",
    rotate: "-3deg",
    clip: 0,
  },
  {
    bg: "linear-gradient(145deg, #F4F0E6 0%, #D4C9B0 40%, #8B7355 100%)",
    label: "AEGIS RUINS",
    sub: "TERRITORY MAP",
    w: 240,
    h: 300,
    top: "20%",
    left: "30%",
    rotate: "2deg",
    clip: 1,
  },
  {
    bg: "radial-gradient(ellipse at 60% 30%, #3D2E10 0%, #1A1614 60%, #0A0908 100%)",
    label: "HADES RIFT",
    sub: "UNDERWORLD ZONE",
    w: 260,
    h: 320,
    top: "5%",
    left: "54%",
    rotate: "-1.5deg",
    clip: 2,
  },
  {
    bg: "linear-gradient(135deg, #C9A227 0%, #8B6010 50%, #3D2E10 100%)",
    label: "BRONZE AGE",
    sub: "SEASON I",
    w: 220,
    h: 280,
    top: "30%",
    left: "72%",
    rotate: "3deg",
    clip: 3,
  },
];

export function CollageSection() {
  return (
    <section
      style={{
        background: "#F4F0E6",
        padding: "10vh 8vw 12vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: "4rem" }}
        >
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#C9A227",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "0.75rem",
            }}
          >
            ■ 004
          </div>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              color: "#6B5E4A",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            CHRONICLES OF ASPIDA
          </div>
        </motion.div>

        <div
          style={{
            position: "relative",
            height: "520px",
            marginBottom: "5rem",
          }}
        >
          {CARDS.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 + i * 10, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03, zIndex: 50 }}
              style={{
                position: "absolute",
                top: card.top,
                left: card.left,
                width: card.w,
                height: card.h,
                background: card.bg,
                clipPath: TORN_CLIPS[card.clip],
                zIndex: i + 1,
                cursor: "default",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "1.2rem 1.4rem",
                  background:
                    "linear-gradient(to top, rgba(10,9,8,0.75) 0%, transparent 50%)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "8px",
                    color: "#C9A227",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    marginBottom: "0.3rem",
                    opacity: 0.8,
                  }}
                >
                  {card.sub}
                </div>
                <div
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "#F4F0E6",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {card.label}
                </div>
              </div>

              <svg
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -60%)",
                  opacity: 0.08,
                }}
                width="100"
                height="110"
                viewBox="0 0 100 110"
                fill="none"
              >
                <path
                  d="M50 5 L90 20 L90 65 L50 105 L10 65 L10 20 Z"
                  stroke="#F4F0E6"
                  strokeWidth="2"
                />
                <path
                  d="M50 30 L65 50 L50 70 L35 50 Z"
                  stroke="#F4F0E6"
                  strokeWidth="1.5"
                />
              </svg>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ maxWidth: 680 }}
        >
          <p
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "#1A1614",
              lineHeight: 1.05,
              marginBottom: "2.5rem",
            }}
          >
            What house will you forge as you raise your shield?
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "3rem",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "#6B5E4A",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                paddingTop: "0.2rem",
              }}
            >
              DISCOVER MORE
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["Story", "Pantheon", "Journal", "Gallery", "Join"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  style={{
                    fontFamily: "'Spectral', serif",
                    fontSize: "1.1rem",
                    color: "#1A1614",
                    textDecoration: "none",
                    borderBottom: "1px solid #E8E2D0",
                    paddingBottom: "0.3rem",
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#C9A227";
                    e.currentTarget.style.borderColor = "#C9A227";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#1A1614";
                    e.currentTarget.style.borderColor = "#E8E2D0";
                  }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
