import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/content/skills";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-border/80 bg-navy-950 py-24 sm:py-32"
    >
      <div className="container-page">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            Technical Skills
          </p>
          <h2 className="mt-3 max-w-2xl text-display-md text-ink-100">
            The tools and techniques behind every dashboard and model.
          </h2>
        </FadeIn>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group, i) => (
            <FadeIn key={group.category} delay={i * 0.06}>
              <div className="h-full rounded-xl2 border border-ink-400/10 bg-navy-800/60 p-6">
                <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-ink-100">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="border-ink-400/20 text-ink-300"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
