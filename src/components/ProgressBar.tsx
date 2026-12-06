// src/components/ProgressBar.tsx
interface ProgressBarProps {
  value: number; // 0–100
  label: string;
}

function ProgressBar({ value, label }: ProgressBarProps) {
  const safe = Math.min(100, Math.max(0, value));
  return (
    <div
      className="h-2 w-full overflow-hidden rounded-full bg-surface-high"
      role="progressbar"
      aria-label={label}
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-linear-to-r from-primary to-secondary transition-[width] duration-500"
        style={{ width: `${safe}%` }}
      />
    </div>
  );
}
export default ProgressBar;
