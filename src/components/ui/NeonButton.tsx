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
  const baseClasses = "inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full font-subheading font-bold text-xs tracking-wider uppercase transition-all duration-300 select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FF2E63]/50";

  let variantClasses = "";

  if (variant === 'primary') {
    variantClasses = "bg-gradient-to-r from-[#FF2E63] to-[#FF3D7F] text-white shadow-[0_0_20px_rgba(255,46,99,0.55)] hover:shadow-[0_0_35px_rgba(255,46,99,0.85)] border border-[#FF2E63]/60";
  } else if (variant === 'outline') {
    variantClasses = "bg-[#121218]/80 text-[#F5F5FA] border border-[#FF2E63]/40 hover:border-[#FF2E63] hover:text-white shadow-[0_0_15px_rgba(255,46,99,0.2)] hover:shadow-[0_0_25px_rgba(255,46,99,0.5)] backdrop-blur-md";
  } else {
    variantClasses = "bg-transparent text-[#8B8B9A] hover:text-[#00E5FF] hover:bg-white/[0.04]";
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
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon}
    </motion.button>
  );
};
