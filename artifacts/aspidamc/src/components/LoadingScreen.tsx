import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const WORD = ["Α", "Σ", "Π", "Ι", "Δ", "Α", "M", "C"];

const LAUNCH_OFFSETS: [string, string][] = [
  ["-130vw", "-20vh"],
  ["-80vw", "110vh"],
  ["0vw", "-120vh"],
  ["90vw", "-90vh"],
  ["-90vw", "90vh"],
  ["0vw", "130vh"],
  ["100vw", "-30vh"],
  ["130vw", "30vh"],
];

type Phase = "assembling" | "assembled" | "splitting" | "done";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<Phase>("assembling");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("assembled"), 1500);
    const t2 = setTimeout(() => setPhase("splitting"), 2000);
    const t3 = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0A0908",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.04em" }}>
        {WORD.map((letter, i) => {
          const [lx, ly] = LAUNCH_OFFSETS[i];
          const isLeft = i < 4;

          const getAnimate = () => {
            if (phase === "assembling") return { x: 0, y: 0, opacity: 1, scale: 1 };
            if (phase === "assembled") return { x: 0, y: 0, opacity: 1, scale: 1 };
            if (phase === "splitting")
              return {
                x: isLeft ? "-65vw" : "65vw",
                y: 0,
                opacity: 0,
                scale: 0.85,
              };
            return { x: 0, y: 0, opacity: 1, scale: 1 };
          };

          const getTransition = () => {
            if (phase === "assembling")
              return { delay: i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const };
            if (phase === "splitting")
              return {
                delay: i * 0.018,
                duration: 0.5,
                ease: [0.7, 0, 1, 0.8] as const,
              };
            return { duration: 0 };
          };

          return (
            <motion.span
              key={i}
              initial={{ x: lx, y: ly, opacity: 0, scale: 0.9 }}
              animate={getAnimate()}
              transition={getTransition()}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "clamp(2.8rem, 7.5vw, 6.5rem)",
                fontWeight: 700,
                color: "#F4F0E6",
                letterSpacing: "0.04em",
                display: "inline-block",
                lineHeight: 1,
              }}
            >
              {letter}
            </motion.span>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "assembled" ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          bottom: "8vh",
          left: "50%",
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "10px",
          color: "#C9A227",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
        }}
      >
        // initializing pantheon registry
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(201,162,39,0.08) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
