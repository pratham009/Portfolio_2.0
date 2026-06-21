"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Experience } from "@/data/experience";
import { Cpu, Cog } from "lucide-react";

export function ExperienceRow({ exp, index }: { exp: Experience; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = exp.kind === "engineering" ? Cpu : Cog;

  const containerVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: Math.min(i * 0.1, 0.4),
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  const bulletVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: Math.min(index * 0.1 + i * 0.05, 0.6),
        duration: 0.4,
      },
    }),
  };

  const stackVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: Math.min(index * 0.1 + 0.2 + i * 0.04, 0.7),
        duration: 0.3,
      },
    }),
  };

  return (
    <motion.div
      custom={index}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="experience-card-hover group relative border border-line bg-panel/50 p-6 md:p-8"
    >
      {/* Animated background glow on hover */}
      {isHovered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 rounded-sm bg-gradient-to-r from-signal/5 via-transparent to-signal/5"
        />
      )}

      <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-8">
        <div className="flex gap-4">
          <motion.div
            animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`experience-icon-hover mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
              exp.kind === "engineering"
                ? "border-signal/30 text-signal"
                : "border-copper/40 text-copper-bright"
            }`}
          >
            <Icon className="h-4 w-4" />
          </motion.div>
          <div>
            <motion.h3
              animate={isHovered ? { x: 4 } : { x: 0 }}
              className="font-mono text-lg font-medium text-text transition-colors md:text-xl group-hover:text-signal"
            >
              {exp.role}
            </motion.h3>
            <motion.p
              animate={isHovered ? { color: "var(--color-text)" } : { color: "var(--color-text-dim)" }}
              className="mt-0.5 text-sm transition-colors"
            >
              {exp.company} — {exp.location}
            </motion.p>
          </div>
        </div>

        <motion.div
          animate={isHovered ? { x: -4 } : { x: 0 }}
          className="shrink-0 font-mono text-xs tracking-wide text-text-faint transition-colors md:text-right group-hover:text-signal"
        >
          {exp.start} → {exp.end}
        </motion.div>
      </div>

      <div className="mt-5 space-y-2.5 border-t border-line pt-5 md:ml-13 md:pl-0">
        {exp.bullets.map((b, i) => (
          <motion.li
            key={i}
            custom={i}
            variants={bulletVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bullet-item-animated flex gap-3 text-sm leading-relaxed text-text-dim transition-colors group-hover:text-text"
          >
            <motion.span
              animate={isHovered ? { scale: 1.3, backgroundColor: "var(--color-signal)" } : {}}
              className="mt-1.5 h-1 w-1 shrink-0 bg-signal-dim transition-all duration-300"
            />
            <span>{b}</span>
          </motion.li>
        ))}
      </div>

      {exp.stack && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-5 flex flex-wrap gap-2 md:ml-13"
        >
          {exp.stack.map((s, i) => (
            <motion.span
              key={s}
              custom={i}
              variants={stackVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="stack-tag-interactive border border-line-bright bg-panel/80 px-2 py-1 font-mono text-[11px] text-text-dim transition-all duration-300 cursor-default"
            >
              {s}
            </motion.span>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}
