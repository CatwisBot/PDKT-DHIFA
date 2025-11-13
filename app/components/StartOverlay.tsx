"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function StartOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // If user already interacted (e.g., scrolled) the overlay can auto-hide
    const hide = () => setVisible(false);
    window.addEventListener("music:play", hide);
    return () => window.removeEventListener("music:play", hide);
  }, []);

  useEffect(() => {
    // Mark document so we can hide scroll hint via CSS
    const root = document.documentElement;
    if (visible) {
      root.setAttribute("data-overlay", "1");
    } else {
      root.removeAttribute("data-overlay");
    }
    return () => root.removeAttribute("data-overlay");
  }, [visible]);

  const begin = () => {
    try {
      if (navigator.vibrate) navigator.vibrate(10);
    } catch {}
    // Fire both safeguards to ensure playback starts
    window.dispatchEvent(new Event("music:calm"));
    window.dispatchEvent(new Event("music:play"));
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="start"
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button
            onClick={begin}
            className="relative inline-flex items-center gap-3 rounded-full bg-rose-500 px-6 py-3 text-white shadow-lg focus:outline-none focus:ring-2 focus:ring-rose-300"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: [0.95, 1, 0.98, 1], opacity: 1 }}
            transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
          >
            <span className="text-lg">Untukmu</span>
            <span aria-hidden>🩷</span>
            <span className="absolute -inset-2 -z-10 rounded-full bg-rose-400/40 blur-2xl" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
