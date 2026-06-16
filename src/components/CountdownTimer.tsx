const SIZE = 48;
const STROKE = 4;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Props = {
  timeLeft: number;
  total: number;
  formatted: string;
};

const CountdownTimer = ({ timeLeft, total, formatted }: Props) => {
  const ratio = total > 0 ? timeLeft / total : 0;
  const offset = CIRCUMFERENCE * (1 - ratio);
  const isWarning = ratio <= 0.33;
  const isCritical = ratio <= 0.15;

  const color = isCritical ? "#ef4444" : isWarning ? "#f97316" : "#10b981";

  return (
    <div className={`relative inline-flex items-center justify-center ${isCritical ? "animate-pulse" : ""}`}>
      <svg width={SIZE} height={SIZE} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth={STROKE}
          className="text-muted/30"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.9s linear, stroke 0.3s" }}
        />
      </svg>
      <span
        className="absolute text-[11px] font-semibold tabular-nums"
        style={{ color }}
      >
        {formatted}
      </span>
    </div>
  );
};

export default CountdownTimer;
