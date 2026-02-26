interface EcoScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export default function EcoScoreRing({ score, size = 90, strokeWidth = 6 }: EcoScoreRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const color =
    score >= 80 ? "hsl(var(--eco-leaf))" :
    score >= 50 ? "hsl(var(--secondary))" :
    "hsl(var(--destructive))";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s ease-out" }}
        />
      </svg>
      <span className="absolute font-display font-bold text-foreground" style={{ fontSize: size * 0.28 }}>
        {score}
      </span>
    </div>
  );
}
