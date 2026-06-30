import { useEffect, useState } from "react";

export function Nav({ scrolled }: { scrolled: boolean }) {
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-8 py-4 transition-all duration-300 ${
        scrolled ? "backdrop-blur-sm" : ""
      }`}
      style={{
        background: scrolled ? "rgba(244,240,230,0.92)" : "transparent",
        borderBottom: scrolled ? "1px solid #E8E2D0" : "1px solid transparent",
      }}
    >
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-[4px] justify-center items-center h-[18px]">
          <div style={{ width: "18px", height: "1.5px", background: "#1A1614" }} />
          <div style={{ width: "18px", height: "1.5px", background: "#1A1614" }} />
          <div style={{ width: "18px", height: "1.5px", background: "#1A1614" }} />
        </div>
        <span className="font-cinzel font-bold text-[14px] tracking-widest text-[#1A1614]">
          ΑΣΠΙΔΑMC
        </span>
      </div>
      <div>
        <a
          href="#join"
          data-testid="button-nav-join"
          className="font-cinzel text-[11px] tracking-widest uppercase transition-colors"
          style={{
            border: "1.5px solid #C9A227",
            color: "#C9A227",
            padding: "6px 18px",
            borderRadius: "999px",
            background: "transparent",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(201,162,39,0.08)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        >
          JOIN
        </a>
      </div>
    </nav>
  );
}