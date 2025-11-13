"use client";
import { motion } from "framer-motion";

export default function ScrollHint() {
  return (
    <div className="scroll-hint pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-50 text-stone-600">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 0.9, y: 0 }}
        transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
        className="flex items-center gap-2 rounded-full bg-white/60 px-3 py-1 shadow-sm backdrop-blur"
      >
        <span className="text-sm">Scroll untuk lanjut</span>
        <span aria-hidden>↓</span>
      </motion.div>
    </div>
  );
}
