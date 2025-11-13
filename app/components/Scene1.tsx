"use client";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function Scene1() {
  return (
    <section
      className="section radial-light"
      style={{
        background: "linear-gradient(180deg, var(--cream), var(--peach))",
      }}
    >
      <div className="absolute inset-0 grain-overlay" />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2 }}
          className="font-display text-3xl md:text-5xl text-stone-700"
        >
          Ada hal yang tak pernah direncanakan, tapi tiba-tiba terasa begitu berarti...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.9 }}
          transition={{ delay: 1.2, duration: 1.2 }}
          className="mt-8 font-body text-lg md:text-2xl text-stone-600"
        >
          <span className="align-middle">Dan begitulah semuanya dimulai</span>
          <span className="align-middle">&nbsp;—&nbsp;</span>
          <Typewriter words={["..."]} loop={0} cursor cursorStyle="|" typeSpeed={60} />
        </motion.p>
      </div>
    </section>
  );
}
