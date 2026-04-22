import Card from '../ui/Card.jsx'

function OptionCard({ checked, onClick, label, points, type }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-12 w-full items-center justify-between gap-4 rounded-[22px] border px-4 py-4 text-left transition ${
        checked
          ? 'border-gb-red bg-gb-red/8 shadow-lg dark:bg-white/8'
          : 'border-gb-mid bg-white/70 hover:border-gb-red/50 dark:border-white/10 dark:bg-white/5'
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
            checked ? 'border-gb-red bg-gb-red text-white' : 'border-gb-slate/30'
          }`}
        >
          {type === 'multi' ? (checked ? '✓' : '') : checked ? '•' : ''}
        </span>
        <span className="text-lg leading-snug text-gb-navy dark:text-white">{label}</span>
      </div>
      <span className="font-body-strong shrink-0 text-sm text-gb-red">
        {points >= 0 ? `+${points} pts` : `${points} pts`}
      </span>
    </button>
  )
}

export default function QuestionCard({ question, value, onChange }) {
  const currentValues = Array.isArray(value) ? value : []

  return (
    <Card className="p-5 md:p-7">
      <div className="mb-5">
        <h3 className="text-[18px] leading-snug text-gb-navy dark:text-white md:text-[22px]">{question.label}</h3>
        {question.maxSelectionsHint ? (
          <p className="mt-2 text-sm text-gb-slate dark:text-white/70">{question.maxSelectionsHint}</p>
        ) : null}
      </div>

      <div className="space-y-3">
        {question.options.map((option) => {
          const checked = question.type === 'multi' ? currentValues.includes(option.value) : value === option.value

          const handleClick = () => {
            if (question.type === 'multi') {
              const next = checked
                ? currentValues.filter((item) => item !== option.value)
                : [...currentValues, option.value]
              onChange(next)
              return
            }

            onChange(option.value)
          }

          return (
            <OptionCard
              key={option.value}
              checked={checked}
              onClick={handleClick}
              label={option.label}
              points={option.points}
              type={question.type}
            />
          )
        })}
      </div>
    </Card>
  )
}
