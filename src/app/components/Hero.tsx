"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const floatingBadges = [
  {
    label: "AI & ML",
    delay: 0,
    color: "from-blue-500/20 to-blue-900/10",
    border: "border-blue-500/30",
    text: "text-blue-300",
  },
  {
    label: "3D Web",
    delay: 1.5,
    color: "from-purple-500/20 to-purple-900/10",
    border: "border-purple-500/30",
    text: "text-purple-300",
  },
  {
    label: "Cloud",
    delay: 3,
    color: "from-cyan-500/20 to-cyan-900/10",
    border: "border-cyan-500/30",
    text: "text-cyan-300",
  },
  {
    label: "Security",
    delay: 4.5,
    color: "from-emerald-500/20 to-emerald-900/10",
    border: "border-emerald-500/30",
    text: "text-emerald-300",
  },
];

const stats = [
  { value: "50+", label: "Projects Built" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "5+", label: "Years of Experience" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen w-full flex flex-col justify-center px-[10%] pt-24 relative overflow-hidden"
    >
      <div className="pointer-events-auto max-w-3xl">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-blue-500/30 text-blue-400 text-sm font-medium mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Welcome to the Future of Digital
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black leading-[1.02] tracking-[-0.04em] mb-6"
        >
          We Build
          <br />
          <span className="gradient-text">Digital</span>
          <br />
          <span className="gradient-text">Realities.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-gray-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
        >
          Mayx is a premier technology collective crafting AI ecosystems,
          immersive 3D web experiences, and enterprise-grade digital
          infrastructure.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <a
            href="#work"
            id="hero-view-work"
            className="flex items-center gap-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-full font-semibold text-sm transition-all duration-300 group"
          >
            View Our Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#services"
            id="hero-explore-services"
            className="flex items-center gap-2 px-7 py-3.5 glass glass-hover rounded-full font-semibold text-sm text-gray-300 hover:text-white transition-all duration-300"
          >
            Our Services
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap gap-10 border-t border-white/5 pt-8"
        >
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-3xl font-black text-white tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs text-gray-500 font-medium tracking-widest uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Floating tech badges — visible on large screens */}
      <div className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 pointer-events-none">
        {floatingBadges.map((badge, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.7 + i * 0.1 }}
            className={`animate-float-y bg-gradient-to-r ${badge.color} ${badge.border} border px-5 py-2.5 rounded-full text-sm font-semibold ${badge.text} glass`}
            style={{ animationDelay: `${badge.delay}s` }}
          >
            {badge.label}
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-12 left-[10%] flex flex-col items-center gap-3 pointer-events-none"
      >
        <div className="w-px h-14 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <span className="text-gray-600 text-xs font-semibold tracking-[0.25em] uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
