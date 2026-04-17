"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const aboutData = [
  {
    title: "Who I Am",
    subtitle: "01",
    description:
      "I craft digital experiences that feel alive. Not just code — interactive systems that engage from the first interaction.",
  },
  {
    title: "What I Build",
    subtitle: "02",
    description:
      "Full-stack systems using MERN & Next.js — scalable, secure, and performance-driven with clean architecture.",
  },
  {
    title: "My Passion",
    subtitle: "03",
    description:
      "Blending performance with aesthetics — zero-lag animations, smooth UX, and immersive interfaces.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-black">
      {aboutData.map((item, index) => (
        <Section key={index} item={item} />
      ))}
    </section>
  );
}

function Section({ item }: any) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // fade in/out
  const opacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  // slight movement
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  // scale effect
  const scale = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0.9, 1, 0.9]);

  return (
    <section
      ref={ref}
      className="h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-20"
    >
      {/* BIG NUMBER */}
      <motion.div
        style={{ opacity }}
        className="absolute text-[25vw] font-bold text-white/5 pointer-events-none"
      >
        {item.subtitle}
      </motion.div>

      {/* CONTENT */}
      <motion.div
        style={{ opacity, y, scale }}
        className="max-w-4xl text-center relative z-10"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text">
          {item.title}
        </h2>

        <p className="text-lg md:text-2xl text-gray-300 leading-relaxed">
          {item.description}
        </p>
      </motion.div>
    </section>
  );
}