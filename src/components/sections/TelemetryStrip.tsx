"use client";

import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { telemetry } from "@/data/telemetry";

export function TelemetryStrip() {
  const { ref, inView } = useScrollReveal();

  return (
    <section ref={ref} className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl overflow-hidden px-5 md:px-8">
        <div className="scroll-rtl flex min-w-max divide-x divide-line">
          {/* First set of items */}
          {telemetry.map((t, idx) => (
            <motion.div
              key={`${t.id}-1`}
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex min-w-[180px] flex-col gap-1 px-5 py-5 md:min-w-[200px] md:px-7"
            >
              <span className="font-mono text-[10px] tracking-wider text-text-faint">
                {t.label}
              </span>
              <span className="font-mono text-2xl font-medium text-signal md:text-3xl">
                {t.value}
              </span>
              <span className="text-[11px] text-text-dim">{t.detail}</span>
            </motion.div>
          ))}
          {/* Duplicate set for seamless loop */}
          {telemetry.map((t) => (
            <div
              key={`${t.id}-2`}
              className="flex min-w-[180px] flex-col gap-1 px-5 py-5 md:min-w-[200px] md:px-7 divide-x divide-line"
            >
              <span className="font-mono text-[10px] tracking-wider text-text-faint">
                {t.label}
              </span>
              <span className="font-mono text-2xl font-medium text-signal md:text-3xl">
                {t.value}
              </span>
              <span className="text-[11px] text-text-dim">{t.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
