import React from 'react';
import { motion } from 'framer-motion';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'pink' | 'purple' | 'cyan' | 'none'; // used for accent top-border color
  hoverTilt?: boolean; // kept for API compat, disabled
  cornerBrackets?: boolean; // kept for API compat, disabled
  id?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = 'pink',
  id,
  onClick,
}) => {
  // Top accent border color — no glow, just color
  const accentLine =
    glow === 'purple'
      ? 'bg-[#9D4EDD]'
      : glow === 'cyan'
      ? 'bg-[#9D4EDD]'    // map cyan → purple in new palette
      : glow === 'none'
      ? 'bg-transparent'
      : 'bg-[#FF3D6E]';   // default pink

  return (
    <motion.div
      id={id}
      onClick={onClick}
      whileHover={{ y: -4, boxShadow: 'var(--shadow-hover)' }}
      transition={{ duration: 0.22, ease: [0.22, 0.61, 0.36, 1] }}
      className={`relative overflow-hidden bg-[#181818] border border-white/[.08] rounded-2xl p-6 transition-colors duration-220 hover:border-white/[.18] gpu-layer ${className}`}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Subtle colored accent line at top — 2px, no glow */}
      <span className={`absolute inset-x-0 top-0 h-[2px] ${accentLine} opacity-60 rounded-t-2xl`} />
      {children}
    </motion.div>
  );
};
