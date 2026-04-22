import Card from '../ui/Card.jsx'
import ProgressBar from '../ui/ProgressBar.jsx'
import { AirplaneMark, BeltMark, CrestOutlineMark, GbShieldMark, KangarooMark, MapOutlineMark } from '../BrandIllustrations.jsx'

const icons = {
  belt: BeltMark,
  speech: CrestOutlineMark,
  travel: AirplaneMark,
  roles: KangarooMark,
  culture: MapOutlineMark,
  references: GbShieldMark,
}

export default function SectionHeader({ section, index, progress }) {
  const Icon = icons[section.icon] || GbShieldMark

  return (
    <div className="sticky top-0 z-20 mb-6 space-y-4 bg-transparent pt-4 backdrop-blur">
      <Card className="p-4 md:p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <GbShieldMark className="h-12 w-10 shrink-0 text-gb-red" />
            <div className="min-w-0">
              <p className="font-body text-sm text-gb-slate dark:text-white/70">Seção {index} de 6</p>
              <h2 className="font-display text-2xl text-gb-navy dark:text-white">{section.title}</h2>
            </div>
          </div>
          <div className="flex-1">
            <div className="mb-2 flex items-center justify-between text-sm text-gb-slate dark:text-white/70">
              <span>Progresso geral</span>
              <span>{section.maxPoints} pts máximos</span>
            </div>
            <ProgressBar value={progress} />
          </div>
        </div>
      </Card>

      <Card className="grid gap-4 p-5 md:grid-cols-[120px_1fr] md:p-7">
        <div className="flex items-center justify-center rounded-[24px] bg-gb-red/8 p-4 text-gb-red dark:bg-white/6 dark:text-white">
          <Icon className="h-24 w-24" />
        </div>
        <div>
          <p className="font-body-strong mb-2 text-sm uppercase tracking-[0.18em] text-gb-red">Área de prontidão</p>
          <h3 className="font-display text-3xl text-gb-navy dark:text-white">{section.title}</h3>
          <p className="mt-3 text-lg leading-relaxed text-gb-slate dark:text-white/76">{section.description}</p>
        </div>
      </Card>
    </div>
  )
}
