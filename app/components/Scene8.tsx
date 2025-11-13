"use client";
import { motion } from "framer-motion";

type Props = {
  whatsappLink?: string; // e.g., https://wa.me/62xxxxxxxxxx?text=...
};

export default function Scene8({ whatsappLink }: Props) {
  const restart = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section id="scene8" className="section" style={{ background: "linear-gradient(180deg, #fff, #ffe4e6)" }}>
      <div className="absolute inset-0 grain-overlay" />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 1 }}
        className="relative mx-auto max-w-3xl px-6 text-center"
      >
        <p className="font-body text-xl md:text-2xl text-stone-700">
          Terima kasih sudah membaca ceritaku. Mungkin ini bukan akhir — tapi awal yang baru.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappLink || "#"}
            target={whatsappLink ? "_blank" : undefined}
            rel={whatsappLink ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full bg-green-500 px-5 py-2.5 text-white shadow hover:bg-green-600 transition"
          >
            Balas pesanku ❤️
          </a>
          <button onClick={restart} className="inline-flex items-center gap-2 rounded-full bg-stone-800 px-5 py-2.5 text-white shadow hover:bg-stone-900 transition">
            Ulangi dari awal 🔁
          </button>
        </div>
      </motion.div>
    </section>
  );
}
