"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Zap, Target } from "lucide-react";

const strengths = [
  {
    title: "Problem Solving",
    percentage: 95,
    icon: <BrainCircuit className="w-6 h-6 text-purple-400" />,
    color: "bg-purple-500",
    shadow: "shadow-[0_0_15px_rgba(168,85,247,0.5)]",
  },
  {
    title: "Adaptability",
    percentage: 90,
    icon: <Zap className="w-6 h-6 text-pink-400" />,
    color: "bg-pink-500",
    shadow: "shadow-[0_0_15px_rgba(236,72,153,0.5)]",
  },
  {
    title: "Analytical Thinking",
    percentage: 85,
    icon: <Target className="w-6 h-6 text-blue-400" />,
    color: "bg-blue-500",
    shadow: "shadow-[0_0_15px_rgba(59,130,246,0.5)]",
  },
];

export default function Strengths() {
  return (
    <section className="py-24 relative bg-background z-10 scroll-mt-24" id="strengths">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Core Strengths</h2>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8">
          {strengths.map((item, index) => (
            <div key={index} className="relative">
              <div className="flex items-center space-x-4 mb-3">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center border border-white/10">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xl font-bold text-gray-200">{item.title}</span>
                    <span className="text-gray-400 font-mono">{item.percentage}%</span>
                  </div>
                  {/* Progress Bar Background */}
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    {/* Animated Progress Fill */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: index * 0.2 }}
                      className={`h-full ${item.color} ${item.shadow} rounded-full`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
