import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface PatternBSectionProps {
  id?: string;
  sectionEyebrow: string;
  headlineLines: string[];
  bodyText: string;
  primaryCard: {
    /** Rich gradient for the card bg. Commissioned art drops in here. */
    bg: string;
    /** Placeholder SVG/div rendered inside the card */
    placeholderArt?: React.ReactNode;
    typewriterLabel: string;
    sublabel: string;
  };
  secondaryCard: {
    bg: string;
    placeholderArt?: React.ReactNode;
    typewriterLabel: string;
  };
}

function useTypewriter(fullText: string, charDelay = 52) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  const start = useCallback(() => {
    let i = 0;
    setTyped("");
    setDone(false);
    const id = window.setInterval(() => {
      i++;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(id);
        setDone(true);
      }
    }, charDelay);
    return () => clearInterval(id);
  }, [fullText, charDelay]);

  return { typed, done, start };
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function PatternBSection({
  id,
  sectionEyebrow,
  headlineLines,
  bodyText,
  primaryCard,
  secondaryCard,
}: PatternBSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [cardsActive, setCardsActive] = useState(false);

  const primary = useTypewriter(primaryCard.typewriterLabel);
  const secondary = useTypewriter(secondaryCard.typewriterLabel, 65);

  const primaryStart = primary.start;
  const secondaryStart = secondary.start;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const headerSt = ScrollTrigger.create({
      trigger: section,
      start: "top 78%",
      onEnter: () => setHeaderVisible(true),
      once: true,
    });

    const cardsSt = ScrollTrigger.create({
      trigger: section,
      start: "25% 65%",
      onEnter: () => {
        setCardsActive(true);
        primaryStart();
        setTimeout(secondaryStart, 480);
      },
      once: true,
    });

    return () => {
      headerSt.kill();
      cardsSt.kill();
    };
  }, [primaryStart, secondaryStart]);

  return (
    <section
      ref={sectionRef}
      id={id}
      style={{
        background: "#F4F0E6",
        padding: "12vh 8vw 14vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* ── SECTION HEADER ─────────────────────────────────── */}
        <motion.div
          initial="hidden"
          animate={headerVisible ? "show" : "hidden"}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.11, delayChildren: 0 } },
          }}
          style={{ marginBottom: "5rem" }}
        >
          <motion.div
            variants={itemVariants}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "#C9A227",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              marginBottom: "0.8rem",
            }}
          >
            {sectionEyebrow}
          </motion.div>
          {headlineLines.map((line, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: i === 0
                  ? "clamp(2.8rem, 6vw, 5rem)"
                  : "clamp(3.5rem, 7.5vw, 6.5rem)",
                color: "#1A1614",
                lineHeight: 0.9,
              }}
            >
              {line}
            </motion.div>
          ))}
        </motion.div>

        {/* ── TWO-CARD COLLAGE ───────────────────────────────── */}
        <div
          style={{
            position: "relative",
            height: "520px",
            marginBottom: "4rem",
          }}
        >
          {/* PRIMARY CARD — large, forward */}
          {/* PLACEHOLDER ART A — swap for commissioned illustration (target size: ~480×520px) */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "56%",
              maxWidth: 500,
              height: "100%",
              zIndex: 20,
              overflow: "hidden",
              clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%)",
              background: primaryCard.bg,
            }}
          >
            {primaryCard.placeholderArt}

            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.15) 50%, transparent 80%)",
              }}
            />

            {/* Typewriter label — top-left */}
            <div
              style={{
                position: "absolute",
                top: "1.4rem",
                left: "1.5rem",
                right: "1.5rem",
                zIndex: 5,
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                  color: "#C9A227",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  minHeight: "1.2em",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.35rem",
                }}
              >
                {cardsActive && !primary.done && (
                  <span style={{ color: "#C9A227", marginRight: "2px" }}>■</span>
                )}
                <span>{primary.typed}</span>
                {cardsActive && !primary.done && (
                  <span
                    style={{
                      display: "inline-block",
                      animation: "blink-cursor 0.8s step-end infinite",
                    }}
                  >
                    _
                  </span>
                )}
              </div>
              {primary.done && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "0.65rem",
                    color: "rgba(244,240,230,0.45)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    marginTop: "0.2rem",
                  }}
                >
                  {primaryCard.sublabel}
                </motion.div>
              )}
            </div>

            {/* Play/interact icon — fades in after typing completes */}
            {primary.done && (
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "absolute",
                  bottom: "1.5rem",
                  left: "1.5rem",
                  width: "42px",
                  height: "42px",
                  border: "1.5px solid rgba(201,162,39,0.65)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  zIndex: 5,
                  transition: "border-color 0.2s, background 0.2s",
                }}
                whileHover={{
                  borderColor: "#C9A227",
                  backgroundColor: "rgba(201,162,39,0.12)",
                }}
              >
                <svg width="12" height="14" viewBox="0 0 12 14" fill="#C9A227">
                  <path d="M2 1.5 L10.5 7 L2 12.5 Z" />
                </svg>
              </motion.div>
            )}
          </div>

          {/* SECONDARY CARD — smaller thumbnail, offset lower-right */}
          {/* PLACEHOLDER ART B — swap for commissioned illustration (target size: ~360×380px) */}
          <div
            style={{
              position: "absolute",
              top: "22%",
              right: 0,
              width: "42%",
              maxWidth: 380,
              height: "72%",
              zIndex: 10,
              overflow: "hidden",
              clipPath: "polygon(28px 0, 100% 0, 100% 100%, 0 100%, 0 28px)",
              background: secondaryCard.bg,
            }}
          >
            {secondaryCard.placeholderArt}

            {/* Secondary typewriter label — bottom */}
            <div
              style={{
                position: "absolute",
                bottom: "1.2rem",
                left: "1.3rem",
                zIndex: 5,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: cardsActive && secondary.done ? "#C9A227" : "#6B5E4A",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                transition: "color 0.4s",
              }}
            >
              {secondary.typed}
              {cardsActive && !secondary.done && secondary.typed.length > 0 && (
                <span
                  style={{
                    display: "inline-block",
                    animation: "blink-cursor 0.8s step-end infinite",
                  }}
                >
                  _
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── BODY TEXT ──────────────────────────────────────── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'Spectral', serif",
            fontStyle: "italic",
            fontSize: "1.05rem",
            color: "#6B5E4A",
            lineHeight: 1.78,
            maxWidth: 560,
          }}
        >
          {bodyText}
        </motion.p>
      </div>
    </section>
  );
}
