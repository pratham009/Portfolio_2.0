"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { Mail, Phone, Copy, Check, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="contact" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="border border-line-bright bg-panel/60 p-8 md:p-14">
          <div className="mb-8 inline-flex items-center gap-2 border border-signal/30 px-3 py-1.5 font-mono text-[11px] tracking-wider text-signal">
            <MapPin className="h-3.5 w-3.5" />
            BASED IN CANADA — OPEN TO RELOCATE NATIONWIDE
          </div>

          <h2 className="text-balance font-mono text-3xl font-medium tracking-tight text-text md:text-5xl">
            Let&apos;s build something
            <br />
            that holds up under load.
          </h2>

          <p className="mt-5 max-w-lg text-balance text-base leading-relaxed text-text-dim">
            I’m open to backend, infrastructure, or support engineering roles anywhere in Canada — remote, hybrid, or on-site. If you want to work together, reach out directly.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <motion.button
              onClick={copyEmail}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-between gap-3 border border-signal bg-signal px-5 py-4 font-mono text-sm font-medium text-void transition-transform hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                {profile.email}
              </span>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </motion.button>

            <a
              href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-3 border border-line-bright px-5 py-4 font-mono text-sm text-text-dim transition-colors hover:border-signal-dim hover:text-text"
            >
              <Phone className="h-4 w-4" />
              {profile.phone}
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-line-bright px-5 py-4 font-mono text-sm text-text-dim transition-colors hover:border-signal-dim hover:text-text"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-line-bright px-5 py-4 font-mono text-sm text-text-dim transition-colors hover:border-signal-dim hover:text-text"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
