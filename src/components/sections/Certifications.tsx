"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const certs = [
  {
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    date: "2024",
    link: "#",
    color: "from-[#FF9900]/20 to-[#FF9900]/5",
    borderGlow: "group-hover:border-[#FF9900]/50",
    badgeColor: "text-[#FF9900]",
  },
  {
    title: "IBM Full Stack Software Developer",
    issuer: "IBM",
    date: "2023",
    link: "#",
    color: "from-[#0530AD]/30 to-[#0530AD]/5",
    borderGlow: "group-hover:border-[#0530AD]/50",
    badgeColor: "text-[#0530AD]",
  },
];

export default function Certifications() {
  return (
    <section className="py-24 relative bg-background z-10 scroll-mt-24" id="certifications">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Certifications</h2>
          <div className="w-16 h-1 bg-linear-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certs.map((cert, i) => (
            <motion.a
              href={cert.link}
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              className={`interactive group relative block p-8 rounded-3xl glass border border-white/5 transition-all duration-500 overflow-hidden ${cert.borderGlow}`}
            >
              <div className={`absolute inset-0 bg-linear-to-br ${cert.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10`} />
              
              <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center ${cert.badgeColor}`}>
                  <Award className="w-6 h-6" />
                </div>
                {/* <ExternalLink className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" /> */}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">{cert.title}</h3>
              <p className="text-gray-400">{cert.issuer}</p>
              <p className="text-sm text-gray-500 mt-4 font-mono">{cert.date}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
