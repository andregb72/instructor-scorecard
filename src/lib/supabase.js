import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

function ensureClient() {
  if (!supabase) {
    throw new Error('As variáveis do Supabase ainda não foram configuradas.')
  }

  return supabase
}

function friendlyError(message) {
  return new Error(message)
}

export async function saveAssessment(payload) {
  try {
    const client = ensureClient()
    const { data, error } = await client.from('assessments').insert(payload).select().single()
    if (error) {
      const isDuplicateReference =
        error.code === '23505' || String(error.message || '').toLowerCase().includes('reference_code')

      if (!isDuplicateReference) {
        throw error
      }

      const { data: updated, error: updateError } = await client
        .from('assessments')
        .update({ ...payload, updated_at: new Date().toISOString() })
        .eq('reference_code', payload.reference_code)
        .select()
        .single()

      if (updateError) throw updateError
      return updated
    }

    return data
  } catch {
    throw friendlyError('Não foi possível salvar sua avaliação agora. Tente novamente em instantes.')
  }
}

export async function getAssessmentByReference(referenceCode) {
  try {
    const client = ensureClient()
    const { data, error } = await client
      .from('assessments')
      .select('*')
      .eq('reference_code', referenceCode)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (error) throw error
    if (!data) throw new Error('not_found')
    return data
  } catch {
    throw friendlyError('Não encontramos uma avaliação com esse código de referência.')
  }
}

export async function getAssessmentForReturn(reference_code, email) {
  try {
    const client = ensureClient()
    const { data, error } = await client.functions.invoke('get-assessment', {
      body: { reference_code, email },
    })

    if (error || !data) throw error || new Error('not_found')
    return data
  } catch {
    throw friendlyError('Não foi possível validar seus dados. Confira o código e o email cadastrados.')
  }
}

export async function sendAssessmentEmail(payload) {
  try {
    const client = ensureClient()
    const { data, error } = await client.functions.invoke('send-assessment-email', {
      body: payload,
    })
    if (error) throw error
    return data
  } catch {
    throw friendlyError('Sua avaliação foi salva, mas não conseguimos enviar o email agora.')
  }
}

export { supabase }
