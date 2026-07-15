import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ProjectCard } from "@/components/sections/project-card";
import { projects } from "@/content/projects";

export function Work() {
  const featured = projects.slice(0, 3);

  return (
    <section id="work" className="bg-navy-950 py-24 sm:py-32">
      <div className="container-page">
        <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
              Selected work
            </p>
            <h2 className="mt-3 text-display-md text-ink-100">
              Dashboards and systems built to be trusted.
            </h2>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-100 transition-colors hover:text-signal-soft"
          >
            View all work
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
