import React, { useState, useEffect } from "react";
import { ShieldScene } from "@/components/ShieldScene";
import { LoadingScreen } from "@/components/LoadingScreen";
import { FactionCard } from "@/components/FactionCard";
import { SiDiscord, SiX, SiMinetest } from "react-icons/si";

const FACTIONS = [
  { icon: "⚡", name: "Olympus", description: "The ruling house of the sky. Sovereign, proud, and relentless — those who fly highest fall the hardest.", perk: "Lightning Strike ability" },
  { icon: "🔱", name: "The Depths", description: "Masters of the ocean abyss. Patience is their weapon; they strike from below when the tide turns.", perk: "Water Breathing passive" },
  { icon: "⚔️", name: "Ares", description: "Born for the front line. No fortress holds against the war-house — they live and die by the blade.", perk: "+15% melee damage" },
  { icon: "🦉", name: "Athena", description: "Wisdom is power. The house of the grey-eyed goddess excels in strategy, traps, and outwitting enemies.", perk: "Reveal nearby enemies" },
  { icon: "💀", name: "Hades", description: "Rulers of the underworld. They grow stronger with each death — friend's and foe's alike.", perk: "Soul Harvest on kill" },
  { icon: "☀️", name: "Helios", description: "Blessed by the sun-chariot. Light fuels them; they dominate open terrain and exposed enemies.", perk: "Daytime speed boost" },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyIp = () => {
    navigator.clipboard.writeText("play.aspidamc.net");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-background min-h-screen selection:bg-primary/30 text-foreground overflow-x-hidden">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 transition-all duration-300 flex justify-between items-center ${
          navScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="font-cinzel text-primary font-bold tracking-widest text-lg">
          <a href="#" data-testid="link-home">⚔ ASPIDAMC</a>
        </div>
        <div className="hidden md:flex gap-8 font-cinzel text-sm tracking-wider">
          <a href="#pantheon" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-pantheon">The Pantheon</a>
          <a href="#join" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-join">Join</a>
          <a href="#discord" className="text-foreground hover:text-primary transition-colors" data-testid="link-nav-discord">Discord</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <ShieldScene />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4 pointer-events-none">
          <h1 
            className="font-cinzel font-black text-accent text-[clamp(3rem,10vw,8rem)] tracking-[0.15em] mb-4"
            style={{ textShadow: "0 0 30px rgba(240, 199, 94, 0.4), 0 0 10px rgba(240, 199, 94, 0.8)" }}
          >
            ASPIDAMC
          </h1>
          <p className="font-serif italic text-foreground/90 text-[clamp(1rem,2.5vw,1.4rem)] max-w-2xl mx-auto mb-10">
            Raise your shield. Choose your house. War is coming to Olympus.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pointer-events-auto">
            <a 
              href="#join"
              data-testid="link-hero-join"
              className="bg-primary text-background font-cinzel tracking-[0.1em] uppercase font-bold px-8 py-3 rounded-sm transition-all hover:brightness-110 hover:shadow-[0_0_15px_rgba(201,162,39,0.4)]"
            >
              Join the Server
            </a>
            <a 
              href="#pantheon"
              data-testid="link-hero-pantheon"
              className="bg-transparent border border-primary text-primary font-cinzel tracking-[0.1em] uppercase font-bold px-8 py-3 rounded-sm transition-all hover:bg-primary/15"
            >
              View the Pantheon
            </a>
          </div>
          <div className="absolute bottom-8 animate-bounce text-primary/70">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
      </section>

      {/* Pantheon Section */}
      <section id="pantheon" className="relative py-32 px-6 md:px-12 bg-[#110E0A] z-20">
        {/* Subtle noise overlay via CSS would be applied to the section bg */}
        <div className="max-w-6xl mx-auto relative">
          <div className="flex items-center justify-center mb-16 gap-6 opacity-80">
            <div className="h-px bg-primary/30 flex-grow max-w-[100px]"></div>
            <h2 className="font-cinzel text-primary text-3xl md:text-4xl tracking-[0.15em] font-bold text-center">
              THE PANTHEON
            </h2>
            <div className="h-px bg-primary/30 flex-grow max-w-[100px]"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACTIONS.map((faction, i) => (
              <FactionCard key={faction.name} index={i} {...faction} />
            ))}
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-32 px-6 bg-background relative z-20 border-t border-border/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-cinzel text-primary text-3xl tracking-[0.15em] font-bold mb-10">
            RAISE YOUR SHIELD
          </h2>
          
          <div className="bg-card border-2 border-primary/40 p-10 rounded-sm relative group overflow-hidden">
            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <p className="font-mono text-primary text-xs uppercase tracking-widest mb-4">
              Server Address
            </p>
            <h3 className="font-mono text-accent text-3xl font-bold mb-6 break-all">
              play.aspidamc.net
            </h3>
            <button 
              onClick={copyIp}
              data-testid="button-copy-ip"
              className="bg-transparent border border-primary text-primary font-cinzel uppercase text-sm tracking-wider px-6 py-2 rounded-sm mb-10 transition-all hover:bg-primary/15 min-w-[140px]"
            >
              {copied ? "✓ Copied!" : "Copy IP"}
            </button>

            <div className="flex flex-col sm:flex-row justify-center gap-8 sm:gap-12 text-left sm:text-center border-t border-border/40 pt-8">
              <div className="flex flex-col items-center">
                <span className="font-mono text-primary text-[0.65rem] uppercase tracking-wider mb-1">Version</span>
                <span className="font-mono text-foreground text-sm">1.21.x</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-mono text-primary text-[0.65rem] uppercase tracking-wider mb-1">Mode</span>
                <span className="font-mono text-foreground text-sm">Factions PvP</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="font-mono text-primary text-[0.65rem] uppercase tracking-wider mb-1">Players</span>
                <span className="font-mono text-foreground text-sm">0 / 200</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080604] border-t border-border/10 py-8 px-6 md:px-12 relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-cinzel text-primary text-sm font-bold tracking-widest">
            ⚔ ASPIDAMC
          </div>
          <div className="flex gap-8">
            <a href="#discord" className="flex items-center gap-2 group" data-testid="link-footer-discord">
              <SiDiscord className="text-foreground/60 group-hover:text-primary transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-foreground/60 group-hover:text-primary transition-colors">Discord</span>
            </a>
            <a href="#twitter" className="flex items-center gap-2 group" data-testid="link-footer-twitter">
              <SiX className="text-foreground/60 group-hover:text-primary transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-foreground/60 group-hover:text-primary transition-colors">Twitter</span>
            </a>
            <a href="#store" className="flex items-center gap-2 group" data-testid="link-footer-store">
              <SiMinetest className="text-foreground/60 group-hover:text-primary transition-colors text-xs" />
              <span className="font-mono text-[0.65rem] uppercase tracking-widest text-foreground/60 group-hover:text-primary transition-colors">Store</span>
            </a>
          </div>
          <div className="font-serif text-[0.7rem] text-foreground/40">
            © 2024 AspidaMC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
