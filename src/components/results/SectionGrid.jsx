import Card from '../ui/Card.jsx'
import { sectionMeta } from '../../lib/utils.js'

function getColor(score, max) {
  const pct = (score / max) * 100
  if (pct >= 70) return 'var(--gb-success)'
  if (pct >= 50) return 'var(--gb-amber)'
  return 'var(--gb-red)'
}

export default function SectionGrid({ scores }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {sectionMeta.map((section) => {
        const value = scores?.[section.id] ?? 0
        const color = getColor(value, section.max)
        const pct = `${(value / section.max) * 100}%`

        return (
          <Card key={section.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-xl text-gb-navy dark:text-white">{section.short}</p>
                <p className="mt-1 text-sm text-gb-slate dark:text-white/70">{section.label}</p>
              </div>
              <span className="font-display text-3xl text-gb-navy dark:text-white">
                {value}/{section.max}
              </span>
            </div>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-gb-mid/70 dark:bg-white/10">
              <div className="progress-animate h-full rounded-full" style={{ width: pct, background: color }} />
            </div>
          </Card>
        )
      })}
    </div>
  )
}
