import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  pulseSpeed: number;
  pulseAngle: number;
  baseOpacity: number;
  opacity: number;
  color: string;
  glow: number;
  sineOffset: number;
}

export const FloatingParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = -1000;
    let mouseY = -1000;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    const colors = ["#FF2E63", "#9D4EDD", "#00E5FF", "#FF6B9D", "#F5F5FA"];
    const particleCount = Math.min(Math.floor(width / 12), 110);

    const particles: Particle[] = Array.from({ length: particleCount }, () => {
      const baseOpacity = Math.random() * 0.65 + 0.25;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.8 + 0.8,
        speedY: -(Math.random() * 0.6 + 0.25),
        speedX: (Math.random() - 0.5) * 0.35,
        pulseSpeed: Math.random() * 0.04 + 0.015,
        pulseAngle: Math.random() * Math.PI * 2,
        baseOpacity,
        opacity: baseOpacity,
        color: colors[Math.floor(Math.random() * colors.length)],
        glow: Math.random() * 15 + 8,
        sineOffset: Math.random() * Math.PI * 2,
      };
    });

    let scanlineY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Subtle Animated Scanning HUD Line
      scanlineY += 1.2;
      if (scanlineY > height) scanlineY = 0;
      
      const scanGradient = ctx.createLinearGradient(0, scanlineY - 20, 0, scanlineY + 20);
      scanGradient.addColorStop(0, "rgba(0, 229, 255, 0)");
      scanGradient.addColorStop(0.5, "rgba(0, 229, 255, 0.06)");
      scanGradient.addColorStop(1, "rgba(0, 229, 255, 0)");
      ctx.fillStyle = scanGradient;
      ctx.fillRect(0, scanlineY - 20, width, 40);

      // 2. Draw & Update Floating Particles
      particles.forEach((p, idx) => {
        p.y += p.speedY;
        p.sineOffset += 0.02;
        p.x += Math.sin(p.sineOffset) * 0.35 + p.speedX;
        p.pulseAngle += p.pulseSpeed;

        // Twinkle / Pulse Opacity
        p.opacity = p.baseOpacity + Math.sin(p.pulseAngle) * 0.25;
        p.opacity = Math.max(0.1, Math.min(0.9, p.opacity));

        // Respawn when off screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        // Mouse Proximity Attraction Effect
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let renderSize = p.size;
        let renderGlow = p.glow;

        if (dist < 120) {
          const force = (120 - dist) / 120;
          renderSize += force * 2;
          renderGlow += force * 15;
          p.opacity = Math.min(1, p.opacity + force * 0.4);
        }

        // Render Glowing Particle Circle
        ctx.beginPath();
        ctx.arc(p.x, p.y, renderSize, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.shadowBlur = renderGlow;
        ctx.shadowColor = p.color;
        ctx.fill();

        // Constellation Lines Between Close Particles
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const pdx = p.x - p2.x;
          const pdy = p.y - p2.y;
          const pDist = Math.sqrt(pdx * pdx + pdy * pdy);

          if (pDist < 85) {
            const lineAlpha = (1 - pDist / 85) * 0.18 * p.opacity;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = lineAlpha;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
};
