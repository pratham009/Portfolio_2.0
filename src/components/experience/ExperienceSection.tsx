"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExperienceRow } from "./ExperienceRow";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  const legendVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2 + i * 0.1,
        duration: 0.4,
      },
    }),
  };

  return (
    <section id="experience" className="relative px-5 py-20 md:px-8 md:py-28">
      {/* Animated background accent */}
      <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 rounded-full bg-gradient-to-r from-signal/5 to-transparent blur-3xl" />

      <div className="mx-auto max-w-4xl relative">
        <SectionHeading
          path="~/experience"
          title="Work log"
          description="A quick look at the roles that shaped how I build systems and keep them running smoothly."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-6 font-mono text-xs text-text-faint"
        >
          <motion.span
            custom={0}
            variants={legendVariants}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="h-2 w-2 border border-signal/40 bg-signal/10"
            />
            software engineering
          </motion.span>
          <motion.span
            custom={1}
            variants={legendVariants}
            className="flex items-center gap-2"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.1 }}
              className="h-2 w-2 border border-copper/40 bg-copper/10"
            />
            precision manufacturing
          </motion.span>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {experience.map((exp, idx) => (
            <ExperienceRow key={exp.id} exp={exp} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
