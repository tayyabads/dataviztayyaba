"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

/**
 * Deterministic PRNG (mulberry32) so the "noisy" left half of the wave
 * renders identically on server and client — avoids hydration mismatches
 * that Math.random() would cause in a component like this.
 */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildPath(width: number, height: number) {
  const rand = mulberry32(42);
  const midY = height / 2;
  const points: [number, number][] = [];
  const samples = 90;

  for (let i = 0; i <= samples; i++) {
    const x = (i / samples) * width;
    let y: number;

    if (x < width * 0.42) {
      // Noise zone: jittery, high-frequency, amplitude tapering down
      // as it approaches the transition point.
      const taper = 1 - x / (width * 0.42);
      y =
        midY +
        (rand() - 0.5) * height * 0.7 * taper * taper +
        Math.sin(x * 0.25) * 6 * taper;
    } else if (x < width * 0.5) {
      // Transition zone: blend noise out, sine in.
      const t = (x - width * 0.42) / (width * 0.08);
      const noiseY = midY + (rand() - 0.5) * height * 0.15 * (1 - t);
      const cleanAmp = height * 0.24 * t;
      const cleanY = midY + Math.sin((x - width * 0.5) * 0.02) * cleanAmp;
      y = noiseY * (1 - t) + cleanY * t;
    } else {
      // Signal zone: clean sine wave.
      y = midY + Math.sin((x - width * 0.5) * 0.02) * height * 0.24;
    }

    points.push([x, y]);
  }

  return points.reduce(
    (d, [x, y], i) =>
      d + `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} `,
    ""
  );
}

export function SignalWave({ className }: { className?: string }) {
  const width = 800;
  const height = 160;
  const d = useMemo(() => buildPath(width, height), []);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Waveform resolving from noise into a clean signal"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="signal-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
          <stop offset="45%" stopColor="currentColor" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#3E7BFA" stopOpacity="1" />
          <stop offset="100%" stopColor="#7FA8FF" stopOpacity="1" />
        </linearGradient>
      </defs>
      <motion.path
        d={d}
        fill="none"
        stroke="url(#signal-gradient)"
        strokeWidth={2.5}
        strokeLinecap="round"
        pathLength={1}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="text-ink-400"
      />
    </svg>
  );
}
