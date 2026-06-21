"use client";

import { motion } from "framer-motion";
import { Terminal } from "@/components/terminal/Terminal";
import { profile } from "@/data/profile";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-14 md:px-8 md:pb-28 md:pt-20">
      {/* Ambient grid backdrop, signature texture kept subtle */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-12 md:grid-cols-[1.1fr_1fr] md:gap-10">
          {/* Left: identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 border border-line-bright px-3 py-1.5 font-mono text-[11px] tracking-wider text-signal-dim">
              <span className="h-1.5 w-1.5 animate-pulse bg-signal" />
              AVAILABLE FOR HIRE — {profile.location.toUpperCase()}
            </div>

            <h1 className="text-balance font-mono text-4xl font-medium leading-[1.08] tracking-tight text-text sm:text-4xl md:text-5xl">
              <span className="blink-text inline-block bg-gradient-to-r from-signal via-signal to-signal-dim bg-clip-text text-transparent drop-shadow-lg" style={{ fontFamily: "var(--font-mono), 'Courier New', monospace", fontWeight: 900, letterSpacing: "0.05em" }}>
                {profile.name}
              </span>
              <span className="text-signal">_</span>
            </h1>

            <p className="mt-4 text-balance font-mono text-base text-text-dim md:text-lg">
              {profile.role} · {profile.credential}
            </p>

            <p className="mt-6 max-w-md text-balance text-base leading-relaxed text-text-dim md:text-lg">
              {profile.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 border border-signal bg-signal px-5 py-3 font-mono text-sm font-medium text-void transition-transform hover:-translate-y-0.5"
              >
                Get in touch
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-line-bright px-5 py-3 font-mono text-sm text-text-dim transition-colors hover:border-signal-dim hover:text-text"
              >
                View experience
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right: terminal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <Terminal />
            <p className="mt-3 text-center font-mono text-[11px] text-text-faint">
              interactive — try typing a command above
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
