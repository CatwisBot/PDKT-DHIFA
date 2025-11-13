"use client";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

function RainCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const raf = useRef<number | null>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d");
    if (!ctx) return;
  c.width = window.innerWidth * devicePixelRatio;
  c.height = window.innerHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const drops = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      l: 8 + Math.random() * 14,
      s: 2 + Math.random() * 3,
      o: 0.2 + Math.random() * 0.4,
    }));
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.strokeStyle = "rgba(200,220,255,0.35)";
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (const d of drops) {
        ctx.globalAlpha = d.o;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.s * -0.6, d.y + d.l);
        ctx.stroke();
        d.y += d.l * 0.25 + d.s;
        d.x -= d.s * 0.12; // slight wind
        if (d.y > window.innerHeight + 20) {
          d.y = -10;
          d.x = Math.random() * window.innerWidth;
        }
      }
      raf.current = requestAnimationFrame(tick);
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
      if (raf.current) cancelAnimationFrame(raf.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0" aria-hidden />;
}

export default function Scene5() {
  useEffect(() => {
    window.dispatchEvent(new Event("music:emotional"));
  }, []);

  return (
    <section
      className="section vignette"
      style={{ background: "linear-gradient(180deg, #0f172a, #1e293b)" }}
    >
      <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(circle at 50% 10%, rgba(33,49,84,0.6), transparent 50%)" }} />
      <RainCanvas />
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.4 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="font-body text-xl md:text-2xl text-slate-200">
          Aku ingin bilang sesuatu, tapi takut kehilangan yang sudah ada.
        </p>
      </motion.div>
    </section>
  );
}
