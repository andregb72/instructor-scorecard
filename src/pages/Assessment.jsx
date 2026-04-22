import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card.jsx'
import Button from '../components/ui/Button.jsx'
import QuestionCard from '../components/form/QuestionCard.jsx'
import SectionHeader from '../components/form/SectionHeader.jsx'
import StepNav from '../components/form/StepNav.jsx'
import PdfReport, { generatePdfFromElement } from '../components/PdfReport.jsx'
import { sections } from '../lib/questions.js'
import { calculateScores } from '../lib/scoring.js'
import { getOutcomes } from '../lib/outcomes.js'
import { saveAssessment, sendAssessmentEmail } from '../lib/supabase.js'
import { useAssessment } from '../context/AssessmentContext.jsx'

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function Assessment() {
  const navigate = useNavigate()
  const location = useLocation()
  const pdfRef = useRef(null)
  const {
    answers,
    candidate,
    step,
    referenceCode,
    loadedAssessment,
    updateCandidate,
    updateAnswer,
    setStep,
    hydrateDraft,
    persistDraft,
    prepareReferenceCode,
  } = useAssessment()

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pdfPayload, setPdfPayload] = useState(null)

  useEffect(() => {
    if (!location.state?.prefilled) {
      hydrateDraft()
    }
  }, [hydrateDraft, location.state?.prefilled])

  const currentSection = sections[step - 1]
  const progress = step === 0 ? 0 : Math.round((step / sections.length) * 100)

  const pdfAssessment = useMemo(() => {
    if (!pdfPayload) return null

    return {
      candidate_name: candidate.candidate_name,
      reference_code: pdfPayload.referenceCode,
      total_score: pdfPayload.total,
      band: pdfPayload.band,
      section_scores: pdfPayload.sectionScores,
    }
  }, [candidate.candidate_name, pdfPayload])

  const validateCurrentStep = () => {
    if (step === 0) {
      if (!candidate.candidate_name.trim()) return 'Informe seu nome completo.'
      if (!validateEmail(candidate.candidate_email)) return 'Informe um email válido.'
      if (!candidate.consent) return 'Você precisa autorizar o armazenamento e o envio do relatório.'
      return ''
    }

    const missing = currentSection.questions.find((question) => {
      const value = answers[question.id]
      return question.type === 'multi' ? !Array.isArray(value) || value.length === 0 : !value
    })

    return missing ? 'Responda todas as perguntas desta seção para continuar.' : ''
  }

  const handleNext = async () => {
    const validation = validateCurrentStep()
    if (validation) {
      setError(validation)
      return
    }

    setError('')
    const nextStep = step + 1
    persistDraft(nextStep)

    if (step < sections.length) {
      setStep(nextStep)
      return
    }

    setIsSubmitting(true)

    try {
      const nextReferenceCode = prepareReferenceCode()
      const scores = calculateScores(answers)
      const scorePayload = { ...scores.sections, total: scores.total, band: scores.band }
      const outcomes = getOutcomes(scorePayload, scores.flags, answers)
      const reportData = {
        referenceCode: nextReferenceCode,
        total: scores.total,
        band: scores.band,
        sectionScores: scores.sections,
      }

      setPdfPayload(reportData)
      await new Promise((resolve) => requestAnimationFrame(resolve))

      const pdf = await generatePdfFromElement(pdfRef.current, `${nextReferenceCode}.pdf`)

      const saved = await saveAssessment({
        reference_code: nextReferenceCode,
        candidate_name: candidate.candidate_name,
        candidate_email: candidate.candidate_email,
        answers,
        section_scores: scores.sections,
        total_score: scores.total,
        band: scores.band,
        flags: scores.flags,
      })

      try {
        await sendAssessmentEmail({
          candidate_name: candidate.candidate_name,
          candidate_email: candidate.candidate_email,
          reference_code: nextReferenceCode,
          section_scores: scores.sections,
          total_score: scores.total,
          band: scores.band,
          flags: scores.flags,
          outcomes,
          pdf_base64: pdf.base64,
          email_subject: loadedAssessment
            ? `Avaliação Atualizada — ${candidate.candidate_name} | Novo Score: ${scores.total}`
            : undefined,
        })
      } catch {
        // O erro já é amigável em supabase.js; mantemos o fluxo do resultado.
      }

      sessionStorage.removeItem('gb-scorecard-draft')

      navigate(`/resultado/${saved.reference_code || nextReferenceCode}`, {
        state: { assessment: saved, outcomes },
      })
    } catch (submitError) {
      setError(submitError.message || 'Não foi possível concluir sua avaliação agora.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleBack = () => {
    setError('')
    const nextStep = Math.max(0, step - 1)
    setStep(nextStep)
    persistDraft(nextStep)
  }

  return (
    <main className="min-h-screen px-4 py-6 md:px-8">
      <div className="mx-auto max-w-5xl">
        {step === 0 ? (
          <Card className="slide-shell mx-auto mt-8 max-w-3xl p-6 md:p-8">
            <p className="font-body-strong text-sm uppercase tracking-[0.16em] text-gb-red">Dados do candidato</p>
            <h1 className="font-display mt-4 text-4xl text-gb-navy dark:text-white md:text-6xl">Bem-vindo à avaliação de prontidão</h1>
            <p className="mt-4 text-lg leading-relaxed text-gb-slate dark:text-white/76">
              Responda com honestidade. Seu relatório final mostrará pontos fortes, gargalos e próximos passos para sua candidatura à GB Austrália.
            </p>

            <div className="mt-8 grid gap-4">
              <label className="grid gap-2">
                <span className="font-body-strong text-sm text-gb-slate dark:text-white/70">Nome completo</span>
                <input
                  value={candidate.candidate_name}
                  onChange={(event) => updateCandidate('candidate_name', event.target.value)}
                  className="min-h-12 rounded-2xl border border-gb-mid bg-white px-4 text-lg outline-none focus:border-gb-red dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </label>

              <label className="grid gap-2">
                <span className="font-body-strong text-sm text-gb-slate dark:text-white/70">Email</span>
                <input
                  type="email"
                  value={candidate.candidate_email}
                  onChange={(event) => updateCandidate('candidate_email', event.target.value)}
                  className="min-h-12 rounded-2xl border border-gb-mid bg-white px-4 text-lg outline-none focus:border-gb-red dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
              </label>

              <label className="mt-2 flex items-start gap-3 rounded-2xl border border-gb-mid p-4 dark:border-white/10">
                <input
                  type="checkbox"
                  checked={candidate.consent}
                  onChange={(event) => updateCandidate('consent', event.target.checked)}
                  className="mt-1 h-5 w-5 accent-[#C8102E]"
                />
                <span className="text-sm leading-relaxed text-gb-slate dark:text-white/76">
                  Autorizo o armazenamento dos meus dados e o envio do relatório por email.
                </span>
              </label>
            </div>

            {error ? <p className="mt-4 text-sm text-gb-danger">{error}</p> : null}

            <div className="mt-8">
              <Button onClick={handleNext}>Começar Avaliação →</Button>
            </div>
          </Card>
        ) : (
          <div className="slide-shell">
            <SectionHeader section={currentSection} index={step} progress={progress} />
            <div className="space-y-4">
              {currentSection.questions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  value={answers[question.id]}
                  onChange={(value) => updateAnswer(question.id, value)}
                />
              ))}
            </div>

            {error ? <p className="mt-4 text-sm text-gb-danger">{error}</p> : null}

            <div className="mt-6">
              <StepNav
                onBack={handleBack}
                onNext={handleNext}
                nextLoading={isSubmitting}
                nextLabel={step === sections.length ? 'Finalizar Avaliação' : 'Próximo'}
                submit={step === sections.length}
              />
            </div>
          </div>
        )}
      </div>

      {pdfAssessment ? <PdfReport ref={pdfRef} assessment={pdfAssessment} outcomes={getOutcomes({ ...pdfAssessment.section_scores, total: pdfAssessment.total_score, band: pdfAssessment.band }, calculateScores(answers).flags, answers)} /> : null}
    </main>
  )
}
