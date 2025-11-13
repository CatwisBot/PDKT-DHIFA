"use client";
import { useEffect, useRef } from "react";

type FloatingPetalsProps = {
  count?: number;
  speed?: number; // base speed multiplier
  zIndex?: number;
  direction?: "down" | "up"; // default down (falling)
  className?: string;
};

type Petal = {
  x: number;
  y: number;
  r: number; // size
  sway: number;
  swaySpeed: number;
  fall: number;
  rot: number;
  rotSpeed: number;
  hue: number;
};

export default function FloatingPetals({ count = 24, speed = 1, zIndex = 10, direction = "down", className = "" }: FloatingPetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d");
    if (!ctx) return;

  c.width = window.innerWidth * devicePixelRatio;
  c.height = window.innerHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);

    const petals: Petal[] = Array.from({ length: count }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 8 + Math.random() * 10,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.005 + Math.random() * 0.01,
      fall: (0.2 + Math.random() * 0.6) * speed,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      hue: 340 + Math.random() * 20, // pinkish
    }));

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      const grd = ctx.createRadialGradient(0, 0, p.r * 0.1, 0, 0, p.r);
      grd.addColorStop(0, `hsla(${p.hue}, 80%, 95%, 0.95)`);
      grd.addColorStop(1, `hsla(${p.hue}, 70%, 75%, 0.35)`);
      ctx.fillStyle = grd;
      // Petal shape: a teardrop/ellipse
      ctx.beginPath();
      const w = p.r * 0.9;
      const h = p.r * 1.4;
      ctx.moveTo(0, -h / 2);
      ctx.bezierCurveTo(w, -h / 2, w, h / 2, 0, h / 2);
      ctx.bezierCurveTo(-w, h / 2, -w, -h / 2, 0, -h / 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of petals) {
        p.sway += p.swaySpeed;
        const swayX = Math.sin(p.sway) * 0.6;
        p.x += swayX;
        p.rot += p.rotSpeed;
        p.y += (direction === "down" ? 1 : -1) * p.fall;
        if (direction === "down") {
          if (p.y - p.r > window.innerHeight + 10) {
            p.y = -20;
            p.x = Math.random() * window.innerWidth;
          }
        } else {
          if (p.y + p.r < -10) {
            p.y = window.innerHeight + 20;
            p.x = Math.random() * window.innerWidth;
          }
        }
        drawPetal(p);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onResize = () => {
      c.width = window.innerWidth * devicePixelRatio;
      c.height = window.innerHeight * devicePixelRatio;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };

    window.addEventListener("resize", onResize);
    tick();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, [count, speed, direction]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 ${className}`}
      style={{ zIndex }}
      aria-hidden
    />
  );
}
