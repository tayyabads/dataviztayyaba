"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { GradientOrb } from "@/components/motion/gradient-orb";
import { StatBar } from "@/components/sections/stat-bar";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-32 sm:pb-24 sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0 bg-grad-hero"
        aria-hidden
      />

      <div className="container-page relative">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft"
            >
              Data &amp; BI Analyst · AI Engineer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl text-display-lg text-ink-100"
            >
              Insights today, impact tomorrow.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-md text-lg leading-relaxed text-ink-300"
            >
              I turn complex data into clear insights and build AI-driven
              solutions that create real impact — Power BI dashboards, data
              pipelines, and applied AI for teams who need to trust their
              numbers.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]"
              >
                View Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href="/resume/Tayyaba_Zahid_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-400/20 px-6 py-3 text-sm font-medium text-ink-100 transition-colors duration-300 hover:border-ink-400/40 hover:bg-navy-800"
              >
                Download CV
                <Download className="h-4 w-4" aria-hidden />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto aspect-square w-full max-w-sm lg:max-w-none"
          >
            <GradientOrb className="h-full w-full" />
          </motion.div>
        </div>

        <StatBar />
      </div>
    </section>
  );
}
