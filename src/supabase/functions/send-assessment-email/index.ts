import { Resend } from 'npm:resend@4.4.0'
import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const bandLabels = {
  priority: 'Candidato Prioritário',
  approved: 'Aprovado — Base de Dados',
  hold: 'Em Desenvolvimento',
  not_suitable: 'Retornar em 12–18 Meses',
}

function decodeBase64(base64) {
  const binary = atob(base64)
  return Uint8Array.from(binary, (char) => char.charCodeAt(0))
}

function renderOutcomeList(outcomes = []) {
  return outcomes
    .map(
      (item) => `
        <div style="border-left:4px solid #C8102E;padding-left:16px;margin:16px 0;">
          <h3 style="margin:0 0 8px;color:#0A1628;">${item.title}</h3>
          <p style="margin:0;color:#4A5568;line-height:1.6;">${item.body}</p>
        </div>
      `,
    )
    .join('')
}

async function syncToKlaviyo(payload) {
  const apiKey = Deno.env.get('KLAVIYO_PRIVATE_KEY')
  const listId = Deno.env.get('KLAVIYO_LIST_ID')
  if (!apiKey || !listId) return

  const profileResponse = await fetch('https://a.klaviyo.com/api/profiles/', {
    method: 'POST',
    headers: {
      Authorization: `Klaviyo-API-Key ${apiKey}`,
      'Content-Type': 'application/json',
      Revision: '2024-10-15',
    },
    body: JSON.stringify({
      data: {
        type: 'profile',
        attributes: {
          email: payload.candidate_email,
          first_name: payload.candidate_name.split(' ')[0],
          properties: {
            gb_score: payload.total_score,
            gb_band: payload.band,
            gb_reference: payload.reference_code,
            gb_score_technical: payload.section_scores?.s1,
            gb_score_english: payload.section_scores?.s2,
            gb_score_visa: payload.section_scores?.s3,
            gb_score_versatility: payload.section_scores?.s4,
            gb_score_culture: payload.section_scores?.s5,
            gb_score_references: payload.section_scores?.s6,
            gb_assessment_date: new Date().toISOString(),
            gb_flags: JSON.stringify(payload.flags ?? {}),
          },
        },
      },
    }),
  })

  const profileJson = await profileResponse.json()
  const profileId = profileJson?.data?.id
  if (!profileId) {
    throw new Error('Klaviyo não retornou profile id.')
  }

  await fetch(`https://a.klaviyo.com/api/lists/${listId}/relationships/profiles/`, {
    method: 'POST',
    headers: {
      Authorization: `Klaviyo-API-Key ${apiKey}`,
      'Content-Type': 'application/json',
      Revision: '2024-10-15',
    },
    body: JSON.stringify({
      data: [{ type: 'profile', id: profileId }],
    }),
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const payload = await req.json()
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    )
    const resend = new Resend(Deno.env.get('RESEND_API_KEY'))
    const pdfBytes = decodeBase64(payload.pdf_base64)
    const storagePath = `assessment-reports/${payload.reference_code}.pdf`

    const { error: uploadError } = await supabase.storage
      .from('assessment-reports')
      .upload(storagePath, pdfBytes, {
        contentType: 'application/pdf',
        upsert: true,
      })

    if (uploadError) throw uploadError

    const { data: publicData } = supabase.storage.from('assessment-reports').getPublicUrl(storagePath)

    await supabase
      .from('assessments')
      .update({
        pdf_url: publicData.publicUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('reference_code', payload.reference_code)

    const outcomesHtml = renderOutcomeList(payload.outcomes)
    const scoreLabel = bandLabels[payload.band] ?? payload.band
    const candidateSubject =
      payload.email_subject || `Seu Resultado GB Australia | Código: ${payload.reference_code}`

    await resend.emails.send({
      from: 'GB Australia <noreply@graciebarra.com.au>',
      to: payload.candidate_email,
      subject: candidateSubject,
      attachments: [
        {
          filename: `${payload.reference_code}.pdf`,
          content: payload.pdf_base64,
        },
      ],
      html: `
        <div style="background:#F4F5F7;padding:32px;font-family:Arial,sans-serif;">
          <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border-radius:24px;padding:32px;">
            <div style="background:#0A1628;color:#FFFFFF;border-radius:20px;padding:24px;">
              <p style="margin:0 0 8px;font-size:14px;letter-spacing:0.12em;text-transform:uppercase;color:#FFFFFFB3;">GB Australia</p>
              <h1 style="margin:0;font-size:42px;color:#C8102E;">${payload.total_score}</h1>
              <p style="margin:10px 0 0;font-size:20px;">${scoreLabel}</p>
            </div>
            <p style="margin:24px 0 0;color:#4A5568;font-size:18px;">Olá, ${payload.candidate_name}. Seu relatório está pronto.</p>
            ${outcomesHtml}
            <div style="margin-top:24px;padding:20px;border:1px solid #E2E5EA;border-radius:20px;">
              <p style="margin:0 0 8px;color:#4A5568;">Seu código de referência</p>
              <p style="margin:0;font-size:28px;font-weight:700;color:#0A1628;">${payload.reference_code}</p>
              <p style="margin:12px 0 0;color:#4A5568;">Use este código para retomar ou atualizar sua avaliação no futuro.</p>
            </div>
            <div style="margin-top:28px;">
              <a href="https://score.graciebarra.com.au/resultado/${payload.reference_code}" style="display:inline-block;background:#C8102E;color:#FFFFFF;text-decoration:none;padding:14px 24px;border-radius:999px;">Ver resultado completo online</a>
            </div>
          </div>
        </div>
      `,
    })

    const adminEmail = Deno.env.get('RESEND_ADMIN_EMAIL')
    if (adminEmail) {
      const sectionRows = Object.entries(payload.section_scores ?? {})
        .map(([key, value]) => `<tr><td style="padding:8px 12px;border:1px solid #E2E5EA;">${key}</td><td style="padding:8px 12px;border:1px solid #E2E5EA;">${value}</td></tr>`)
        .join('')

      await resend.emails.send({
        from: 'GB Australia <noreply@graciebarra.com.au>',
        to: adminEmail,
        subject: `Nova Candidatura | ${payload.candidate_name} | Score: ${payload.total_score} | ${payload.band}`,
        attachments: [
          {
            filename: `${payload.reference_code}.pdf`,
            content: payload.pdf_base64,
          },
        ],
        html: `
          <div style="font-family:Arial,sans-serif;padding:24px;">
            <h1>Nova candidatura recebida</h1>
            <p><strong>Candidato:</strong> ${payload.candidate_name}</p>
            <p><strong>Email:</strong> ${payload.candidate_email}</p>
            <p><strong>Código:</strong> ${payload.reference_code}</p>
            <p><strong>Score total:</strong> ${payload.total_score}</p>
            <p><strong>Banda:</strong> ${payload.band}</p>
            <table style="border-collapse:collapse;margin-top:16px;">${sectionRows}</table>
            <pre style="background:#F4F5F7;padding:16px;border-radius:16px;white-space:pre-wrap;">${JSON.stringify(payload.flags ?? {}, null, 2)}</pre>
          </div>
        `,
      })
    }

    try {
      await syncToKlaviyo(payload)
      await supabase
        .from('assessments')
        .update({ klaviyo_synced: true, updated_at: new Date().toISOString() })
        .eq('reference_code', payload.reference_code)
    } catch (klaviyoError) {
      console.error('Erro no Klaviyo:', klaviyoError.message)
    }

    return new Response(
      JSON.stringify({ success: true, pdf_url: publicData.publicUrl }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Falha ao enviar emails da avaliação.', details: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  }
})
