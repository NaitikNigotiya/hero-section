import React from "react";
import { motion } from "framer-motion";

export const GradientBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#0A0A0F] gpu-layer">
      {/* Primary Hero Ambient Radial Gradients */}
      <div 
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 35%, rgba(255,46,99,0.22), transparent 65%), radial-gradient(ellipse at 80% 75%, rgba(157,78,221,0.20), transparent 60%), radial-gradient(ellipse at 15% 70%, rgba(0,229,255,0.12), transparent 55%)`,
        }}
      />

      {/* Grid Lines Texture Overlay */}
      <div className="absolute inset-0 bg-cyber-grid opacity-25" />

      {/* Pulsing Floating Ambient Neon Pink Glow Orb */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.45, 0.65, 0.45],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[750px] rounded-full blur-[140px] gpu-layer"
        style={{
          background: "radial-gradient(circle, rgba(255,46,99,0.4) 0%, rgba(157,78,221,0.25) 50%, transparent 80%)",
          willChange: "transform, opacity",
          transform: "translate3d(0,0,0)",
        }}
      />

      {/* Pulsing Left Accent Cyan Orb */}
      <motion.div
        animate={{
          y: [-15, 15, -15],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[-10%] left-[-5%] w-[650px] h-[650px] rounded-full blur-[150px] gpu-layer"
        style={{
          background: "radial-gradient(circle, rgba(0,229,255,0.3) 0%, transparent 70%)",
          willChange: "transform, opacity",
          transform: "translate3d(0,0,0)",
        }}
      />

      {/* Pulsing Right Purple Glow */}
      <motion.div
        animate={{
          x: [15, -15, 15],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] rounded-full blur-[150px] gpu-layer"
        style={{
          background: "radial-gradient(circle, rgba(157,78,221,0.35) 0%, transparent 75%)",
          willChange: "transform, opacity",
          transform: "translate3d(0,0,0)",
        }}
      />

      {/* Vertical Futuristic Light Beams */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute left-[15%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#FF2E63] to-transparent shadow-[0_0_10px_#FF2E63]" />
        <div className="absolute left-[50%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#9D4EDD] to-transparent shadow-[0_0_10px_#9D4EDD]" />
        <div className="absolute right-[18%] top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent shadow-[0_0_10px_#00E5FF]" />
      </div>

      {/* Subtle Noise Texture Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay pointer-events-none">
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
