import Card from '../ui/Card.jsx'

const accentByPriority = {
  100: 'var(--gb-red)',
  98: 'var(--gb-red)',
  96: 'var(--gb-amber)',
  75: 'var(--gb-success)',
}

export default function OutcomeCard({ outcome }) {
  const accent = accentByPriority[outcome.priority] || 'var(--gb-blue)'

  return (
    <Card className="border-l-4 p-5 md:p-6" style={{ borderLeftColor: accent }}>
      <h3 className="font-display text-2xl text-gb-navy dark:text-white">{outcome.title}</h3>
      <p className="mt-3 text-lg leading-relaxed text-gb-slate dark:text-white/76">{outcome.body}</p>
    </Card>
  )
}
