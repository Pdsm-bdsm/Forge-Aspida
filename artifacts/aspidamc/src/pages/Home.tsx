import React, { useState, useEffect } from "react";
import { ShieldScene } from "@/components/ShieldScene";
import { LoadingScreen } from "@/components/LoadingScreen";
import { NavCrest } from "@/components/NavCrest";
import { SectionProgress } from "@/components/SectionProgress";
import { PantheonOrbit } from "@/components/PantheonOrbit";
import { GatesScene } from "@/components/GatesScene";
import { SiDiscord, SiX, SiMinetest } from "react-icons/si";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);

      // Section tracking for progress
      const forge = document.getElementById("forge");
      const pantheon = document.getElementById("pantheon");
      const gates = document.getElementById("gates");
      
      const scrollY = window.scrollY + window.innerHeight / 2;

      if (gates && scrollY > gates.offsetTop) {
        setActiveSection(2);
      } else if (pantheon && scrollY > pantheon.offsetTop) {
        setActiveSection(1);
      } else {
        setActiveSection(0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-[#0A0908] min-h-screen text-[#E8E2D0] overflow-x-hidden scanlines">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <NavCrest scrolled={navScrolled} />
      <SectionProgress active={activeSection} />

      {/* 01 — FORGE */}
      <section id="forge" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#0A0908]">
        <ShieldScene />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none pt-12">
          <h1 
            className="font-cinzel font-black text-[clamp(3rem,9vw,7rem)] tracking-[0.2em] mb-8"
            style={{ color: "#D4B14A", textShadow: "0 0 40px rgba(212,177,74,0.3)" }}
          >
            ASPIDAMC
          </h1>
          <div className="w-[120px] border-b border-[#D4B14A] opacity-40 mb-8"></div>
          <p className="font-serif italic text-[#E8E2D0] text-[clamp(0.9rem,2vw,1.2rem)] max-w-2xl mx-auto mb-12">
            Raise your shield. Choose your house. War is coming to Olympus.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 pointer-events-auto">
            <a 
              href="#gates"
              data-testid="link-hero-join"
              className="bg-transparent border border-[#D4B14A] text-[#D4B14A] font-cinzel tracking-[0.1em] uppercase px-8 py-3 rounded-none transition-all hover:bg-[#D4B14A]/10 text-sm"
            >
              JOIN THE SERVER
            </a>
            <a 
              href="#pantheon"
              data-testid="link-hero-pantheon"
              className="bg-transparent border border-[#D4B14A] text-[#D4B14A] font-cinzel tracking-[0.1em] uppercase px-8 py-3 rounded-none transition-all hover:bg-[#D4B14A]/10 text-sm"
            >
              VIEW THE PANTHEON
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 animate-bounce text-[#D4B14A] font-mono text-xs z-20">
          ↓
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0908] to-transparent z-10 pointer-events-none" />
      </section>

      {/* 02 — PANTHEON */}
      <section id="pantheon" className="relative z-20 bg-[#0A0908]">
        <PantheonOrbit />
      </section>

      {/* 03 — GATES */}
      <section id="gates" className="relative z-20 bg-[#0A0908]">
        <GatesScene />
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0908] border-t border-[#2A2620] py-8 px-6 md:px-12 relative z-30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-cinzel text-[#D4B14A] text-sm font-bold tracking-[0.3em]">
            ASPIDAMC
          </div>
          <div className="flex gap-8">
            <a href="#discord" className="flex items-center gap-2 group" data-testid="link-footer-discord">
              <SiDiscord className="text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors">Discord</span>
            </a>
            <a href="#twitter" className="flex items-center gap-2 group" data-testid="link-footer-twitter">
              <SiX className="text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors">Twitter</span>
            </a>
            <a href="#store" className="flex items-center gap-2 group" data-testid="link-footer-store">
              <SiMinetest className="text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-[#E8E2D0]/60 group-hover:text-[#D4B14A] transition-colors">Store</span>
            </a>
          </div>
          <div className="font-serif text-[0.7rem] text-[#E8E2D0]/40">
            © 2024 AspidaMC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}