import { cn } from "@/lib/utils";

/**
 * Purely decorative — aria-hidden. Layered blurred gradients approximate
 * the soft orb from the reference, recolored to Signal Navy, with a
 * small pulsing dot standing in for the reference's floating accent dot.
 */
export function GradientOrb({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-signal/35 via-signal-soft/15 to-transparent blur-3xl" />
      <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-navy-700 via-signal/25 to-signal-soft/30 opacity-80 blur-2xl" />
      <div className="absolute inset-20 rounded-full border border-signal/20" />
      <span className="absolute right-6 top-10 h-3 w-3 animate-pulse rounded-full bg-signal-soft shadow-glow-signal" />
    </div>
  );
}
