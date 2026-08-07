import React, { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

export interface StatCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

export const StatCounter: React.FC<StatCounterProps> = ({
  value,
  suffix = '',
  prefix = '',
  label,
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const steps = 60;
    const increment = value / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4">
      <span className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#FF3D6E] tracking-[-0.01em]">
        {prefix}{count}{suffix}
      </span>
      <span className="mt-2 text-[11px] font-small-label text-[#9D4EDD] uppercase tracking-[0.18em] text-center">
        {label}
      </span>
    </div>
  );
};
