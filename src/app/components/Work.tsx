"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowUpRight } from "lucide-react";

const categories = ["All", "Web & 3D", "AI", "Security", "Cloud"];

const projects = [
  {
    id: "quantaflow",
    title: "QuantaFlow",
    category: "AI",
    description:
      "AI-powered real-time data analytics platform with predictive intelligence.",
    tags: ["Python", "TensorFlow", "React", "AWS"],
    gradient: "from-blue-700 via-blue-900 to-indigo-950",
    accentColor: "#3b82f6",
    year: "2025",
    caseStudy:
      "Built for a fintech client handling 10M+ transactions per day. Implemented a custom anomaly detection model achieving 99.2% accuracy. The real-time dashboard was built with Next.js, WebSockets, and a serverless event pipeline on AWS Lambda.",
  },
  {
    id: "aether-xr",
    title: "AetherXR",
    category: "Web & 3D",
    description:
      "Immersive 3D retail experience with real-time photorealistic product visualization.",
    tags: ["Three.js", "WebXR", "React", "Node.js"],
    gradient: "from-purple-700 via-purple-900 to-fuchsia-950",
    accentColor: "#8b5cf6",
    year: "2025",
    caseStudy:
      "An immersive e-commerce platform featuring photorealistic 3D product models built with Three.js and WebXR. Customers can rotate, zoom, and virtually try products. Integration with Shopify reduced product return rates by 34% within 3 months.",
  },
  {
    id: "vaultshield",
    title: "VaultShield",
    category: "Security",
    description:
      "Enterprise cybersecurity SaaS with behavioral threat detection and compliance automation.",
    tags: ["Rust", "Zero-Trust", "AWS", "SIEM"],
    gradient: "from-emerald-700 via-teal-900 to-green-950",
    accentColor: "#10b981",
    year: "2024",
    caseStudy:
      "Zero-trust security architecture for a Series B fintech startup with 500+ employees. Implemented a behavioral analytics engine capable of detecting novel attack patterns in under 50ms latency. Achieved SOC 2 Type II compliance in 60 days.",
  },
  {
    id: "cloudpulse",
    title: "CloudPulse",
    category: "Cloud",
    description:
      "Unified real-time cloud infrastructure monitoring and cost optimization platform.",
    tags: ["Kubernetes", "Grafana", "Go", "GCP"],
    gradient: "from-cyan-700 via-sky-900 to-blue-950",
    accentColor: "#06b6d4",
    year: "2024",
    caseStudy:
      "Unified monitoring platform spanning AWS, GCP, and Azure for a 50-person DevOps team. Automated cost optimization algorithms reduced monthly cloud spend by 28%. A predictive auto-scaling engine cut downtime incidents by 91%.",
  },
  {
    id: "neobank-ai",
    title: "NeoBank AI",
    category: "AI",
    description:
      "AI-driven personal finance app with a conversational budgeting and investment assistant.",
    tags: ["LLM", "Next.js", "PostgreSQL", "Stripe"],
    gradient: "from-amber-700 via-orange-900 to-yellow-950",
    accentColor: "#f59e0b",
    year: "2024",
    caseStudy:
      "A fintech app with a conversational AI assistant for budgeting and investment recommendations, built on a fine-tuned LLM with RAG architecture. Reached 60K active users within 3 months of launch. Featured in TechCrunch.",
  },
  {
    id: "biosync",
    title: "BioSync",
    category: "Web & 3D",
    description:
      "Healthcare analytics platform with interactive 3D body visualization for clinical teams.",
    tags: ["Three.js", "Python", "ML", "WebGL"],
    gradient: "from-rose-700 via-pink-900 to-purple-950",
    accentColor: "#ec4899",
    year: "2023",
    caseStudy:
      "An immersive clinical analytics platform featuring an interactive 3D human body model. Physicians visualize patient data spatially mapped onto anatomy. Integrated with 12 wearable device APIs for real-time vitals monitoring across 8 hospital networks.",
  },
];

function ProjectModal({
  project,
  onClose,
}: {
  project: (typeof projects)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4"
      onClick={onClose}
      style={{ pointerEvents: "auto" }}
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        id={`modal-${project.id}`}
        className="relative w-full max-w-2xl glass rounded-3xl p-8 md:p-10 overflow-hidden"
      >
        {/* Gradient tint */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 rounded-3xl pointer-events-none`}
        />

        {/* Close button */}
        <button
          id={`modal-close-${project.id}`}
          onClick={onClose}
          suppressHydrationWarning
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative">
          <span
            className="text-xs font-bold tracking-wider uppercase mb-2 block"
            style={{ color: project.accentColor }}
          >
            {project.category} · {project.year}
          </span>
          <h3 className="text-3xl font-black tracking-tight mb-5">
            {project.title}
          </h3>
          <p className="text-gray-300 text-base leading-relaxed mb-7">
            {project.caseStudy}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-semibold glass"
                style={{
                  borderColor: `${project.accentColor}40`,
                  color: project.accentColor,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <button
            suppressHydrationWarning
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm transition-opacity hover:opacity-80"
            style={{ background: project.accentColor, color: "#000" }}
          >
            View Full Case Study
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: (typeof projects)[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      id={`project-card-${project.id}`}
      onClick={onClick}
      className="group relative cursor-pointer rounded-3xl overflow-hidden aspect-[4/3] pointer-events-auto"
      whileHover={{ scale: 1.02 }}
    >
      {/* Gradient BG */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 group-hover:scale-105`}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Central glow orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full blur-3xl opacity-35 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
        style={{ background: project.accentColor }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-between p-7">
        <div className="flex items-center justify-between">
          <span
            className="text-xs font-bold tracking-wider uppercase px-3 py-1.5 rounded-full"
            style={{
              background: `${project.accentColor}22`,
              color: project.accentColor,
              border: `1px solid ${project.accentColor}44`,
            }}
          >
            {project.category}
          </span>
          <span className="text-xs text-white/40 font-medium">{project.year}</span>
        </div>

        <div>
          <h3 className="text-2xl font-black tracking-tight mb-2">
            {project.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Arrow icon on hover */}
      <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true });

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <section id="work" className="section-pad relative">
        {/* Heading */}
        <div ref={headingRef} className="pointer-events-auto mb-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            className="text-purple-400 font-semibold tracking-widest text-xs uppercase mb-3"
          >
            Portfolio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black tracking-[-0.03em] mb-4"
          >
            Our Work
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-lg mb-10"
          >
            Handcrafted digital products that push the boundaries of what&apos;s
            possible.
          </motion.p>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                id={`filter-${cat.replace(/[\s&]/g, "-").toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                suppressHydrationWarning
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-white text-black"
                    : "glass text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Case study modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
