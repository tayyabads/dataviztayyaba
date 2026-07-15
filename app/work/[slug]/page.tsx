import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileCode2 } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ChartThumbnail } from "@/components/motion/chart-thumbnail";
import { StarNarrative } from "@/components/sections/star-narrative";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="bg-navy-950 pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="container-page">
        <FadeIn>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-400 transition-colors hover:text-ink-100"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All work
          </Link>

          <p className="mt-8 font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            {project.role}
          </p>
          <h1 className="mt-3 max-w-2xl text-display-md text-ink-100">
            {project.title}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-300">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.tools.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="border-ink-400/20 text-ink-300"
              >
                {tool}
              </Badge>
            ))}
            {project.notebookHref && (
              <Link
                href={project.notebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-signal-soft transition-colors hover:text-signal"
              >
                <FileCode2 className="h-4 w-4" aria-hidden />
                View notebook
              </Link>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative mt-14 aspect-video overflow-hidden rounded-xl2 border border-ink-400/10">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.title} screenshot`}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <ChartThumbnail type={project.visual} className="h-full w-full" />
            )}
          </div>
        </FadeIn>

        <div className="mt-16 border-t border-border/80 pt-16">
          <StarNarrative project={project} />
        </div>
      </div>
    </main>
  );
}
