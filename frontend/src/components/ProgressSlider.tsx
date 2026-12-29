type Props = { progress: number; onChange: (progress: number) => void };

export function ProgressSlider({ progress, onChange }: Props) {
  return (
    <div className="mt-3 flex items-center gap-3">
      <input
        type="range"
        aria-label="Progress"
        aria-valuetext={`${progress}%`}
        min={0}
        max={100}
        step={10}
        value={progress}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        style={{
          backgroundImage: `linear-gradient(to right, var(--color-primary) ${progress}%, transparent ${progress}%)`,
        }}
        className="progress-slider min-w-0 flex-1"
      />
      <span className="w-9 text-right text-xs font-medium text-navy/70 tabular-nums">
        {progress}%
      </span>
    </div>
  );
}
