import { FadeIn } from "@/components/motion/fade-in";
import { capabilities, type CapabilityColor } from "@/config/capabilities";

const colorClasses: Record<CapabilityColor, string> = {
  blue: "bg-sky-500/10 text-sky-400",
  pink: "bg-rose-500/10 text-rose-400",
  green: "bg-emerald-500/10 text-emerald-400",
  purple: "bg-violet-500/10 text-violet-400",
};

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-border/80 bg-navy-950 py-24 sm:py-32"
    >
      <div className="container-page">
        <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] text-signal-soft">
              What I Do
            </p>
            <h2 className="mt-3 max-w-2xl text-display-md text-ink-100">
              I combine data, analytics, and AI to help businesses solve
              problems and make better decisions.
            </h2>
          </div>
        </FadeIn>

        <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map(({ title, description, icon: Icon, color }, i) => (
            <FadeIn key={title} delay={i * 0.08}>
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClasses[color]}`}
              >
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink-100">
                {title}
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-400">
                {description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
