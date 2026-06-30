import { NotchedCard } from "./NotchedCard";

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[560px] h-[480px] md:h-[560px] mx-auto flex flex-col md:block">
      {/* PLACEHOLDER ART A — replace with: character illustration, god silhouette, 340×380px */}
      <NotchedCard
        notch="br"
        notchSize={36}
        className="relative w-full md:w-[340px] h-[380px] flex-shrink-0 z-10 md:absolute top-0 left-0"
        border="transparent"
        bg="transparent"
        style={{
          background: "radial-gradient(ellipse at 40% 30%, #C9A227 0%, #8B6010 40%, #1A1614 100%)",
        }}
      >
        <span aria-hidden="true" className="hidden">
          /* ILLUSTRATION A — swap for god silhouette art */
        </span>
        <div
          className="absolute inset-0 z-0"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(201,162,39,0.35) 0%, transparent 60%)",
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full z-10"
          viewBox="0 0 340 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shield silhouette outline */}
          <path
            d="M170 80 L250 110 L250 210 L170 290 L90 210 L90 110 Z"
            stroke="rgba(244,240,230,0.15)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </NotchedCard>

      {/* PLACEHOLDER ART B — replace with: faction scene, architectural background, 300×320px */}
      <NotchedCard
        notch="tl"
        notchSize={36}
        className="relative w-full md:w-[300px] h-[320px] z-20 md:absolute mt-[-100px] md:mt-0 md:top-[160px] md:left-[220px] ml-auto w-4/5"
        border="rgba(201,162,39,0.3)"
        bg="transparent"
        style={{
          background: "linear-gradient(135deg, #F4F0E6 0%, #E8E2D0 50%, #D4C9B0 100%)",
          boxShadow: "4px 8px 32px rgba(201,162,39,0.12)",
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-30"
          viewBox="0 0 300 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Temple architecture line art */}
          <path d="M50 140 L250 140" stroke="#C9A227" strokeWidth="1.5" />
          <path d="M50 150 L250 150" stroke="#C9A227" strokeWidth="1" />
          <path d="M150 70 L50 130 L250 130 Z" stroke="#C9A227" strokeWidth="1.5" />
          <path d="M80 150 L80 300 M130 150 L130 300 M170 150 L170 300 M220 150 L220 300" stroke="#C9A227" strokeWidth="1" />
        </svg>
        <div className="absolute bottom-4 right-4 font-mono text-[9px] text-[#6B5E4A] tracking-widest text-right">
          /* ILLUSTRATION B<br/>swap for faction scene art */
        </div>
      </NotchedCard>
    </div>
  );
}