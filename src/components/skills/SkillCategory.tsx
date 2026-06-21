"use client";

import { motion } from "framer-motion";
import { SkillGroup } from "@/data/skills";

export function SkillCategory({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
      className="group border border-line bg-panel/50 p-5 transition-colors hover:border-signal/40"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-mono text-xs font-medium tracking-wider text-signal-dim">
          {group.label.toUpperCase()}
        </h3>
        <span className="font-mono text-[10px] text-text-faint">
          {String(group.items.length).padStart(2, "0")}
        </span>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-2">
        {group.items.map((item) => (
          <span
            key={item}
            className="text-sm text-text-dim transition-colors group-hover:text-text"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
