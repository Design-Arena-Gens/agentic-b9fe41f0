"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const specialties = [
  {
    title: "Intelligent Web Platforms",
    description:
      "Designing resilient, scalable web applications with cloud-native architectures, real-time data, and flawless UX.",
    highlights: ["Next.js • React • Node.js", "API design & integrations", "Enterprise-grade security"],
    tone: "cyan"
  },
  {
    title: "Automation Engineering",
    description:
      "Engineering automated workflows and control systems that eliminate repetitive work and optimize operations.",
    highlights: ["RPA & scripting", "IoT control layers", "Workflow orchestration"],
    tone: "blue"
  },
  {
    title: "Network & Infrastructure",
    description:
      "Fortifying network layers with software-defined solutions, high availability, and observability-first design.",
    highlights: ["SD-WAN & virtualization", "Zero-trust frameworks", "Resilient monitoring"],
    tone: "cyan"
  },
  {
    title: "AI Integration on Demand",
    description:
      "Embedding machine intelligence into business systems—chat interfaces, predictive engines, and intelligent agents.",
    highlights: ["LLM orchestration", "Model fine-tuning", "AI-assisted workflows"],
    tone: "blue"
  }
];

const projects = [
  {
    name: "Atlas Command Center",
    description:
      "Unified automation dashboard consolidating IoT sensors, maintenance tasks, and predictive insights for a logistics fleet.",
    stack: ["Next.js", "NestJS", "Redis Streams", "Azure IoT"],
    impact: "Reduced incident response time by 42% with proactive alerts and auto-remediation scripts."
  },
  {
    name: "NeonEdge Commerce",
    description:
      "Headless commerce platform with modular microservices, realtime personalization, and AI-driven merchandising intelligence.",
    stack: ["React", "GraphQL", "PostgreSQL", "LangChain"],
    impact: "Increased conversion by 28% via adaptive UX and automated ops workflows."
  },
  {
    name: "Helios Network Fabric",
    description:
      "SDN deployment across hybrid infrastructure with live topology visualization, intent-based policies, and self-healing routines.",
    stack: ["Go", "Python", "Kubernetes", "Ansible"],
    impact: "Achieved 99.99% network uptime with continuous compliance and automated rollback."
  }
];

const stats = [
  { label: "Years solving complex problems", value: "9+" },
  { label: "Automation workflows delivered", value: "120+" },
  { label: "Critical systems secured", value: "48" },
  { label: "Countries supported remotely", value: "6" }
];

const timeline = [
  {
    phase: "Discovery",
    details: "Deep-dive workshops, infrastructure mapping, and readiness scorecards to clarify the challenge and ROI."
  },
  {
    phase: "Architecture",
    details: "Model robust foundations—cloud, network, app layers—with future-proof security and observability baked in."
  },
  {
    phase: "Automation & AI",
    details: "Deploy intelligent agents, API automations, and adaptive interfaces to amplify team velocity."
  },
  {
    phase: "Launch & Scale",
    details: "Orchestrate releases, measure outcomes, and iterate rapidly with real-time telemetry and continuous improvement."
  }
];

const tools = [
  "Next.js",
  "TypeScript",
  "Python",
  "Go",
  "Docker",
  "Kubernetes",
  "Ansible",
  "Azure",
  "AWS",
  "GCP",
  "Terraform",
  "LangChain",
  "Supabase",
  "PostgreSQL",
  "Redis",
  "RabbitMQ"
];

