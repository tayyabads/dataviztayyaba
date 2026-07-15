import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ChartThumbnail } from "@/components/motion/chart-thumbnail";
import type { Project } from "@/types/project";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={project.href ?? `/work/${project.slug}`}
      className="group block overflow-hidden rounded-xl2 border border-ink-400/10 bg-navy-800/60 transition-all duration-300 hover:-translate-y-1 hover:border-signal/30"
    >
      <div className="relative aspect-video overflow-hidden">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt=""
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <ChartThumbnail
            type={project.visual}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      <div className="p-6">
        <h3 className="flex items-center justify-between text-base font-semibold tracking-tight text-ink-100">
          {project.title}
          <ArrowUpRight
            className="h-4 w-4 text-ink-400 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-soft"
            aria-hidden
          />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-400">
          {project.summary}
        </p>
        <Badge
          variant="outline"
          className="mt-4 border-ink-400/20 text-ink-300"
        >
          {project.tools[0]}
        </Badge>
      </div>
    </Link>
  );
}
