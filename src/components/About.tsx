"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { useCountUp } from "./useCountUp";

function StatCard({ value, label, suffix = "", desc }: { value: number; label: string; suffix?: string; desc?: string }) {
  const { count, ref } = useCountUp(value);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors"
    >
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 blur-2xl" />
      <p className="relative text-4xl font-bold gradient-text">
        {count}{suffix}
      </p>
      <p className="relative mt-1 text-sm text-muted-foreground">{label}</p>
      {desc ? (
        <p className="relative mt-1 text-xs text-muted-foreground/70">{desc}</p>
      ) : null}
    </motion.div>
  );
}

export default function About() {
  const stats = [
    {
      value: 6,
      suffix: "+",
      label: "Domains Explored",
      desc: "Energy · Manufacturing · Defense · IoT · Enterprise AI · Healthcare",
    },
    { value: 30, suffix: "+", label: "End-to-End Projects Delivered" },
    { value: 4, suffix: "+", label: "Years of Cross-Functional Execution" },
  ];

  const paragraphs = [
    "I'm a Business Analyst and project-driven technologist who translates operational bottlenecks into scalable, measurable solutions. I work at the intersection of business and technology — turning messy processes into clear requirements, dashboards, and systems that teams actually use.",
    "My experience includes executing end-to-end process mapping across Distribution Franchisee and Transformer Manufacturing divisions, building leadership dashboards, and delivering defense-grade systems in collaboration with DRDO. I connect day-to-day operations with data-driven decision-making.",
    "Backed by a strong technical foundation in AI, data analytics, and IoT, I bridge the gap between stakeholders and engineering — spanning domains like Energy, Manufacturing, Defense, IoT, Enterprise AI, and Healthcare.",
  ];

  return (
    <section id="about" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-2 text-sm font-medium uppercase tracking-widest text-muted-foreground"
          >
            About
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            A bit about <span className="gradient-text">me</span>
          </motion.h2>
        </AnimatedSection>

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div className="space-y-0">
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="mb-6 text-muted-foreground leading-relaxed"
              >
                {text}
              </motion.p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <StatCard value={stat.value} label={stat.label} suffix={stat.suffix} desc={stat.desc} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="relative flex h-3 w-3 shrink-0 mt-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Currently driving
                </p>
                <h3 className="mb-2 text-xl font-bold sm:text-2xl">
                  Enterprise <span className="gradient-text">process & AI</span> integration
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                  Mapping processes across Distribution Franchisee and Transformer
                  Manufacturing divisions, defining requirements for AI agent
                  integration, and building leadership dashboards that turn
                  operational data into clear decisions.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 gap-3">
              {["Process Mapping", "Business Analysis", "AI Agents"].map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-border px-4 py-1.5 text-xs font-medium text-muted-foreground"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
