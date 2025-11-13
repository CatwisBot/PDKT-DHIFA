"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Scene2() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yBg1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const yBg2 = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const prng = (i: number) => {
    // deterministic 0..1 pseudo-random from index
    const x = Math.sin(i * 127.1 + 0.123) * 43758.5453;
    return x - Math.floor(x);
  };

  return (
    <section ref={ref} className="section">
      {/* Background layers simulating parallax garden/cafe ambience */}
      <motion.div
        style={{ y: yBg1 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(255, 236, 235, 0.8), transparent 40%)," +
              "linear-gradient(180deg, #ffe4e6, #ffd7c2)",
          }}
        />
      </motion.div>
      <motion.div style={{ y: yBg2 }} className="absolute inset-0 opacity-70">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Soft bokeh dots (deterministic positions) */}
          {Array.from({ length: 20 }).map((_, i) => {
            const cx = (prng(i) * 120).toFixed(2) + "%";
            const cy = (prng(i + 10) * 120).toFixed(2) + "%";
            const r = 10 + prng(i + 20) * 20;
            return <circle key={i} cx={cx} cy={cy} r={r} fill="white" opacity="0.12" />;
          })}
        </svg>
      </motion.div>
      <div className="absolute inset-0 grain-overlay" />

      {/* Floating particles (soft lights) */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute block h-1.5 w-1.5 rounded-full bg-white/70 backdrop-blur"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0.1, 0.6, 0.1], y: [0, -20, 0] }}
            transition={{ duration: 6 + i * 0.2, repeat: Infinity, delay: i * 0.12 }}
            style={{ left: `${(i * 63) % 100}%`, top: `${(i * 41) % 100}%` }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="font-body text-xl md:text-2xl text-stone-700">
          Aku ingat hari itu. Biasa saja, tapi entah kenapa jadi berkesan.
        </p>
      </motion.div>
    </section>
  );
}
