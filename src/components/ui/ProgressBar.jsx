export default function ProgressBar({ value, max = 100, className = '' }) {
  const width = `${Math.max(0, Math.min(100, (value / max) * 100))}%`

  return (
    <div className={`h-3 w-full overflow-hidden rounded-full bg-gb-mid/70 dark:bg-white/10 ${className}`}>
      <div
        className="progress-animate h-full rounded-full bg-gradient-to-r from-gb-red to-gb-gold"
        style={{ width }}
      />
    </div>
  )
}
