"use client";

import { motion } from "framer-motion";
import { Trophy, Rocket, Cpu, FlaskConical } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const achievements = [
  {
    icon: Cpu,
    title: "DRDO ML Hardware Project",
    desc: "Implemented SVM classifiers on FPGA (Verilog) for real-time defense target detection.",
  },
  {
    icon: Trophy,
    title: "50+ Node IoT Network",
    desc: "Solar-powered smart dustbin network with LoRaWAN, hitting 98% detection accuracy.",
  },
  {
    icon: Rocket,
    title: "Innovation-Driven",
    desc: "Built production-grade systems across AI, IoT, and hardware-software co-design.",
  },
  {
    icon: FlaskConical,
    title: "Researcher Mindset",
    desc: "Read research papers and tackle open problems in ML/DL and embedded intelligence.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-2 text-sm font-medium uppercase tracking-widest text-muted-foreground"
          >
            Highlights
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-16 text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Achievements & <span className="gradient-text">impact</span>
          </motion.h2>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-purple-500/10 to-blue-500/10 blur-2xl transition-opacity group-hover:opacity-100" />
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 8 }}
                  className="mb-4 inline-flex rounded-xl bg-muted p-3"
                >
                  <Icon className="h-5 w-5 text-foreground" />
                </motion.div>
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
