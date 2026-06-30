import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Nav } from "@/components/Nav";
import { HeroIllustration } from "@/components/HeroIllustration";
import { NotchedCard } from "@/components/NotchedCard";
import { SiDiscord, SiX, SiMinetest } from "react-icons/si";

const FACTIONS = [
  { glyph: "⚡", name: "OLYMPUS",    sub: "House of Sky",    description: "Sovereign, proud, relentless. Those who fly highest fall the hardest.",       perk: "LIGHTNING STRIKE", num: "01" },
  { glyph: "🔱", name: "THE DEPTHS", sub: "House of Ocean",  description: "Patience is the weapon. They strike from below when the tide turns.",           perk: "WATER BREATHING",  num: "02" },
  { glyph: "⚔",  name: "ARES",       sub: "House of War",    description: "No fortress holds. Born for the front line — live and die by the blade.",       perk: "+15% MELEE DMG",   num: "03" },
  { glyph: "🦉", name: "ATHENA",     sub: "House of Wisdom", description: "Strategy, traps, outmaneuvering. The grey-eyed goddess rewards patience.",       perk: "REVEAL ENEMIES",   num: "04" },
  { glyph: "💀", name: "HADES",      sub: "House of Death",  description: "Grows stronger with each death — friend's and foe's alike. Inevitable.",        perk: "SOUL HARVEST",     num: "05" },
  { glyph: "☀",  name: "HELIOS",     sub: "House of Sun",    description: "Light is fuel. They dominate open terrain and exposed enemies at dawn.",         perk: "DAYLIGHT SPRINT",  num: "06" },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  const { scrollY } = useScroll();
  const illustrationY = useTransform(scrollY, [0, 600], [0, -40]);

  useEffect(() => {
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyIp = () => {
    navigator.clipboard.writeText("play.aspidamc.net");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#F4F0E6] text-[#1A1614] overflow-x-hidden">
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <Nav scrolled={navScrolled} />

      {/* HERO SECTION */}
      <section className="relative min-h-screen pt-24 pb-16 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
        {/* Left edge index */}
        <div className="absolute left-[0.75rem] top-1/2 -translate-y-1/2 font-mono text-[9px] text-[#C9A227] tracking-widest uppercase origin-center rotate-[-90deg] hidden md:block">
          01Α
        </div>

        <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-8 relative z-10">
          <div className="flex-1 w-full md:w-[55%]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-mono text-[10px] text-[#C9A227] uppercase tracking-[0.3em] mb-4"
            >
              ■ 001
            </motion.div>
            
            <h1 className="font-display text-[#1A1614] flex flex-col items-start leading-[0.92]">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={!isLoading ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="text-[4.5rem] md:text-[7rem]"
              >
                RAISE.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={!isLoading ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-[6rem] md:text-[9rem]"
              >
                DEFEND.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={!isLoading ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-[7.5rem] md:text-[11rem] relative"
              >
                CONQUER.
                <div className="absolute bottom-[8px] left-0 w-full border-b-[4px] border-[#C9A227]"></div>
              </motion.span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="h-[1px] bg-[#C9A227] w-[80px] mt-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="font-serif italic text-[18px] text-[#6B5E4A] max-w-[380px] mt-6"
            >
              Raise your shield. Choose your house. War is coming to Olympus.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={!isLoading ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a
                href="#join"
                data-testid="link-hero-join"
                className="font-cinzel font-bold text-[12px] tracking-widest uppercase transition-all duration-300"
                style={{
                  background: "#C9A227",
                  color: "#1A1614",
                  padding: "12px 32px",
                  borderRadius: "999px",
                }}
                onMouseEnter={e => (e.currentTarget.style.filter = "brightness(1.1)")}
                onMouseLeave={e => (e.currentTarget.style.filter = "brightness(1)")}
              >
                JOIN THE SERVER
              </a>
              <a
                href="#pantheon"
                data-testid="link-hero-pantheon"
                className="font-cinzel font-bold text-[12px] tracking-widest uppercase transition-colors duration-300"
                style={{
                  border: "1.5px solid #C9A227",
                  color: "#C9A227",
                  padding: "12px 32px",
                  borderRadius: "999px",
                  background: "transparent",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(201,162,39,0.08)")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                MEET THE GODS
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={!isLoading ? { opacity: 1 } : {}}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="font-mono text-[9px] text-[#6B5E4A] tracking-widest mt-8 uppercase"
            >
              ASPIDAMC // FACTIONS PvP // OLYMPUS SERVER
            </motion.div>
          </div>

          <div className="flex-1 w-full md:w-[45%] flex justify-center mt-12 md:mt-0">
            <motion.div style={{ y: illustrationY }}>
              <HeroIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* PANTHEON SECTION */}
      <section id="pantheon" className="relative py-24 px-6 md:px-12 lg:px-20 bg-[#F4F0E6]">
        {/* Left edge index */}
        <div className="absolute left-[0.75rem] top-32 font-mono text-[9px] text-[#C9A227] tracking-widest uppercase origin-center rotate-[-90deg] hidden md:block">
          02Σ
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <div className="font-mono text-[10px] text-[#C9A227] tracking-widest mb-4">■ 002</div>
            <h2 className="font-display text-[5rem] text-[#1A1614] leading-none mb-2">THE PANTHEON</h2>
            <p className="font-serif italic text-[#6B5E4A] text-[18px]">
              Choose your house. Six factions. One victor.
            </p>
            <div className="h-[1px] w-full bg-[#E8E2D0] mt-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACTIONS.map((faction, i) => (
              <motion.div
                key={faction.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <NotchedCard
                  notch="br"
                  notchSize={20}
                  className="p-8 relative group transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(201,162,39,0.1)] hover:border-[rgba(201,162,39,0.4)]"
                >
                  <div className="absolute top-6 right-6 font-display text-[2.5rem] text-[#C9A227] opacity-40 leading-none">
                    {faction.num}
                  </div>
                  
                  <div className="text-[2.5rem] mb-4 leading-none">{faction.glyph}</div>
                  
                  <h3 className="font-cinzel text-[1.1rem] font-bold text-[#1A1614] tracking-widest uppercase mb-1">
                    {faction.name}
                  </h3>
                  
                  <div className="font-mono text-[9px] text-[#C9A227] uppercase tracking-widest mb-4">
                    {faction.sub}
                  </div>
                  
                  <div className="w-full h-[1px] bg-[#E8E2D0] mb-4" />
                  
                  <p className="font-serif text-[0.9rem] text-[#6B5E4A] leading-[1.6] mb-6 min-h-[4.8em]">
                    {faction.description}
                  </p>
                  
                  <span className="inline-block border border-[rgba(201,162,39,0.4)] font-mono text-[9px] text-[#C9A227] py-[3px] px-[10px] uppercase tracking-widest">
                    {faction.perk}
                  </span>
                </NotchedCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* JOIN SECTION */}
      <section id="join" className="relative py-24 px-6 md:px-12 lg:px-20 bg-[#F4F0E6]">
        {/* Left edge index */}
        <div className="absolute left-[0.75rem] top-32 font-mono text-[9px] text-[#C9A227] tracking-widest uppercase origin-center rotate-[-90deg] hidden md:block">
          03Π
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="font-mono text-[10px] text-[#C9A227] tracking-widest mb-4">■ 003</div>
            <h2 className="font-display text-[5rem] text-[#1A1614] leading-none mb-2">RAISE YOUR SHIELD</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <NotchedCard notch={["tl", "br"]} notchSize={36} className="w-full max-w-[640px] p-8 md:p-12 relative">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                <div>
                  <div className="font-mono text-[9px] text-[#C9A227] uppercase tracking-widest mb-2">
                    SERVER ADDRESS
                  </div>
                  <div className="font-mono text-[1.5rem] md:text-[2rem] text-[#1A1614] font-medium">
                    play.aspidamc.net
                  </div>
                </div>
                
                <button
                  onClick={handleCopyIp}
                  data-testid="button-copy-ip"
                  className="font-cinzel text-[11px] uppercase tracking-widest transition-colors whitespace-nowrap"
                  style={{
                    border: "1.5px solid #C9A227",
                    color: "#C9A227",
                    padding: "8px 24px",
                    borderRadius: "999px",
                    background: "transparent",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = "rgba(201,162,39,0.08)")}
                  onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                >
                  {copied ? "COPIED ✓" : "COPY IP"}
                </button>
              </div>

              <div className="w-full h-[1px] bg-[#E8E2D0] mb-8" />

              <div className="flex flex-wrap gap-8 font-mono text-[10px] text-[#1A1614] tracking-widest">
                <div>
                  <span className="text-[#C9A227] mr-2">VERSION</span> 1.20+
                </div>
                <div>
                  <span className="text-[#C9A227] mr-2">MODE</span> FACTIONS PvP
                </div>
                <div>
                  <span className="text-[#C9A227] mr-2">PLAYERS</span> 150/500
                </div>
              </div>

              <div className="absolute bottom-6 right-8 font-serif italic text-[11px] text-[#6B5E4A]">
                Forged in bronze. Tested in war.
              </div>
            </NotchedCard>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#F4F0E6] border-t border-[#E8E2D0] py-8 px-6 md:px-12 relative z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-cinzel text-[14px] text-[#1A1614] tracking-widest font-bold">
            ΑΣΠΙΔΑMC
          </div>

          <div className="flex gap-8">
            {[
              { href: "#discord", label: "Discord", Icon: SiDiscord, testId: "link-footer-discord" },
              { href: "#twitter", label: "Twitter", Icon: SiX, testId: "link-footer-twitter" },
              { href: "#store", label: "Store", Icon: SiMinetest, testId: "link-footer-store" },
            ].map(({ href, label, Icon, testId }) => (
              <a
                key={label}
                href={href}
                data-testid={testId}
                className="flex items-center gap-2 group transition-colors"
              >
                <Icon className="text-[#6B5E4A] group-hover:text-[#C9A227] transition-colors" />
                <span className="font-mono text-[9px] text-[#6B5E4A] group-hover:text-[#C9A227] uppercase tracking-widest transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </div>

          <div className="font-serif text-[11px] text-[#6B5E4A]">
            © 2024 AspidaMC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}