import React from 'react';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared container component providing identical max-width (1280px),
 * side padding (px-6 sm:px-8), and centered horizontal margin (mx-auto)
 * across the Games listing page and Game Details page.
 */
export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`max-w-7xl mx-auto px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
};
