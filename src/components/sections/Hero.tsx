"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Hi, I am Aswin";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      setTypedText(fullText.substring(0, i + 1));
      i++;
      if (i >= fullText.length) {
        clearInterval(typingInterval);
      }
    }, 60); // 🔥 faster typing

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen scroll-mt-24 flex flex-col items-center justify-center overflow-hidden w-full"
    >
      {/* Background Animated Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-purple-600/20 blur-[100px]"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-[20%] right-[20%] w-[35vw] h-[35vw] rounded-full bg-pink-600/20 blur-[120px]"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </div>

      {/* CONTENT */}
      <div className="z-10 flex flex-col items-center justify-center text-center px-4 w-full mix-blend-plus-lighter relative">

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 font-mono text-sm md:text-base text-purple-400 tracking-wider uppercase"
        >
          Welcome
        </motion.div>

        {/* HERO TEXT */}
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-extrabold tracking-tight mb-6">

          {/* Typed text */}
          <span className="block min-h-[1.2em]">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>

          {/* Static role */}
          <span className="block bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            MERN Stack Developer
          </span>

        </h1>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-lg md:text-2xl text-gray-400 max-w-2xl mb-12"
        >
          Building elite web experiences with performance, precision, and modern aesthetics.
        </motion.p>

        {/* CTA BUTTON */}
        <motion.a
          href="#projects"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5, type: "spring" }}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white border border-purple-500/50 rounded-full hover:bg-purple-900/20 hover:border-purple-400 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition"
        >
          <span>Explore My Work</span>
        </motion.a>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="absolute bottom-10 z-10 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs text-gray-500 tracking-widest uppercase mb-2">
          Scroll
        </span>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}