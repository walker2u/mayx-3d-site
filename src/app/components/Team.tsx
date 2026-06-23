"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link, GitFork } from "lucide-react";

const team = [
  {
    id: "aryan-mehta",
    name: "Aryan Mehta",
    role: "CEO & Founder",
    bio: "Visionary entrepreneur with 8+ years building technology products. Previously at Google and Y Combinator.",
    gradient: "from-blue-500 to-indigo-600",
    initials: "AM",
    glowColor: "rgba(99, 102, 241, 0.4)",
  },
  {
    id: "priya-kapoor",
    name: "Priya Kapoor",
    role: "Lead AI Engineer",
    bio: "ML researcher specializing in large language models and generative AI. PhD in Computer Science, IIT Delhi.",
    gradient: "from-purple-500 to-fuchsia-600",
    initials: "PK",
    glowColor: "rgba(168, 85, 247, 0.4)",
  },
  {
    id: "dev-sharma",
    name: "Dev Sharma",
    role: "Creative Director",
    bio: "3D artist and creative technologist who crafts immersive digital experiences that blur reality.",
    gradient: "from-cyan-500 to-blue-600",
    initials: "DS",
    glowColor: "rgba(6, 182, 212, 0.4)",
  },
  {
    id: "zara-khan",
    name: "Zara Khan",
    role: "Security Architect",
    bio: "Certified ethical hacker with 10+ years in enterprise security. CISSP, OSCP certified.",
    gradient: "from-emerald-500 to-teal-600",
    initials: "ZK",
    glowColor: "rgba(16, 185, 129, 0.4)",
  },
  {
    id: "rohan-singh",
    name: "Rohan Singh",
    role: "Cloud Solutions Lead",
    bio: "AWS & GCP certified architect. Passionate about fault-tolerant distributed systems at scale.",
    gradient: "from-orange-500 to-amber-600",
    initials: "RS",
    glowColor: "rgba(245, 158, 11, 0.4)",
  },
  {
    id: "ananya-patel",
    name: "Ananya Patel",
    role: "UX/UI Designer",
    bio: "Interaction designer obsessed with crafting beautiful, intuitive experiences users love.",
    gradient: "from-rose-500 to-pink-600",
    initials: "AP",
    glowColor: "rgba(236, 72, 153, 0.4)",
  },
];

function TeamCard({
  member,
  index,
}: {
  member: (typeof team)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      id={`team-card-${member.id}`}
      className="group glass glass-hover rounded-3xl p-8 text-center transition-all duration-300 pointer-events-auto"
      whileHover={{ y: -8 }}
    >
      {/* Avatar with glow */}
      <div className="relative inline-block mb-6">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-2xl font-black text-white shadow-lg relative z-10`}
        >
          {member.initials}
        </div>
        {/* Glow ring — visible on hover */}
        <div
          className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none"
          style={{ background: member.glowColor, transform: "scale(1.3)" }}
        />
      </div>

      <h3 className="text-lg font-bold tracking-tight mb-1">{member.name}</h3>
      <p className="text-sm font-semibold text-blue-400 mb-3">{member.role}</p>
      <p className="text-gray-400 text-sm leading-relaxed mb-6">{member.bio}</p>

      <div className="flex items-center justify-center gap-2">
        <button
          aria-label={`${member.name} LinkedIn`}
          className="p-2.5 rounded-full glass hover:bg-white/10 transition-colors text-gray-500 hover:text-white"
          suppressHydrationWarning
        >
          <Link className="w-4 h-4" />
        </button>
        <button
          aria-label={`${member.name} GitHub`}
          className="p-2.5 rounded-full glass hover:bg-white/10 transition-colors text-gray-500 hover:text-white"
          suppressHydrationWarning
        >
          <GitFork className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section id="team" className="section-pad relative">
      {/* Heading */}
      <div ref={headingRef} className="pointer-events-auto mb-14">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          className="text-cyan-400 font-semibold tracking-widest text-xs uppercase mb-3"
        >
          The Builders
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black tracking-[-0.03em]"
        >
          Meet the Team
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg mt-4 max-w-xl"
        >
          World-class engineers, designers, and strategists united by one
          mission: build digital products that are truly remarkable.
        </motion.p>
      </div>

      {/* Team grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {team.map((member, idx) => (
          <TeamCard key={member.id} member={member} index={idx} />
        ))}
      </div>
    </section>
  );
}
