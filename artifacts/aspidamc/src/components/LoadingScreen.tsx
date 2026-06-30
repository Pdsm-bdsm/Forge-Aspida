import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGES = [
  "QUENCHING THE BRONZE",
  "ENGRAVING THE SIGIL",
  "INVOKING THE PANTHEON",
  "RAISING THE ASPIDA",
];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const totalDuration = 3000;
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const p = currentStep / steps;
      setProgress(p);

      const nextStage = Math.min(Math.floor(p * STAGES.length), STAGES.length - 1);
      if (nextStage !== stage) {
        setStage(nextStage);
      }

      if (currentStep >= steps) {
        clearInterval(interval);
        setIsFading(true);
        setTimeout(onComplete, 800); // Wait for fade out
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [stage, onComplete]);

  return (
    <AnimatePresence>
      {!isFading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0B08]"
        >
          <div className="relative w-32 h-32 mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="60"
                stroke="rgba(201, 162, 39, 0.15)"
                strokeWidth="4"
                fill="none"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="60"
                stroke="#C9A227"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDasharray: 377, strokeDashoffset: 377 }}
                animate={{ strokeDashoffset: 377 - 377 * progress }}
                transition={{ duration: 0.05, ease: "linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-cinzel text-primary text-xl font-bold">
                {Math.round(progress * 100)}%
              </span>
            </div>
          </div>
          <div className="h-8 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-cinzel tracking-[0.2em] text-primary text-sm text-center"
              >
                {STAGES[stage]}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
