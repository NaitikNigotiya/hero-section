import React from "react";
import { motion } from "framer-motion";
import { useMouseParallax } from "../hooks/useMouseParallax";

export const HeroSection: React.FC = () => {
  const parallax = useMouseParallax(0.025);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-0 px-4 sm:px-8 max-w-[1600px] mx-auto overflow-hidden z-10">

      {/* Subtle ambient color washes — no glow, just color presence */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[55%] h-[65%] rounded-full bg-[#9D4EDD]/8 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[45%] h-[50%] rounded-full bg-[#FF3D6E]/6 blur-[120px]" />
      </div>

      {/* Kicker Badge */}
      <div className="relative z-20 flex flex-col items-center justify-center pt-2 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF3D6E]/10 border border-[#FF3D6E]/30 text-[11px] font-small-label text-[#FF3D6E] uppercase tracking-[0.18em]"
        >
          <span className="w-1 h-1 rounded-full bg-[#FF3D6E]" />
          <span className="font-logo text-white">CYBERZONE</span>
          <span className="text-[#FF3D6E]/50">·</span>
          <span>Game beyond reality</span>
        </motion.div>
      </div>

      {/*
        MAIN HERO VIEWPORT CONTAINER
        Layer 1: Background title "METAVERSE"
        Layer 2: Centered character PNG
      */}
      <div className="relative w-full flex-1 flex flex-col justify-center items-center my-auto min-h-[700px] sm:min-h-[780px]">

        {/* LAYER 1: Large background title */}
        <div className="absolute inset-0 flex items-start justify-center pt-8 sm:pt-10 lg:pt-12 pointer-events-none select-none z-0 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black tracking-tighter text-[#F5F5FA]/65 leading-none uppercase text-center whitespace-nowrap cursor-default select-none"
            style={{
              fontSize: "clamp(3.5rem, 14vw, 11.5rem)",
              filter: "blur(0.8px)",
              maskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 55%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 92% 92% at 50% 50%, black 55%, transparent 100%)",
            }}
          >
            METAVERSE
          </motion.h1>
        </div>

        {/* LAYER 2: Character image */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10 overflow-visible">
          <motion.div
            style={{ x: parallax.x * 1.8, y: parallax.y * 1.8 }}
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
            className="relative w-full max-w-[950px] lg:max-w-[1150px] xl:max-w-[1250px] h-[92%] lg:h-[100%] flex items-end justify-center bottom-0"
          >
            {/* Dark grounding shadow */}
            <div className="absolute bottom-0 w-[60%] h-[30%] rounded-full bg-black/50 blur-[80px] -z-10" />

            <img
              src="/character.png"
              alt="CyberZone Gaming Character"
              className="w-full h-full object-contain object-bottom filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
