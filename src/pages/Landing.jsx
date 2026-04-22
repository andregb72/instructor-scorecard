import { ArrowRight, ClipboardList, Globe2, GraduationCap, Handshake, PlaneTakeoff, RefreshCw, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import DarkModeToggle from '../components/DarkModeToggle.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { GbShieldMark, KangarooMark, MapOutlineMark } from '../components/BrandIllustrations.jsx'

const areas = [
  { icon: GraduationCap, title: 'Credenciais Técnicas GB', points: '25 pts' },
  { icon: Globe2, title: 'Inglês e Comunicação', points: '20 pts' },
  { icon: PlaneTakeoff, title: 'Visto e Realocação', points: '20 pts' },
  { icon: RefreshCw, title: 'Versatilidade de Funções', points: '15 pts' },
  { icon: Handshake, title: 'Fit Cultural', points: '10 pts' },
  { icon: ClipboardList, title: 'Referências', points: '10 pts' },
]

export default function Landing() {
  return (
    <main className="hero-grid min-h-screen overflow-hidden px-4 py-4 text-gb-navy dark:text-white md:px-8">
      <section className="mx-auto flex min-h-[92vh] w-full max-w-7xl flex-col">
        <div className="flex justify-end">
          <DarkModeToggle />
        </div>

        <div className="grid flex-1 items-center gap-10 py-10 md:grid-cols-[1.15fr_0.85fr] md:py-16">
          <div className="relative">
            <div className="fade-up" style={{ animationDelay: '0.05s' }}>
              <span className="font-body-strong inline-flex rounded-full border border-gb-red/20 bg-gb-red/8 px-4 py-2 text-sm uppercase tracking-[0.16em] text-gb-red">
                Avaliação oficial GB Oceania
              </span>
            </div>
            <h1 className="font-display fade-up mt-6 max-w-4xl text-5xl leading-[0.95] md:text-7xl" style={{ animationDelay: '0.15s' }}>
              Você está pronto para ensinar BJJ na Austrália?
            </h1>
            <p className="fade-up mt-6 max-w-2xl text-xl leading-relaxed text-gb-slate dark:text-white/76" style={{ animationDelay: '0.25s' }}>
              Descubra seu nível de prontidão em menos de 10 minutos. Avaliação oficial para candidatos instrutores Gracie Barra.
            </p>

            <div className="fade-up mt-8 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '0.35s' }}>
              <Link to="/avaliacao">
                <Button className="w-full sm:w-auto">
                  Iniciar Avaliação
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/retomar">
                <Button variant="secondary" className="w-full sm:w-auto">
                  Já tenho um código de referência
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative fade-up" style={{ animationDelay: '0.22s' }}>
            <Card className="relative overflow-hidden p-6 md:p-8">
              <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-gb-red/10 blur-2xl" />
              <div className="absolute -bottom-8 left-6 h-40 w-40 rounded-full bg-gb-navy/10 blur-3xl dark:bg-white/10" />
              <div className="relative grid gap-6">
                <div className="flex items-center justify-between">
                  <GbShieldMark className="h-36 w-28 text-gb-red" />
                  <MapOutlineMark className="h-28 w-36 text-gb-navy dark:text-white/85" />
                </div>
                <div className="rounded-[28px] bg-gb-navy p-5 text-white">
                  <p className="font-display text-2xl">Prontidão para realocação</p>
                  <p className="mt-2 text-white/72">Veja seu score final, principais gargalos e próximos passos acionáveis.</p>
                </div>
                <KangarooMark className="h-28 w-full text-gb-red" />
              </div>
            </Card>
          </div>
        </div>

        <div className="grid gap-4 pb-10 md:grid-cols-3">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <Card key={area.title} className="fade-up p-5" style={{ animationDelay: `${0.45 + index * 0.06}s` }}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-4 inline-flex rounded-2xl bg-gb-red/10 p-3 text-gb-red dark:bg-white/8 dark:text-white">
                      <Icon size={24} />
                    </div>
                    <h2 className="font-display text-2xl">{area.title}</h2>
                  </div>
                  <span className="font-display text-2xl text-gb-red">{area.points}</span>
                </div>
              </Card>
            )
          })}
        </div>

        <footer className="mt-auto flex flex-col items-center justify-between gap-4 border-t border-gb-mid/80 py-6 text-sm text-gb-slate dark:border-white/10 dark:text-white/60 md:flex-row">
          <div className="flex items-center gap-3">
            <ShieldCheck size={16} />
            <span>Desenvolvido para candidatos Gracie Barra Oceania</span>
          </div>
          <div className="flex items-center gap-3">
            <GbShieldMark className="h-8 w-6 text-gb-red" />
            <span>{new Date().getFullYear()}</span>
          </div>
        </footer>
      </section>
    </main>
  )
}
