const barHeights = [40, 65, 45, 80, 55, 70];
const areaPoints = "0,60 20,45 40,50 60,25 80,35 100,15 100,80 0,80";
const networkNodes: [number, number][] = [
  [20, 25],
  [70, 15],
  [85, 55],
  [40, 70],
  [15, 60],
];

/**
 * Small decorative chart mockups used as project-card thumbnails until
 * real dashboard screenshots are available — swap `coverImage` on the
 * project data once they are, and this component becomes unused for
 * that entry.
 */
export function ChartThumbnail({
  type,
  className,
}: {
  type: "bar" | "donut" | "area" | "network";
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-900 ${className ?? ""}`}
      aria-hidden
    >
      {type === "bar" && (
        <svg viewBox="0 0 120 90" className="h-2/3 w-2/3">
          {barHeights.map((h, i) => (
            <rect
              key={i}
              x={i * 20}
              y={90 - h}
              width={12}
              height={h}
              rx={3}
              className={i % 2 === 0 ? "fill-signal" : "fill-signal-soft/60"}
            />
          ))}
        </svg>
      )}

      {type === "donut" && (
        <svg viewBox="0 0 100 100" className="h-2/3 w-2/3">
          <circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            className="stroke-navy-700"
            strokeWidth="14"
          />
          <circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            className="stroke-signal"
            strokeWidth="14"
            strokeDasharray="226"
            strokeDashoffset="90"
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
          />
        </svg>
      )}

      {type === "area" && (
        <svg viewBox="0 0 100 80" className="h-2/3 w-2/3">
          <polygon points={areaPoints} className="fill-signal/20" />
          <polyline
            points={areaPoints.split(" ").slice(0, 6).join(" ")}
            fill="none"
            className="stroke-signal-soft"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === "network" && (
        <svg viewBox="0 0 100 90" className="h-2/3 w-2/3">
          {networkNodes.map(([x1, y1], i) =>
            networkNodes
              .slice(i + 1)
              .map(([x2, y2], j) => (
                <line
                  key={`${i}-${j}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className="stroke-signal/25"
                  strokeWidth="1"
                />
              ))
          )}
          {networkNodes.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === 2 ? 5 : 3}
              className={i === 2 ? "fill-signal" : "fill-signal-soft"}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
