import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Download, Mail, RefreshCw } from 'lucide-react'
import PdfReport, { generatePdfFromElement } from '../components/PdfReport.jsx'
import ScoreReveal from '../components/results/ScoreReveal.jsx'
import OutcomeCard from '../components/results/OutcomeCard.jsx'
import SectionGrid from '../components/results/SectionGrid.jsx'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import { getAssessmentByReference, sendAssessmentEmail } from '../lib/supabase.js'
import { getOutcomes } from '../lib/outcomes.js'

export default function Results() {
  const { refCode } = useParams()
  const location = useLocation()
  const pdfRef = useRef(null)
  const [assessment, setAssessment] = useState(location.state?.assessment || null)
  const [outcomes, setOutcomes] = useState(location.state?.outcomes || [])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(!location.state?.assessment)
  const [busyAction, setBusyAction] = useState('')

  useEffect(() => {
    if (assessment) return

    const load = async () => {
      try {
        const data = await getAssessmentByReference(refCode)
        setAssessment(data)
        setOutcomes(
          getOutcomes(
            { ...data.section_scores, total: data.total_score, band: data.band },
            data.flags || {},
            data.answers || {},
          ),
        )
      } catch (loadError) {
        setError(loadError.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [assessment, refCode])

  const pdfAssessment = useMemo(() => {
    if (!assessment) return null
    return assessment
  }, [assessment])

  const handleDownload = async () => {
    if (!pdfRef.current || !assessment) return
    setBusyAction('pdf')
    await generatePdfFromElement(pdfRef.current, `${assessment.reference_code}.pdf`)
    setBusyAction('')
  }

  const handleEmail = async () => {
    if (!pdfRef.current || !assessment) return
    setBusyAction('email')
    setError('')

    try {
      const pdf = await generatePdfFromElement(pdfRef.current)
      await sendAssessmentEmail({
        candidate_name: assessment.candidate_name,
        candidate_email: assessment.candidate_email,
        reference_code: assessment.reference_code,
        section_scores: assessment.section_scores,
        total_score: assessment.total_score,
        band: assessment.band,
        flags: assessment.flags,
        outcomes,
        pdf_base64: pdf.base64,
      })
    } catch (emailError) {
      setError(emailError.message)
    } finally {
      setBusyAction('')
    }
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="spinner text-gb-red" />
      </main>
    )
  }

  if (!assessment) {
    return (
      <main className="px-4 py-20">
        <Card className="mx-auto max-w-2xl p-8 text-center">
          <h1 className="font-display text-4xl text-gb-navy dark:text-white">Resultado não disponível</h1>
          <p className="mt-4 text-gb-slate dark:text-white/76">{error || 'Não encontramos este relatório.'}</p>
          <div className="mt-6">
            <Link to="/retomar">
              <Button>Ir para retomar avaliação</Button>
            </Link>
          </div>
        </Card>
      </main>
    )
  }

  return (
    <main className="px-4 py-6 md:px-8">
      <div className="mx-auto max-w-6xl space-y-6 pb-28">
        <ScoreReveal
          candidateName={assessment.candidate_name}
          referenceCode={assessment.reference_code}
          total={assessment.total_score}
          band={assessment.band}
        />

        <section className="space-y-4">
          <h2 className="font-display text-3xl text-gb-navy dark:text-white">Leitura estratégica do seu perfil</h2>
          <div className="grid gap-4">
            {outcomes.map((outcome) => (
              <OutcomeCard key={outcome.id} outcome={outcome} />
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-3xl text-gb-navy dark:text-white">Quebra por área</h2>
          <SectionGrid scores={assessment.section_scores} />
        </section>

        <Card className="p-6">
          <p className="font-display text-2xl text-gb-navy dark:text-white">Seu código de referência</p>
          <p className="mt-3 text-lg text-gb-slate dark:text-white/76">
            Salve este código para atualizar sua avaliação no futuro e retomar seu histórico com a GB Austrália.
          </p>
          <div className="mt-5 rounded-[24px] bg-gb-navy px-5 py-4 text-center text-3xl text-white">{assessment.reference_code}</div>
        </Card>

        {error ? <p className="text-sm text-gb-danger">{error}</p> : null}
      </div>

      <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-4xl flex-col gap-3 rounded-[28px] border border-white/20 bg-gb-navy/92 p-4 shadow-2xl backdrop-blur md:static md:inset-auto md:mt-6 md:flex-row md:border-0 md:bg-transparent md:p-0 md:shadow-none">
        <Button onClick={handleDownload} loading={busyAction === 'pdf'} className="w-full md:w-auto">
          <Download size={18} />
          Baixar PDF
        </Button>
        <Button variant="secondary" onClick={handleEmail} loading={busyAction === 'email'} className="w-full md:w-auto">
          <Mail size={18} />
          Enviar para meu email
        </Button>
        <Link to="/avaliacao" className="w-full md:w-auto">
          <Button variant="ghost" className="w-full md:w-auto">
            <RefreshCw size={18} />
            Refazer Avaliação
          </Button>
        </Link>
      </div>

      <PdfReport ref={pdfRef} assessment={pdfAssessment} outcomes={outcomes} />
    </main>
  )
}
