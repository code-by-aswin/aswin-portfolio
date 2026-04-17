"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Send, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  // 🔥 MAILTO HANDLER
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;

    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;

    window.location.href = `mailto:aswinashok2k20@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${body}`;
  };

  return (
    <section className="pt-32 pb-10 relative bg-background z-10 scroll-mt-24" id="contact">
      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-5xl md:text-7xl font-black mb-6">
              Let&apos;s Build<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Something.
              </span>
            </h2>

            <p className="text-xl text-gray-400 max-w-md font-light">
              Looking for a MERN stack developer? Let&apos;s build something impactful together.
            </p>

            <div className="space-y-6 pt-8">

              <a href="mailto:aswinashok2k20@gmail.com" className="flex items-center space-x-4 text-gray-300 hover:text-white transition">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg">aswinashok2k20@gmail.com</span>
              </a>

              <a href="tel:+918281326924" className="flex items-center space-x-4 text-gray-300 hover:text-white transition">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg">+91 8281326924</span>
              </a>

              <a href="https://github.com/code-by-aswin" target="_blank" className="flex items-center space-x-4 text-gray-300 hover:text-white transition">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C5.37 0 0 5.37 0 12a12 12 0 008.2 11.4c.6.1.8-.26.8-.58v-2.02c-3.34.73-4.04-1.6-4.04-1.6-.55-1.38-1.34-1.74-1.34-1.74-1.1-.76.08-.75.08-.75 1.22.08 1.86 1.25 1.86 1.25 1.08 1.85 2.84 1.32 3.54 1 .1-.78.42-1.32.76-1.62-2.66-.3-5.47-1.33-5.47-5.93 0-1.3.46-2.36 1.23-3.2-.12-.3-.53-1.5.12-3.13 0 0 1-.32 3.3 1.23a11.4 11.4 0 016 0C17 5.8 18 6.12 18 6.12c.65 1.63.24 2.83.12 3.13.77.84 1.23 1.9 1.23 3.2 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.2.69.81.57A12 12 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </div>
                <span className="text-lg">code-by-aswin</span>
              </a>

            </div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="p-8 md:p-12 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* NAME */}
              <div>
                <label className="text-sm text-gray-400">Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  onFocus={() => setFocusedInput("name")}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  placeholder="Your name"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="text-sm text-gray-400">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  onFocus={() => setFocusedInput("email")}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  placeholder="you@email.com"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="text-sm text-gray-400">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  onFocus={() => setFocusedInput("message")}
                  onBlur={() => setFocusedInput(null)}
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white focus:outline-none focus:border-purple-500 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition"
              >
                Send Message
                <Send size={16} />
              </button>

            </form>
          </motion.div>
        </div>

        {/* FOOTER */}
        <div className="pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Aswin Ashok. All rights reserved.
        </div>

      </div>
    </section>
  );
}