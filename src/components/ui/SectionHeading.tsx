import React from 'react';
import { motion } from 'framer-motion';

export interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  glowColor?: 'pink' | 'purple' | 'cyan'; // kept for API compat
  align?: 'left' | 'center' | 'right';
  className?: string;
  accentWord?: boolean; // if true, last word of title gets accent color
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'center',
  className = '',
  accentWord = true,
}) => {
  const alignClass =
    align === 'center'
      ? 'text-center items-center'
      : align === 'right'
      ? 'text-right items-end'
      : 'text-left items-start';

  const words = title.split(' ');
  const lastWord = words[words.length - 1];
  const leadWords = words.slice(0, -1).join(' ');

  return (
    <div className={`flex flex-col mb-12 sm:mb-16 ${alignClass} ${className}`}>
      {/* Kicker — clean rose-pink pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3D6E]/10 border border-[#FF3D6E]/30 text-[11px] font-small-label font-bold text-[#FF3D6E] uppercase tracking-[0.18em] mb-4"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF3D6E]" />
        {kicker}
      </motion.div>

      {/* Heading — Gaming Font (Balanced Sweet Spot) */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.08 }}
        className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F5] leading-[0.98] tracking-[0.02em]"
      >
        {accentWord && words.length > 1 ? (
          <>
            {leadWords}{' '}
            <span className="text-[#FF3D6E]">{lastWord}</span>
          </>
        ) : (
          title
        )}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="mt-4 text-base text-[#737373] max-w-xl font-sans leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
