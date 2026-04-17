"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ExternalLink, Sparkles } from "lucide-react";
import React, { useRef } from "react";

/* ---------------- TILT CARD ---------------- */
const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();

    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className="w-full relative h-auto lg:h-[550px] rounded-3xl group"
    >
      {children}
    </motion.div>
  );
};

/* ---------------- MAIN ---------------- */
export default function Projects() {
  return (
    <section className="py-24 md:py-32 bg-background" id="projects">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4">
            Projects
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto">
            Real-world builds focused on performance, scalability, and user experience.
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">

          {/* ---------------- GOATBUILDER ---------------- */}
          <div className="w-full rounded-[2rem] border border-white/10 bg-[#0A0A10] p-6 md:p-12 flex flex-col lg:flex-row gap-10">

            <div className="lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-400 text-sm border border-yellow-500/20">
                <Sparkles className="w-4 h-4" />
                Ongoing Project
              </div>

              <h3 className="text-3xl md:text-5xl font-black">
                GOATBUILDER
              </h3>

              <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                AI-powered website builder currently in development. Generates full-stack apps from prompts using OpenAI and modular architecture.
              </p>

              <div className="flex flex-wrap gap-2">
                {["OpenAI API", "Next.js", "Auth", "Modular"].map((tag) => (
                  <span key={tag} className="px-3 py-1 text-sm bg-white/5 border border-white/10 rounded">
                    {tag}
                  </span>
                ))}
              </div>

              <button className="px-5 py-2 bg-white/10 text-gray-400 rounded-full text-sm cursor-not-allowed">
                Coming Soon
              </button>
            </div>

            <div className="lg:w-1/2 h-[250px] md:h-[350px] bg-black border border-white/10 rounded-xl p-4 text-green-400 font-mono text-xs md:text-sm">
              <p>$ initializing builder...</p>
              <p>&gt; generating UI...</p>
              <p>&gt; compiling...</p>
              <p className="text-purple-400">&gt; building components...</p>
              <p className="text-white mt-3">🚀 in progress</p>
            </div>
          </div>

          {/* ---------------- ANIHUB ---------------- */}
          <TiltCard>
            <div className="w-full h-full bg-[#0A0A10] border border-white/10 rounded-3xl p-6 md:p-10 flex flex-col lg:flex-row gap-10">

              {/* LEFT */}
              <div className="flex-1 flex flex-col justify-between">

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs md:text-sm border border-blue-500/20 w-fit mb-4"
                >
                  <Sparkles size={14} />
                  Featured
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="text-3xl md:text-5xl font-black mb-3 bg-gradient-to-r from-white to-gray-400 text-transparent bg-clip-text"
                >
                  AniHub
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  className="text-gray-400 text-sm md:text-lg leading-relaxed"
                >
                  Discover trending, top-rated, and latest anime using real-time API data with smooth UI and fast performance.
                </motion.p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {["Trending", "Top Rated", "Latest", "Jikan API", "Axios"].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs md:text-sm rounded bg-white/5 border border-white/10 hover:bg-blue-500/10 hover:border-blue-500/40 transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href="https://anihub-six.vercel.app/"
                    target="_blank"
                    className="inline-flex items-center gap-2 px-5 py-2 md:px-6 md:py-3 bg-white text-black rounded-full text-sm md:text-base font-semibold hover:bg-gray-200 transition"
                  >
                    Live Site <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className="flex-1 flex items-center justify-center relative">

                <div className="absolute inset-0 bg-blue-500/10 blur-2xl opacity-30 rounded-xl"></div>

                <motion.img
                  src="/anihub.png"
                  alt="AniHub"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative z-10 w-full max-w-[400px] md:max-w-[500px] rounded-xl border border-white/10 shadow-lg object-cover"
                />
              </div>

            </div>
          </TiltCard>

        </div>
      </div>
    </section>
  );
}