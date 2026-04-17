"use client";

import { motion } from "framer-motion";
import { Server, Layout, Database, Wrench } from "lucide-react";

const skillsData = [
  {
    category: "Frontend",
    icon: <Layout className="w-8 h-8 mb-4 text-pink-400" />,
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript (ES6+)"],
    color: "from-pink-500/20 to-purple-500/20",
    border: "group-hover:border-pink-500/50",
  },
  {
    category: "Backend",
    icon: <Server className="w-8 h-8 mb-4 text-blue-400" />,
    skills: ["Node.js", "Express", "REST APIs", "JWT Auth"],
    color: "from-blue-500/20 to-cyan-500/20",
    border: "group-hover:border-blue-500/50",
  },
  {
    category: "Database",
    icon: <Database className="w-8 h-8 mb-4 text-green-400" />,
    skills: ["MongoDB", "Mongoose", "Aggregation Pipeline", "NoSQL"],
    color: "from-green-500/20 to-emerald-500/20",
    border: "group-hover:border-green-500/50",
  },
  {
    category: "Tools",
    icon: <Wrench className="w-8 h-8 mb-4 text-orange-400" />,
    skills: ["Git & GitHub", "Vercel", "Postman", "Figma"],
    color: "from-orange-500/20 to-red-500/20",
    border: "group-hover:border-orange-500/50",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 12 },
  },
} as const;

export default function Skills() {
  return (
    <section className="py-32 relative bg-background z-10 scroll-mt-24" id="skills">
      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical Arsenal</h2>
          <div className="w-24 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {skillsData.map((skillbox, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`group relative p-8 rounded-3xl glass border border-white/5 transition-all duration-500 overflow-hidden ${skillbox.border}`}
            >
              {/* Background gradient blob that expands on hover */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${skillbox.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10`}
              ></div>

              <div className="relative z-10">
                {skillbox.icon}
                <h3 className="text-2xl font-bold mb-6 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-white group-hover:to-gray-500 transition-all">
                  {skillbox.category}
                </h3>
                <ul className="space-y-3">
                  {skillbox.skills.map((skill, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0.8, x: 0 }}
                      className="text-gray-400 group-hover:text-gray-200 transition-colors flex items-center"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">{skill}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
