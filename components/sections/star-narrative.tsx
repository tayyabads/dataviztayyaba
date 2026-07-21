import { FadeIn } from "@/components/motion/fade-in";
import type { Project } from "@/types/project";

const STEPS: { label: string; key: keyof Project }[] = [
  { label: "Situation", key: "situation" },
  { label: "Task", key: "task" },
  { label: "Action", key: "action" },
  { label: "Result", key: "result" },
];

export function StarNarrative({ project }: { project: Project }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {STEPS.map(({ label, key }, i) => (
        <FadeIn key={label} delay={i * 0.06}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-signal-soft">
            {label}
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-300">
            {project[key] as string}
          </p>
        </FadeIn>
      ))}
    </div>
  );
}
