"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const messages = [
  "Hai, udah makan?",
  "Belum sih, kamu?",
  "Hehe, sama. Tapi lucu ya, kok bisa nyambung gini?",
];

function playClick(ctx: AudioContext) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "square";
  o.frequency.value = 600;
  g.gain.value = 0.02;
  o.connect(g);
  g.connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.04);
}

export default function Scene3() {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState<string[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          // Sequentially reveal messages with typing
          let i = 0;
          const timer = setInterval(() => {
            setIdx((prev) => prev + 1);
            i++;
            if (!audioCtxRef.current) {
              const w = window as unknown as { webkitAudioContext?: typeof AudioContext };
              const Ctor = window.AudioContext || w.webkitAudioContext;
              if (Ctor) audioCtxRef.current = new Ctor();
            }
            if (audioCtxRef.current) playClick(audioCtxRef.current);
            if (i >= messages.length) clearInterval(timer);
          }, 1800);
        }
      },
      { threshold: 0.4 }
    );
    const el = document.getElementById("scene3");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setRevealed(messages.slice(0, idx));
  }, [idx]);

  return (
    <section
      id="scene3"
      className="section"
      style={{ background: "linear-gradient(180deg, #f8e9e2, #f4d9c7)" }}
    >
      <div className="absolute inset-0 grain-overlay" />

      <div className="relative mx-auto max-w-2xl px-6 w-full">
        <div className="mx-auto w-full max-w-md space-y-4">
          {revealed.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`max-w-[80%] ${i % 2 === 0 ? "ml-0" : "ml-auto"}`}
            >
              <div
                className={`rounded-2xl px-4 py-2 shadow-sm backdrop-blur text-stone-700 ${
                  i % 2 === 0 ? "bg-white/80" : "bg-rose-50/80"
                }`}
              >
                {i === revealed.length - 1 && idx < messages.length ? (
                  <Typewriter words={[m]} typeSpeed={56} deleteSpeed={0} cursor={false} loop={1} />
                ) : (
                  m
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
