import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { GradientOrb } from "@/components/motion/gradient-orb";
import { StatBar } from "@/components/sections/stat-bar";

export const metadata: Metadata = {
  title: "About",
  description:
    "Senior Data & BI Analyst and AI Engineer turning raw data into decision-ready signal — Power BI, data engineering, and applied AI.",
};

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-navy-950 pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div
        className="pointer-events-none absolute inset-0 bg-grad-hero"
        aria-hidden
      />

      <div className="container-page relative">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            About
          </p>
          <h1 className="mt-3 max-w-2xl text-display-md text-ink-100">
            I turn messy data into decisions leadership can act on.
          </h1>
        </FadeIn>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <FadeIn
            delay={0.1}
            className="max-w-2xl space-y-5 text-lg leading-relaxed text-ink-300"
          >
            <p>
              I&apos;m Tayyaba, a Senior Data &amp; BI Analyst and AI Engineer
              based in Lahore, Pakistan. Over the past few years I&apos;ve
              gone from writing my first Python scripts to leading the
              migration of 50+ enterprise dashboards from Sisense to
              Microsoft Power BI and Fabric at Dubizzle Group — one of the
              largest digital marketplaces in the MENAP region.
            </p>
            <p>
              My work sits at the intersection of data engineering, business
              intelligence, and applied AI: modeling clean semantic layers,
              writing DAX and SQL that holds up at scale, and building
              dashboards that executives actually trust to make a call. I
              care as much about the reliability of a pipeline as the
              clarity of the chart it feeds.
            </p>
            <p>
              Alongside client and employer work, I train aspiring data
              analysts — 20+ students mentored across Power BI, SQL, Python,
              and Excel, with a 90% course completion rate and most going on
              to internships or freelance work within months. Teaching keeps
              me honest about explaining things simply, which shows up in
              how I build for stakeholders too.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.2}
            className="relative mx-auto aspect-square w-full max-w-xs lg:max-w-none"
          >
            <GradientOrb className="h-full w-full" />
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <StatBar />
        </FadeIn>

        <FadeIn delay={0.25} className="mt-16 flex flex-wrap items-center gap-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.03] focus-visible:scale-[1.03]"
          >
            View my work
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
        </FadeIn>
      </div>
    </main>
  );
}
