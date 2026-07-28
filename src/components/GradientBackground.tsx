import React from "react";
import { motion } from "framer-motion";

export const GradientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0A0A0F]">
      {/* Primary Hero Ambient Radial Gradients */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 60% 40%, rgba(157,78,221,0.25), transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(255,46,99,0.20), transparent 55%)`,
        }}
      />

      {/* Moving Cyber Grid Lines Texture Overlay */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 animate-grid-move" />

      {/* Character Ambient Backglow (Neon Pink & Purple) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/4 right-[-5%] w-[700px] h-[700px] rounded-full blur-[140px] opacity-60"
        style={{
          background: "radial-gradient(circle, rgba(255,46,99,0.35) 0%, rgba(157,78,221,0.25) 50%, transparent 80%)",
        }}
      />

      {/* Secondary Left Ambient Light */}
      <div 
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-40"
        style={{
          background: "radial-gradient(circle, rgba(157,78,221,0.35) 0%, rgba(10,10,15,0) 70%)",
        }}
      />

      {/* Vertical Futuristic Light Beams */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute left-[15%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#FF2E63] to-transparent" />
        <div className="absolute left-[45%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#9D4EDD] to-transparent" />
        <div className="absolute right-[20%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent" />
      </div>

      {/* Subtle Noise Texture Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* Bottom Gradient Fog */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/80 to-transparent pointer-events-none" />
    </div>
  );
};
