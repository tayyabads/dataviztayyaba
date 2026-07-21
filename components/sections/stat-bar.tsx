import { stats } from "@/config/stats";

export function StatBar() {
  return (
    <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-ink-400/10 pt-10 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label}>
          <p className="text-3xl font-semibold tracking-tight text-ink-100 sm:text-4xl">
            {stat.value}
          </p>
          <p className="mt-1 text-sm text-ink-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
