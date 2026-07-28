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
      <span className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#F5F5FA] tracking-tight text-glow-pink">
        {prefix}{count}{suffix}
      </span>
      <span className="mt-1 text-xs font-mono text-[#8B8B9A] uppercase tracking-wider text-center">
        {label}
      </span>
    </div>
  );
};
