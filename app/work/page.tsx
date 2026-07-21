import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { ProjectCard } from "@/components/sections/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Power BI dashboards, data engineering, and applied AI projects.",
};

export default function WorkPage() {
  return (
    <main className="bg-navy-950 pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="container-page">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            Work
          </p>
          <h1 className="mt-3 max-w-2xl text-display-md text-ink-100">
            Dashboards and systems built to be trusted.
          </h1>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.05}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
}
