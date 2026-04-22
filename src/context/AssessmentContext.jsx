import { createContext, useContext, useMemo, useState } from 'react'
import { generateReferenceCode } from '../lib/utils.js'

const STORAGE_KEY = 'gb-scorecard-draft'
const AssessmentContext = createContext(null)

const emptyCandidate = {
  candidate_name: '',
  candidate_email: '',
  consent: false,
}

export function AssessmentProvider({ children }) {
  const [candidate, setCandidate] = useState(emptyCandidate)
  const [answers, setAnswers] = useState({})
  const [step, setStep] = useState(0)
  const [referenceCode, setReferenceCode] = useState('')
  const [loadedAssessment, setLoadedAssessment] = useState(null)

  const updateCandidate = (field, value) => {
    setCandidate((current) => ({ ...current, [field]: value }))
  }

  const updateAnswer = (questionId, value) => {
    setAnswers((current) => ({ ...current, [questionId]: value }))
  }

  const hydrateDraft = () => {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    if (!saved) return false

    try {
      const parsed = JSON.parse(saved)
      setCandidate(parsed.candidate || emptyCandidate)
      setAnswers(parsed.answers || {})
      setStep(parsed.step || 0)
      setReferenceCode(parsed.referenceCode || '')
      return true
    } catch {
      sessionStorage.removeItem(STORAGE_KEY)
      return false
    }
  }

  const persistDraft = (nextStep = step) => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        candidate,
        answers,
        step: nextStep,
        referenceCode,
      }),
    )
  }

  const resetAssessment = () => {
    setCandidate(emptyCandidate)
    setAnswers({})
    setStep(0)
    setReferenceCode('')
    setLoadedAssessment(null)
    sessionStorage.removeItem(STORAGE_KEY)
  }

  const prepareReferenceCode = () => {
    if (referenceCode) return referenceCode
    const next = generateReferenceCode()
    setReferenceCode(next)
    return next
  }

  const loadExistingAssessment = (assessment) => {
    setLoadedAssessment(assessment)
    setCandidate({
      candidate_name: assessment.candidate_name || '',
      candidate_email: assessment.candidate_email || '',
      consent: true,
    })
    setAnswers(assessment.answers || {})
    setReferenceCode(assessment.reference_code || generateReferenceCode())
    setStep(0)
  }

  const value = useMemo(
    () => ({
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
      resetAssessment,
      prepareReferenceCode,
      loadExistingAssessment,
    }),
    [answers, candidate, loadedAssessment, referenceCode, step],
  )

  return <AssessmentContext.Provider value={value}>{children}</AssessmentContext.Provider>
}

export function useAssessment() {
  const context = useContext(AssessmentContext)
  if (!context) {
    throw new Error('useAssessment deve ser usado dentro de AssessmentProvider')
  }

  return context
}
