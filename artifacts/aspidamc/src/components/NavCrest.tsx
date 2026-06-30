import { useEffect, useRef } from "react";

export function NavCrest({ scrolled }: { scrolled: boolean }) {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    pathRefs.current.forEach((path, i) => {
      if (!path) return;
      const len = path.getTotalLength();
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len);
      path.style.transition = `stroke-dashoffset 0.8s ease ${i * 0.25}s`;
      requestAnimationFrame(() => { path.style.strokeDashoffset = "0"; });
    });
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-8 py-4 transition-all duration-300 ${
        scrolled ? "bg-[#0A0908]/90 backdrop-blur-sm border-b border-[#2A2620]" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <svg width="32" height="36" viewBox="0 0 32 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shield outline — pentagon */}
          <path
            ref={el => { pathRefs.current[0] = el; }}
            d="M16 2 L30 8 L30 22 L16 34 L2 22 L2 8 Z"
            stroke="#D4B14A" strokeWidth="1.5" fill="none" strokeLinejoin="round"
          />
          {/* Inner diamond */}
          <path
            ref={el => { pathRefs.current[1] = el; }}
            d="M16 10 L22 18 L16 26 L10 18 Z"
            stroke="#D4B14A" strokeWidth="1" fill="none" strokeLinejoin="round"
          />
          {/* Center dot implied by cross lines */}
          <path
            ref={el => { pathRefs.current[2] = el; }}
            d="M16 10 L16 26 M10 18 L22 18"
            stroke="#D4B14A" strokeWidth="0.75" fill="none"
          />
        </svg>
        <span className="font-cinzel text-sm tracking-[0.3em] font-bold" style={{ color: "#D4B14A" }}>
          ASPIDAMC
        </span>
      </div>
      <div className="flex gap-6 md:gap-8 mt-4 md:mt-0">
        <a
          href="#pantheon"
          data-testid="link-nav-pantheon"
          className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase transition-colors"
          style={{ color: "#E8E2D0" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#D4B14A")}
          onMouseLeave={e => (e.currentTarget.style.color = "#E8E2D0")}
        >
          The Pantheon
        </a>
        <a
          href="#gates"
          data-testid="link-nav-join"
          className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase transition-colors"
          style={{ color: "#E8E2D0" }}
          onMouseEnter={e => (e.currentTarget.style.color = "#D4B14A")}
          onMouseLeave={e => (e.currentTarget.style.color = "#E8E2D0")}
        >
          Join
        </a>
      </div>
    </nav>
  );
}