import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export interface PatternACta {
  primary: { label: string; href: string; testId?: string };
  secondary?: { label: string; href: string; testId?: string };
}

export interface PatternASectionProps {
  id?: string;
  /** Rich gradient string for the full-bleed card. Place your commissioned art here. */
  cardBg: string;
  /** An SVG or div rendered inside the card as placeholder illustration art. */
  placeholderArt?: React.ReactNode;
  scrollHeight?: number;
  leftTick?: string;
  eyebrow: string;
  /** Each line becomes its own progressively-larger Bebas Neue heading */
  headlineLines: string[];
  tagline?: string;
  cta?: PatternACta;
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.06 } },
  exit: { transition: { staggerChildren: 0.07, staggerDirection: -1 } },
};

const lineVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.3, ease: "easeIn" as const } },
};

export function PatternASection({
  id,
  cardBg,
  placeholderArt,
  scrollHeight = 450,
  leftTick,
  eyebrow,
  headlineLines,
  tagline,
  cta,
}: PatternASectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Text is visible while card is fully expanded (25%-76% of section scroll)
  const [textVisible, setTextVisible] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setTextVisible(v > 0.25 && v < 0.74);
  });

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    if (!wrapper || !card) return;

    const notch = { px: 72 };

    const applyClip = () => {
      const n = Math.round(notch.px);
      card.style.clipPath =
        n <= 1
          ? "none"
          : `polygon(${n}px 0%, 100% 0%, 100% calc(100% - ${n}px), calc(100% - ${n}px) 100%, 0% 100%, 0% ${n}px)`;
    };
    applyClip();

    // Timeline proportions (total = 10):
    //   0.0 – 2.5  (25%): grow in — small notched card → full bleed
    //   2.5 – 7.5  (50%): HOLD at full bleed (dominant state)
    //   7.5 – 8.0  ( 5%): zoom pulse (scale 1.0 → 1.055)
    //   8.0 – 10.0 (20%): shrink out → small notched card at upper-left
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.85,
      },
    });

    // Phase 1 — grow in
    tl.fromTo(
      card,
      { scale: 0.28, x: "0%", y: "0%", transformOrigin: "50% 50%" },
      { scale: 1.0, ease: "none", duration: 2.5 }
    );
    tl.to(notch, { px: 0, ease: "none", duration: 2.5, onUpdate: applyClip }, 0);

    // Phase 2 — hold (no tween needed; just advance time)
    tl.to({}, { duration: 5 });

    // Phase 3 — zoom pulse
    tl.to(card, { scale: 1.055, ease: "none", duration: 0.5 });

    // Phase 4 — shrink to upper-left notched card
    tl.to(card, { scale: 0.28, x: "-22%", y: "-18%", ease: "none", duration: 2 });
    tl.to(notch, { px: 72, ease: "none", duration: 2, onUpdate: applyClip }, "<");

    return () => {
      tl.kill();
    };
  }, []);

  const headlineSizes = ["clamp(3rem,7vw,7rem)", "clamp(4rem,9vw,9.5rem)", "clamp(5rem,11.5vw,12.5rem)"];

  return (
    <div
      ref={wrapperRef}
      id={id}
      style={{ height: `${scrollHeight}vh`, position: "relative" }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          background: "#F4F0E6",
        }}
      >
        {/* ── MORPHING CARD ──────────────────────────────────── */}
        <div
          ref={cardRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: cardBg,
            zIndex: 10,
            willChange: "transform, clip-path",
            overflow: "hidden",
          }}
        >
          {/* PLACEHOLDER ART — swap this node for real commissioned illustration */}
          {placeholderArt}

          {/* Gradient vignette for text legibility */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.22) 40%, transparent 72%)",
              zIndex: 5,
            }}
          />

          {/* Left-edge tick mark */}
          {leftTick && (
            <div
              style={{
                position: "absolute",
                left: "1.2rem",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 15,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: "rgba(244,240,230,0.32)",
                letterSpacing: "0.2em",
                writingMode: "vertical-rl",
                textTransform: "uppercase",
                userSelect: "none",
              }}
            >
              {leftTick}
            </div>
          )}

          {/* ── TEXT OVERLAY — staggers in AFTER card reaches full screen ── */}
          <div
            style={{
              position: "absolute",
              bottom: "6vh",
              left: "8vw",
              right: "8vw",
              zIndex: 20,
            }}
          >
            <AnimatePresence mode="wait">
              {textVisible && (
                <motion.div
                  key="textblock"
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                >
                  {/* Eyebrow */}
                  <motion.div
                    variants={lineVariants}
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "10px",
                      color: "rgba(201,162,39,0.9)",
                      letterSpacing: "0.3em",
                      textTransform: "uppercase",
                      marginBottom: "1rem",
                    }}
                  >
                    {eyebrow}
                  </motion.div>

                  {/* Headline lines — each progressively larger */}
                  <div>
                    {headlineLines.map((line, i) => (
                      <motion.div
                        key={i}
                        variants={lineVariants}
                        style={{
                          fontFamily: "'Bebas Neue', sans-serif",
                          fontSize: headlineSizes[Math.min(i, headlineSizes.length - 1)],
                          color: "#F4F0E6",
                          lineHeight: 0.88,
                          display: "block",
                          position: "relative",
                        }}
                      >
                        {line}
                        {/* Bronze underline on last headline line */}
                        {i === headlineLines.length - 1 && (
                          <span
                            style={{
                              position: "absolute",
                              bottom: "6px",
                              left: 0,
                              right: 0,
                              height: "3px",
                              background: "#C9A227",
                              display: "block",
                            }}
                          />
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Tagline */}
                  {tagline && (
                    <motion.p
                      variants={lineVariants}
                      style={{
                        fontFamily: "'Spectral', serif",
                        fontStyle: "italic",
                        fontSize: "1rem",
                        color: "rgba(244,240,230,0.62)",
                        maxWidth: 440,
                        lineHeight: 1.65,
                        marginTop: "1.2rem",
                        marginBottom: "1.6rem",
                      }}
                    >
                      {tagline}
                    </motion.p>
                  )}

                  {/* CTA buttons */}
                  {cta && (
                    <motion.div
                      variants={lineVariants}
                      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
                    >
                      <a
                        href={cta.primary.href}
                        data-testid={cta.primary.testId}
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
                        {cta.primary.label}
                      </a>
                      {cta.secondary && (
                        <a
                          href={cta.secondary.href}
                          data-testid={cta.secondary.testId}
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
                            transition: "border-color 0.2s, color 0.2s",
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
                          {cta.secondary.label}
                        </a>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
