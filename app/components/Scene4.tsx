"use client";
import { motion } from "framer-motion";

export default function Scene4() {
  return (
    <section className="section fog" style={{ background: "linear-gradient(180deg, var(--pastel-pink), white)" }}>
      <div className="absolute inset-0 grain-overlay" />

      {/* Bokeh overlay */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-16 w-16 rounded-full bg-white/40 blur-2xl"
            initial={{ opacity: 0.1, y: 20 }}
            animate={{ opacity: [0.1, 0.35, 0.1], y: [0, -30, 0] }}
            transition={{ duration: 8 + (i % 5), repeat: Infinity, delay: i * 0.2 }}
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 29) % 100}%` }}
          />
        ))}
      </div>

      {/* Rising small blossoms */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: -120, opacity: [0, 1, 0] }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 8 + i * 0.2, delay: i * 0.3 }}
            style={{ left: `${(i * 11) % 100}%`, bottom: `${(i * 7) % 30}%` }}
            aria-hidden
          >
            ✿
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="font-body text-xl md:text-2xl text-stone-700">
          Aku nggak tahu sejak kapan, tapi aku mulai menunggu pesannya setiap hari.
        </p>
      </motion.div>
    </section>
  );
}
