import React from 'react';
import { motion } from 'framer-motion';

export interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  glowColor?: 'pink' | 'purple' | 'cyan';
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  glowColor = 'pink',
  align = 'center',
  className = '',
}) => {
  const alignClass = align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';
  const glowTextClass = glowColor === 'purple' ? 'text-glow-purple text-[#9D4EDD]' : glowColor === 'cyan' ? 'text-[#00E5FF]' : 'text-glow-pink text-[#FF2E63]';

  return (
    <div className={`flex flex-col mb-12 sm:mb-16 ${alignClass} ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121218] border border-[#FF2E63]/30 text-[11px] font-tech text-[#FF2E63] uppercase tracking-widest mb-3 shadow-[0_0_12px_rgba(255,46,99,0.2)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E63] animate-pulse" />
        {kicker}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[#F5F5FA]"
      >
        {title.split(' ').map((word, idx) => (
          <React.Fragment key={idx}>
            {idx === title.split(' ').length - 1 ? (
              <span className={glowTextClass}>{word}</span>
            ) : (
              word + ' '
            )}
          </React.Fragment>
        ))}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 text-sm sm:text-base text-[#8B8B9A] max-w-2xl font-sans leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
