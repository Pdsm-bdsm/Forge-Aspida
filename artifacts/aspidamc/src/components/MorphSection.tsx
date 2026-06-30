import { useRef, useEffect, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MorphSectionProps {
  children?: ReactNode;
  cardBg: string;
  parchmentContent?: ReactNode;
  scrollHeight?: number;
  id?: string;
  overlayGradient?: string;
}

export function MorphSection({
  children,
  cardBg,
  parchmentContent,
  scrollHeight = 280,
  id,
  overlayGradient = "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 45%, transparent 75%)",
}: MorphSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    const overlay = overlayRef.current;
    if (!wrapper || !card || !overlay) return;

    const notch = { px: 72 };

    const applyClip = () => {
      const n = Math.round(notch.px);
      card.style.clipPath =
        n <= 1
          ? "none"
          : `polygon(${n}px 0%, 100% 0%, 100% calc(100% - ${n}px), calc(100% - ${n}px) 100%, 0% 100%, 0% ${n}px)`;
    };

    applyClip();

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: wrapper,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.7,
      },
    });

    tl.fromTo(
      card,
      { scale: 0.28, transformOrigin: "50% 50%" },
      { scale: 1.0, ease: "none", duration: 7 }
    );

    tl.to(
      notch,
      { px: 0, ease: "none", duration: 7, onUpdate: applyClip },
      0
    );

    tl.fromTo(
      overlay,
      { opacity: 0 },
      { opacity: 1, ease: "none", duration: 3 }
    );

    return () => {
      tl.kill();
    };
  }, []);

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
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {parchmentContent && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              padding: "0 8vw",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {parchmentContent}
          </div>
        )}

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
          }}
        >
          <div
            ref={overlayRef}
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0,
              zIndex: 20,
              background: overlayGradient,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "6vh 8vw",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
