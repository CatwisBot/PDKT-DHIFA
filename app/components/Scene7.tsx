"use client";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function Scene7() {
  useEffect(() => {
    const t = setTimeout(() => {
      window.dispatchEvent(new CustomEvent("music:fadeout", { detail: { duration: 4000 } }));
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  const goToLast = () => {
    const el = document.getElementById("scene8");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      className="section"
      style={{ background: "linear-gradient(180deg, #ffd7c2, #fff7ed)" }}
    >
      <div className="absolute inset-0 grain-overlay" />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="font-body text-xl md:text-2xl text-stone-700">Apapun jawabannya nanti...</p>
        <p className="mt-4 font-body text-xl md:text-2xl text-stone-700">Aku tetap bersyukur pernah mengenalmu.</p>

        <button
          onClick={goToLast}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-rose-400/90 px-5 py-2.5 text-white shadow hover:bg-rose-500 transition"
        >
          Buka Pesan Terakhir 💌
        </button>
      </motion.div>
    </section>
  );
}
