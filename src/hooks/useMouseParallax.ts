import { useEffect, useState } from "react";

interface ParallaxOffset {
  x: number;
  y: number;
}

/**
 * Custom hook tracking smoothed cursor coordinates relative to screen center
 * for fluid 60fps parallax interactions.
 */
export function useMouseParallax(intensity = 0.03): ParallaxOffset {
  const [position, setPosition] = useState<ParallaxOffset>({ x: 0, y: 0 });

  useEffect(() => {
    let animationFrameId: number;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      targetX = (e.clientX - centerX) * intensity;
      targetY = (e.clientY - centerY) * intensity;
    };

    const updatePosition = () => {
      // Lerp for butter-smooth movement
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      setPosition({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener("mousemove", handleMouseMove);
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return position;
}
