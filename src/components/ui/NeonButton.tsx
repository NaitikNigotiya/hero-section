import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface NeonButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'cyan' | 'purple' | 'outline' | 'ghost';
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  asAnchor?: boolean;
  href?: string;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  variant = 'primary',
  children,
  className = '',
  icon,
  asAnchor,
  href,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-button text-sm font-bold tracking-wide transition-all duration-220 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/20';

  let variantClasses = '';

  if (variant === 'primary') {
    variantClasses =
      'bg-[#FF3D6E] text-white hover:brightness-110 active:brightness-95 shadow-md border border-[#FF3D6E]/30';
  } else if (variant === 'cyan') {
    variantClasses =
      'bg-[#00F0FF] text-[#090909] font-bold hover:brightness-110 active:brightness-95 shadow-md border border-[#00F0FF]/30';
  } else if (variant === 'purple') {
    variantClasses =
      'bg-[#9D4EDD] text-white hover:brightness-110 active:brightness-95 shadow-md border border-[#9D4EDD]/30';
  } else if (variant === 'outline') {
    variantClasses =
      'bg-transparent text-[#F5F5F5] border border-white/20 hover:border-white/40 hover:bg-white/5';
  } else {
    variantClasses =
      'bg-transparent text-[#A1A1A1] hover:text-[#F5F5F5] hover:bg-white/5';
  }

  if (asAnchor && href) {
    return (
      <a href={href} className={`${baseClasses} ${variantClasses} ${className}`}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon}
    </motion.button>
  );
};
