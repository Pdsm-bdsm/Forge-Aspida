import { useState, useEffect } from "react";

const BOOT_LINES = [
  "> quenching bronze..........OK",
  "> engraving sigil...........OK",
  "> invoking pantheon..........OK",
  "> raising aspida.............OK",
  "> calibrating pantheon.......OK",
];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [loadPct, setLoadPct] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let lineIdx = 0;

    const showNextLine = () => {
      if (lineIdx < BOOT_LINES.length) {
        lineIdx++;
        setVisibleLines(lineIdx);
        timer = setTimeout(showNextLine, 300);
      } else {
        // Start % counter
        let pct = 0;
        const interval = setInterval(() => {
          pct += Math.ceil(Math.random() * 4 + 2);
          if (pct >= 100) {
            pct = 100;
            setLoadPct(100);
            clearInterval(interval);
            setDone(true);
            onComplete();
          } else {
            setLoadPct(pct);
          }
        }, 16);
      }
    };

    timer = setTimeout(showNextLine, 400);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center"
      style={{ background: "#0A0908" }}
    >
      <div style={{ paddingLeft: "10vw", maxWidth: 560 }}>
        <p
          className="font-cinzel tracking-[0.2em] mb-6 text-lg font-bold"
          style={{ color: "#D4B14A", letterSpacing: "0.25em" }}
        >
          ASPIDA-OS // INITIALIZING
        </p>
        <div className="space-y-1">
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <p key={i} className="font-mono text-sm" style={{ color: "#D4B14A" }}>
              <span style={{ opacity: 0.5 }}>{line.split("OK")[0]}</span>
              <span style={{ color: "#E8E2D0" }}>OK</span>
            </p>
          ))}
          {loadPct !== null && (
            <p className="font-mono text-sm mt-3" style={{ color: "#D4B14A" }}>
              LOADING — {loadPct}%{" "}
              <span className="blink-cursor">█</span>
            </p>
          )}
          {loadPct === null && visibleLines > 0 && (
            <span className="font-mono text-sm blink-cursor" style={{ color: "#D4B14A" }}>
              █
            </span>
          )}
        </div>
      </div>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .blink-cursor { animation: blink 0.9s step-end infinite; }
      `}</style>
    </div>
  );
}