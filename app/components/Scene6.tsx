"use client";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Scene6() {
  return (
    <section className="section" style={{ background: "linear-gradient(180deg, white, #ffd7c2)" }}>
      <div className="absolute inset-0 grain-overlay" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.9 }}
          className="font-body text-xl md:text-2xl text-stone-700"
        >
          <Typewriter words={["Tapi akhirnya aku sadar...", "Rasa ini terlalu indah untuk terus disembunyikan."]} cursor cursorStyle="|" typeSpeed={65} deleteSpeed={0} delaySpeed={1200} />
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, delay: 1.4 }}
          className="mt-10 font-display text-4xl md:text-6xl text-rose-500 bloom"
        >
          <span role="img" aria-label="love letter">💌</span> Aku suka kamu.
        </motion.h2>
      </div>
    </section>
  );
}
