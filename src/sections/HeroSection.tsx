import React from "react";
import { motion } from "framer-motion";
import { useMouseParallax } from "../hooks/useMouseParallax";

export const HeroSection: React.FC = () => {
  const parallax = useMouseParallax(0.025);

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-0 px-4 sm:px-8 max-w-[1600px] mx-auto overflow-hidden z-10">
      
      {/* Tagline / Subtitle Badge */}
      <div className="relative z-20 flex flex-col items-center justify-center pt-2 sm:pt-4">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#121218]/90 border border-[#FF2E63]/40 text-xs font-mono tracking-widest text-[#F5F5FA] uppercase shadow-[0_0_20px_rgba(255,46,99,0.3)] backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF2E63] shadow-[0_0_8px_#FF2E63] animate-pulse" />
          <span>CYBERZONE GAMING CAFE</span>
          <span className="text-[#8B8B9A]">•</span>
          <span className="text-[#00E5FF] font-semibold">GAME BEYOND REALITY</span>
        </motion.div>
      </div>

      {/* 
        MAIN HERO VIEWPORT CONTAINER
        Layer 1: Background Title "METAVERSE" (Positioned Upward)
        Layer 2: Centered Overlapping Cyber Character PNG
      */}
      <div className="relative w-full flex-1 flex flex-col justify-center items-center my-auto min-h-[700px] sm:min-h-[780px]">
        
        {/* LAYER 1: Massive Background Text "METAVERSE" */}
        <div className="absolute inset-0 flex items-start justify-center pt-8 sm:pt-10 lg:pt-12 pointer-events-none select-none z-0 overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-black tracking-tighter text-[#F5F5FA]/90 leading-none uppercase text-center text-stroke-cyber text-glow-pink whitespace-nowrap glitch-hover cursor-default select-none"
            style={{
              fontSize: "clamp(3.5rem, 14vw, 11.5rem)",
            }}
          >
            METAVERSE
          </motion.h1>
        </div>

        {/* LAYER 2: Centered Overlapping Cyber Character Image */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10 overflow-visible">
          <motion.div
            style={{
              x: parallax.x * 1.8,
              y: parallax.y * 1.8,
            }}
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
            className="relative w-full max-w-[950px] lg:max-w-[1150px] xl:max-w-[1250px] h-[92%] lg:h-[100%] flex items-end justify-center bottom-0"
          >
            {/* Ambient Neon Pink Backdrop Glow */}
            <div className="absolute top-1/4 w-[85%] h-[75%] rounded-full bg-[#FF2E63]/35 blur-[140px] -z-10" />

            {/* Transparent Cyberpunk Character PNG */}
            <img
              src="/character.png"
              alt="Cyberpunk Agent Character"
              className="w-full h-full object-contain object-bottom filter drop-shadow-[0_25px_60px_rgba(10,10,15,0.95)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
