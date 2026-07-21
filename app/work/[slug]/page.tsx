import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileCode2, Github } from "lucide-react";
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

        {project.gallery && project.gallery.length > 0 && (
          <div className="mt-16 border-t border-border/80 pt-16">
            <FadeIn>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-soft">
                More dashboard pages
              </p>
            </FadeIn>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              {project.gallery.map((item, i) => (
                <FadeIn key={item.src} delay={i * 0.06}>
                  <div className="relative aspect-video overflow-hidden rounded-xl2 border border-ink-400/10">
                    <Image
                      src={item.src}
                      alt={`${project.title} — ${item.caption} screenshot`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink-300">
                    {item.caption}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        )}

        {project.repoUrl && (
          <FadeIn>
            <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-xl2 border border-ink-400/10 bg-navy-800/60 p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 shrink-0 text-signal-soft" aria-hidden />
                <p className="text-sm text-ink-300">
                  Want the dataset or full project files? It&apos;s all on
                  GitHub.
                </p>
              </div>
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-signal-soft transition-colors hover:text-signal"
              >
                View repository
                <ArrowLeft className="h-4 w-4 rotate-[135deg]" aria-hidden />
              </Link>
            </div>
          </FadeIn>
        )}
      </div>
    </main>
  );
}
