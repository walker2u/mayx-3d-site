"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, Globe, Zap, Lock, Server } from "lucide-react";

const services = [
  {
    id: "web-immersive",
    icon: Globe,
    title: "Web & Immersive",
    tagline: "Next-gen platforms and 3D web experiences.",
    accentColor: "#3b82f6",
    accentBg: "rgba(59, 130, 246, 0.08)",
    accentBorder: "rgba(59, 130, 246, 0.25)",
    accentText: "text-blue-400",
    glowColor: "rgba(59, 130, 246, 0.12)",
    bullets: [
      "React & Next.js applications",
      "3D WebGL & Three.js experiences",
      "Real-time interactive dashboards",
      "Motion-rich UI/UX design",
    ],
  },
  {
    id: "ai-solutions",
    icon: Zap,
    title: "AI Solutions",
    tagline: "Machine learning and workflow automation.",
    accentColor: "#8b5cf6",
    accentBg: "rgba(139, 92, 246, 0.08)",
    accentBorder: "rgba(139, 92, 246, 0.25)",
    accentText: "text-purple-400",
    glowColor: "rgba(139, 92, 246, 0.12)",
    bullets: [
      "Custom ML model development",
      "LLM integration & fine-tuning",
      "Intelligent process automation",
      "Predictive analytics pipelines",
    ],
  },
  {
    id: "cybersecurity",
    icon: Lock,
    title: "Cybersecurity",
    tagline: "Enterprise-grade infrastructure protection.",
    accentColor: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
    accentBorder: "rgba(16, 185, 129, 0.25)",
    accentText: "text-emerald-400",
    glowColor: "rgba(16, 185, 129, 0.12)",
    bullets: [
      "Penetration testing & auditing",
      "Zero-trust architecture design",
      "Threat detection systems",
      "Compliance & risk management",
    ],
  },
  {
    id: "cloud-arch",
    icon: Server,
    title: "Cloud Architecture",
    tagline: "Scalable serverless and cloud deployments.",
    accentColor: "#06b6d4",
    accentBg: "rgba(6, 182, 212, 0.08)",
    accentBorder: "rgba(6, 182, 212, 0.25)",
    accentText: "text-cyan-400",
    glowColor: "rgba(6, 182, 212, 0.12)",
    bullets: [
      "AWS, GCP & Azure solutions",
      "Serverless function design",
      "CI/CD pipeline automation",
      "Cost optimization & scaling",
    ],
  },
];

const techStack = [
  "React",
  "Next.js",
  "Three.js",
  "TypeScript",
  "Python",
  "TensorFlow",
  "AWS",
  "Kubernetes",
  "Rust",
  "PostgreSQL",
  "GraphQL",
  "Docker",
  "WebGL",
  "Node.js",
  "PyTorch",
  "Terraform",
];
// Double for seamless loop
const marqueeItems = [...techStack, ...techStack];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      id={`service-card-${service.id}`}
      className="group relative glass glass-hover rounded-3xl p-8 cursor-pointer overflow-hidden"
      style={{ borderColor: service.accentBorder }}
      whileHover={{ y: -6 }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 30% 10%, ${service.glowColor}, transparent 65%)`,
        }}
      />

      {/* Icon */}
      <div
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
        style={{
          background: service.accentBg,
          border: `1px solid ${service.accentBorder}`,
        }}
      >
        <Icon className={`w-6 h-6 ${service.accentText}`} />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold tracking-tight mb-1.5">{service.title}</h3>
      <p className={`text-sm mb-6 ${service.accentText}`}>{service.tagline}</p>

      {/* Bullet points */}
      <ul className="space-y-2.5 mb-7">
        {service.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
            <span
              className="w-1.5 h-1.5 rounded-full mt-[5px] flex-shrink-0"
              style={{ background: service.accentColor }}
            />
            {bullet}
          </li>
        ))}
      </ul>

      {/* Learn more */}
      <div
        className={`flex items-center gap-1.5 text-sm font-semibold ${service.accentText} group-hover:gap-3 transition-all duration-300`}
      >
        Learn more
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}

export default function Services() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  return (
    <section id="services" className="section-pad relative">
      {/* Section heading */}
      <div ref={headingRef} className="pointer-events-auto mb-14">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          className="text-blue-400 font-semibold tracking-widest text-xs uppercase mb-3"
        >
          What We Do
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black tracking-[-0.03em]"
        >
          Our Core Services
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg mt-4 max-w-lg"
        >
          End-to-end digital solutions built for scale, performance, and
          lasting innovation.
        </motion.p>
      </div>

      {/* Cards grid */}
      <div className="pointer-events-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {services.map((service, idx) => (
          <ServiceCard key={service.id} service={service} index={idx} />
        ))}
      </div>

      {/* Tech stack marquee */}
      <div className="mt-20 overflow-hidden pointer-events-none">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gray-600 mb-5">
          Technologies We Master
        </p>
        <div className="flex">
          <div className="animate-marquee flex gap-5 items-center whitespace-nowrap">
            {marqueeItems.map((tech, i) => (
              <span
                key={i}
                className="text-gray-500 font-medium text-sm px-4 py-2 glass rounded-full border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
