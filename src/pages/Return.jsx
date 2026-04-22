import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import { getAssessmentForReturn } from '../lib/supabase.js'
import { useAssessment } from '../context/AssessmentContext.jsx'

export default function ReturnPage() {
  const navigate = useNavigate()
  const { loadExistingAssessment } = useAssessment()
  const [referenceCode, setReferenceCode] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const assessment = await getAssessmentForReturn(referenceCode, email)
      loadExistingAssessment(assessment)
      navigate('/avaliacao', { state: { prefilled: true } })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <Card className="w-full max-w-2xl p-6 md:p-8">
        <p className="font-body-strong text-sm uppercase tracking-[0.16em] text-gb-red">Retomar avaliação</p>
        <h1 className="font-display mt-4 text-4xl text-gb-navy dark:text-white md:text-5xl">Já tem um código de referência?</h1>
        <p className="mt-4 text-lg leading-relaxed text-gb-slate dark:text-white/76">
          Informe seus dados para carregar sua avaliação mais recente e continuar com respostas pré-preenchidas.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
          <label className="grid gap-2">
            <span className="font-body-strong text-sm text-gb-slate dark:text-white/70">Código de referência</span>
            <input
              value={referenceCode}
              onChange={(event) => setReferenceCode(event.target.value.toUpperCase())}
              placeholder="GB-2026-XXXXX"
              className="min-h-12 rounded-2xl border border-gb-mid bg-white px-4 text-lg uppercase outline-none focus:border-gb-red dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>

          <label className="grid gap-2">
            <span className="font-body-strong text-sm text-gb-slate dark:text-white/70">Email cadastrado</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-h-12 rounded-2xl border border-gb-mid bg-white px-4 text-lg outline-none focus:border-gb-red dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>

          {error ? <p className="text-sm text-gb-danger">{error}</p> : null}

          <div className="mt-2">
            <Button type="submit" loading={loading}>
              Carregar minha avaliação
            </Button>
          </div>
        </form>
      </Card>
    </main>
  )
}
