import { forwardRef } from 'react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'
import { formatDate, getBandActions, getBandSummary, sectionMeta } from '../lib/utils.js'
import { GbShieldMark, KangarooMark } from './BrandIllustrations.jsx'

const pageStyle = {
  width: '794px',
  minHeight: '1123px',
  padding: '56px',
  background: '#ffffff',
  color: '#0A1628',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  fontFamily: 'AdihausDIN, sans-serif',
}

function Page({ children, style = {} }) {
  return <div style={{ ...pageStyle, ...style }}>{children}</div>
}

const PdfReport = forwardRef(function PdfReport({ assessment, outcomes }, ref) {
  const { candidate_name, reference_code, total_score, band, section_scores } = assessment
  const bandSummary = getBandSummary(band)
  const actions = getBandActions(band)

  return (
    <div
      ref={ref}
      style={{ position: 'absolute', left: '-9999px', top: 0, width: '794px', opacity: 0, pointerEvents: 'none' }}
    >
      <Page style={{ background: '#0A1628', color: '#FFFFFF', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <GbShieldMark className="h-52 w-44" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: '42px', margin: '0 0 16px', fontWeight: 700, color: '#FFFFFF' }}>RELATÓRIO DE AVALIAÇÃO</h1>
          <p style={{ fontSize: '22px', margin: 0, color: 'rgba(255,255,255,0.85)' }}>Candidato Instrutor — GB Austrália</p>
          <p style={{ fontSize: '34px', margin: '30px 0 0', color: '#C8102E', fontWeight: 700 }}>{candidate_name}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', color: 'rgba(255,255,255,0.75)' }}>
          <span>{formatDate(new Date())}</span>
          <span>{reference_code}</span>
        </div>
        <div style={{ position: 'absolute', right: '26px', bottom: '30px', opacity: 0.1 }}>
          <KangarooMark className="h-40 w-56" />
        </div>
      </Page>

      <Page>
        <h2 style={{ fontSize: '34px', margin: 0, color: '#C8102E' }}>Resultado Geral</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ fontSize: '88px', fontWeight: 700, color: '#C8102E', lineHeight: 1 }}>{total_score}</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>{bandSummary}</div>
        </div>
        <div style={{ display: 'grid', gap: '16px' }}>
          {sectionMeta.map((section) => {
            const score = section_scores?.[section.id] ?? 0
            const width = `${(score / section.max) * 100}%`
            const color = score / section.max >= 0.7 ? '#1F9D55' : score / section.max >= 0.5 ? '#D69E2E' : '#C8102E'

            return (
              <div key={section.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px', fontSize: '18px' }}>
                  <span>{section.label}</span>
                  <strong>
                    {score}/{section.max}
                  </strong>
                </div>
                <div style={{ background: '#E2E5EA', height: '12px', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width, background: color, height: '100%' }} />
                </div>
              </div>
            )
          })}
        </div>
      </Page>

      <Page>
        <h2 style={{ fontSize: '34px', margin: 0, color: '#C8102E' }}>Recomendações</h2>
        <div style={{ display: 'grid', gap: '18px' }}>
          {outcomes.map((outcome) => (
            <div key={outcome.id} style={{ borderLeft: '6px solid #C8102E', paddingLeft: '18px' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: '24px' }}>{outcome.title}</h3>
              <p style={{ margin: 0, fontSize: '18px', lineHeight: 1.5 }}>{outcome.body}</p>
            </div>
          ))}
        </div>
      </Page>

      <Page>
        <h2 style={{ fontSize: '34px', margin: 0, color: '#C8102E' }}>Próximos Passos</h2>
        <ul style={{ margin: 0, paddingLeft: '22px', display: 'grid', gap: '18px', fontSize: '20px', lineHeight: 1.5 }}>
          {actions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid #E2E5EA', fontSize: '14px', color: '#4A5568' }}>
          <div>{reference_code}</div>
          <div>Gerado por GB Australia Instructor Assessment System</div>
          <div>score.graciebarra.com.au</div>
        </div>
      </Page>
    </div>
  )
})

export async function generatePdfFromElement(element, filename) {
  const pages = Array.from(element.children)
  const pdf = new jsPDF('p', 'pt', 'a4')

  for (const [index, page] of pages.entries()) {
    const canvas = await html2canvas(page, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    })
    const imgData = canvas.toDataURL('image/png')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    if (index > 0) pdf.addPage()
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
  }

  if (filename) {
    pdf.save(filename)
  }

  return {
    blob: pdf.output('blob'),
    base64: pdf.output('datauristring').split(',')[1],
  }
}

export default PdfReport
