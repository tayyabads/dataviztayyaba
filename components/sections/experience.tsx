import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border/80 bg-navy-950 py-24 sm:py-32"
    >
      <div className="container-page">
        <FadeIn>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
            Experience
          </p>
          <h2 className="mt-3 max-w-2xl text-display-md text-ink-100">
            A career built on turning data into decisions.
          </h2>
        </FadeIn>

        <div className="mt-14 space-y-6">
          {experience.map((role, i) => (
            <FadeIn key={`${role.company}-${role.role}`} delay={i * 0.05}>
              <div className="rounded-xl2 border border-ink-400/10 bg-navy-800/60 p-6 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink-100">
                      {role.role}
                    </h3>
                    <p className="mt-1 text-sm text-ink-300">
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400 sm:text-right">
                    {role.dateRange}
                  </p>
                </div>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-300">
                  {role.summary}
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-300">
                  {role.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {role.technologies && role.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {role.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="border-ink-400/20 text-ink-300"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
