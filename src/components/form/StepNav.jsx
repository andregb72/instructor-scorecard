import { ArrowLeft, ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'

export default function StepNav({
  onBack,
  onNext,
  backDisabled = false,
  nextLabel = 'Próximo',
  nextLoading = false,
  submit = false,
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:justify-between">
      <Button variant="secondary" onClick={onBack} disabled={backDisabled}>
        <ArrowLeft size={18} />
        Voltar
      </Button>
      <Button onClick={onNext} loading={nextLoading}>
        <span>{nextLabel}</span>
        {!submit ? <ArrowRight size={18} /> : null}
      </Button>
    </div>
  )
}
