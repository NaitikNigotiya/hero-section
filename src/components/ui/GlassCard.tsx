import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'pink' | 'purple' | 'cyan' | 'none';
  hoverTilt?: boolean;
  cornerBrackets?: boolean;
  id?: string;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  glow = 'pink',
  hoverTilt = true,
  cornerBrackets = true,
  id,
  onClick,
}) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hoverTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateX((-y / rect.height) * 10);
    setRotateY((x / rect.width) * 10);
  };

  const handleMouseLeave = () => {
    if (!hoverTilt) return;
    setRotateX(0);
    setRotateY(0);
  };

  let glowBorderClass = "border-white/[0.08] hover:border-[#FF2E63]/50";
  if (glow === 'pink') glowBorderClass = "border-[#FF2E63]/30 hover:border-[#FF2E63] hover:shadow-[0_0_30px_rgba(255,46,99,0.3)]";
  if (glow === 'purple') glowBorderClass = "border-[#9D4EDD]/30 hover:border-[#9D4EDD] hover:shadow-[0_0_30px_rgba(157,78,221,0.3)]";
  if (glow === 'cyan') glowBorderClass = "border-[#00E5FF]/30 hover:border-[#00E5FF] hover:shadow-[0_0_30px_rgba(0,229,255,0.3)]";

  return (
    <motion.div
      id={id}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        willChange: 'transform',
        transform: 'translate3d(0,0,0)',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`relative group bg-[#121218]/90 border rounded-2xl p-6 transition-colors duration-300 gpu-layer ${glowBorderClass} ${className}`}
    >
      {/* HUD Corner Brackets */}
      {cornerBrackets && (
        <>
          <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#FF2E63] rounded-tl-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
          <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#FF2E63] rounded-br-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
        </>
      )}

      {children}
    </motion.div>
  );
};
