import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface NeonButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'outline' | 'ghost';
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
    'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-button text-sm font-semibold tracking-wide transition-all duration-220 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/20';

  let variantClasses = '';

  if (variant === 'primary') {
    variantClasses =
      'bg-[#FF3D6E] text-white hover:brightness-110 active:brightness-95 shadow-[0_4px_20px_rgba(255,61,110,0.22)]';
  } else if (variant === 'outline') {
    variantClasses =
      'bg-transparent text-[#F5F5F5] border border-white/[.14] hover:border-white/[.28] hover:bg-white/[.04] active:bg-white/[.02]';
  } else {
    variantClasses =
      'bg-transparent text-[#A1A1A1] hover:text-[#F5F5F5] hover:bg-white/[.04]';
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
