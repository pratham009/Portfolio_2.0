"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";
import { ChevronDown } from "lucide-react";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.1, 0.3) }}
      className="border border-line bg-panel/50 transition-colors hover:border-line-bright"
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 p-6 text-left md:p-7"
        aria-expanded={open}
      >
        <div>
          <div className="mb-1.5 font-mono text-[11px] tracking-wider text-signal-dim">
            {String(index + 1).padStart(2, "0")} / {project.tag}
          </div>
          <h3 className="font-mono text-xl font-medium text-text md:text-2xl">
            {project.name}
          </h3>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-text-dim">
            {project.description}
          </p>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-text-faint"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-line p-6 pt-5 md:p-7 md:pt-6">
              <div className="mb-6 flex flex-wrap gap-6">
                {project.stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-mono text-xl font-medium text-signal md:text-2xl">
                      {s.value}
                    </div>
                    <div className="font-mono text-[10px] tracking-wide text-text-faint">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {project.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-text-dim">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-signal-dim" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