export default function Home() {
  return (
    <motion.main
      className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-20 px-6 pb-32 pt-24 md:px-10 lg:px-16"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
    >
      <BackgroundElements />

      <HeroSection />

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <span className="section-title">CAPABILITIES</span>
        <h2 className="text-3xl font-poppins text-white md:text-4xl">
          Crafting resilient systems that merge software excellence with intelligent automation.
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {specialties.map((specialty) => (
            <motion.article
              key={specialty.title}
              className={`feature-card p-8 ${specialty.tone === "cyan" ? "hover:shadow-glow" : "hover:shadow-glow-blue"}`}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <div className="flex items-center gap-3 pb-6">
                <div
                  className={`h-12 w-12 rounded-full border border-white/10 bg-white/5 ${
                    specialty.tone === "cyan" ? "shadow-[0_0_35px_rgba(0,245,255,0.45)]" : "shadow-[0_0_35px_rgba(59,110,255,0.45)]"
                  }`}
                />
                <h3 className="text-xl font-poppins font-semibold">{specialty.title}</h3>
              </div>
              <p className="text-sm text-white/60">{specialty.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-white/70">
                {specialty.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-murad-cyan" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      >
        <span className="section-title">SELECTED SYSTEMS</span>
        <h2 className="text-3xl font-poppins text-white md:text-4xl">
          Deployments engineered for performance, reliability, and intelligence.
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <motion.article
              key={project.name}
              className="feature-card flex h-full flex-col p-7"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 230, damping: 16 }}
            >
              <h3 className="text-lg font-poppins font-semibold text-white">{project.name}</h3>
              <p className="mt-3 text-sm text-white/60">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm text-murad-cyan">{project.impact}</p>
            </motion.article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      >
        <span className="section-title">DELIVERY MODEL</span>
        <div className="glass-panel neon-border relative overflow-hidden p-10">
          <div className="grid-overlay" />
          <div className="relative grid gap-8 md:grid-cols-4">
            {timeline.map((step, index) => (
              <div key={step.phase} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <span className="gradient-text font-poppins text-3xl font-semibold">0{index + 1}</span>
                  <h3 className="font-poppins text-lg font-semibold">{step.phase}</h3>
                </div>
                <p className="text-sm text-white/70">{step.details}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <span className="section-title">METRICS</span>
        <div className="grid gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="feature-card flex flex-col gap-3 px-6 py-8 text-center"
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <span className="gradient-text text-3xl font-poppins font-semibold md:text-4xl">{stat.value}</span>
              <p className="text-xs text-white/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.25 }}
      >
        <span className="section-title">TOOLKIT</span>
        <div className="feature-card">
          <div className="grid gap-6 p-10 md:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/5 bg-white/5 px-4 py-2 text-center text-xs uppercase tracking-[0.2em] text-white/60"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="relative flex flex-col gap-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        <span className="section-title">COLLABORATE</span>
        <div className="feature-card flex flex-col items-center gap-6 p-12 text-center">
          <h2 className="text-3xl font-poppins font-semibold text-white md:text-4xl">
            Ready to architect your next intelligent system?
          </h2>
          <p className="max-w-3xl text-sm text-white/60">
            From high-stakes infrastructure to AI-enabled customer experiences, Murad partners with teams to deliver
            transformative outcomes. Let&apos;s align your operations, data, and automation into a future-ready engine.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="mailto:hello@murad.systems"
              className="group relative flex items-center gap-2 rounded-full border border-murad-cyan/40 bg-murad-cyan/20 px-6 py-3 text-sm font-medium text-white transition hover:bg-murad-cyan/30"
            >
              <span>Start a project</span>
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path d="M5 12h14" strokeLinecap="round" />
                <path d="m12 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="https://cal.com/muradkhan/strategy"
              target="_blank"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white/70 transition hover:border-murad-blue/60 hover:text-white"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      </motion.section>

      <footer className="relative flex flex-col items-center gap-3 pb-12 text-center text-xs text-white/50">
        <p>© {new Date().getFullYear()} Murad Khan — Karachi, Pakistan.</p>
        <p className="flex flex-wrap justify-center gap-3">
          <Link href="https://www.linkedin.com/in/muradkhan" target="_blank" className="hover:text-white">
            LinkedIn
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="https://github.com/muradkhan" target="_blank" className="hover:text-white">
            GitHub
          </Link>
          <span aria-hidden="true">·</span>
          <Link href="https://x.com/muradtech" target="_blank" className="hover:text-white">
            X
          </Link>
        </p>
      </footer>
    </motion.main>
  );
}

function HeroSection() {
  return (
    <motion.section
      className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-10 py-16 shadow-glow sm:py-20 md:py-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
    >
      <div className="absolute inset-0 -z-10 bg-radial-grid opacity-80" />
      <div className="absolute right-[-10%] top-[-40%] h-80 w-80 rounded-full bg-murad-blue/30 blur-[120px]" />
      <div className="absolute left-[-5%] bottom-[-30%] h-72 w-72 rounded-full bg-murad-cyan/25 blur-[100px]" />
      <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl space-y-6">
          <p className="section-title">MURAD KHAN</p>
          <h1 className="font-poppins text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
            Murad Khan — Building Smarter Systems for the Digital Age.
          </h1>
          <p className="max-w-2xl text-base text-white/70 md:text-lg">
            IT solutions expert and developer specializing in modern web systems, automation, and on-demand AI
            integration. Operating globally from Karachi, Pakistan to engineer mission-critical digital ecosystems.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/50">
            <span>Full-stack development</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Automation engineering</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>Network architecture</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
            <span>AI systems</span>
          </div>
        </div>
        <div className="relative mt-10 flex flex-col gap-6 md:mt-0 md:w-72">
          <div className="glass-panel neon-border relative overflow-hidden p-6">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,245,255,0.15),_transparent_55%)]" />
            </div>
            <div className="relative">
              <span className="section-title text-[0.6rem] text-murad-cyan">MISSION</span>
              <p className="mt-4 text-sm text-white/70">
                Transcend traditional IT by fusing automation, data, and immersive experiences into unified, self-evolving
                systems.
              </p>
            </div>
          </div>
          <div className="glass-panel neon-border p-6">
            <span className="section-title text-[0.6rem] text-murad-blue">CURRENTLY</span>
            <p className="mt-4 text-sm text-white/70">
              Consulting for enterprise clients on distributed architectures, AI copilots, and secure automation pipelines.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

function BackgroundElements() {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[600px] max-w-5xl -translate-y-40 rounded-full bg-gradient-to-b from-murad-blue/25 via-transparent to-transparent blur-[180px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-96 max-w-4xl -translate-y-32 border border-white/5 bg-white/5 opacity-40 blur-[120px]" />
      <div className="pointer-events-none absolute left-10 top-1/3 h-48 w-48 rounded-full border border-murad-cyan/40" />
      <div className="pointer-events-none absolute right-10 bottom-20 h-56 w-56 rounded-full border border-murad-blue/40" />
    </>
  );
}
