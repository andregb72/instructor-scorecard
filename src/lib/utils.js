import { nanoid } from 'nanoid'

export const generateReferenceCode = () => {
  const year = new Date().getFullYear()
  const id = nanoid(5).toUpperCase()
  return `GB-${year}-${id}`
}

export const formatDate = (date) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))

export const formatDateTime = (date) =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export const bandConfig = {
  priority: {
    label: 'Candidato Prioritário ⭐',
    color: 'var(--gb-success)',
    bg: 'rgba(31, 157, 85, 0.14)',
  },
  approved: {
    label: 'Aprovado — Base de Dados',
    color: 'var(--gb-blue)',
    bg: 'rgba(43, 108, 176, 0.14)',
  },
  hold: {
    label: 'Em Desenvolvimento',
    color: 'var(--gb-amber)',
    bg: 'rgba(214, 158, 46, 0.18)',
  },
  not_suitable: {
    label: 'Retornar em 12–18 Meses',
    color: 'var(--gb-red)',
    bg: 'rgba(229, 62, 62, 0.14)',
  },
}

export const sectionMeta = [
  { id: 's1', label: 'Credenciais Técnicas GB', max: 25, short: 'Técnico' },
  { id: 's2', label: 'Inglês e Comunicação', max: 20, short: 'Inglês' },
  { id: 's3', label: 'Visto e Realocação', max: 20, short: 'Visto' },
  { id: 's4', label: 'Versatilidade de Funções', max: 15, short: 'Versatilidade' },
  { id: 's5', label: 'Fit Cultural', max: 10, short: 'Cultura' },
  { id: 's6', label: 'Referências', max: 10, short: 'Referências' },
]

export const getBandSummary = (band) => {
  const summaries = {
    priority:
      'Seu perfil está fortemente alinhado com o padrão esperado para instrutores GB na Austrália.',
    approved:
      'Você já apresenta uma base competitiva e entra na base de candidatos qualificados da GB Austrália.',
    hold:
      'Seu perfil é promissor, mas ainda existem pontos práticos que precisam amadurecer antes do avanço.',
    not_suitable:
      'Seu resultado indica um roadmap claro de desenvolvimento antes de uma candidatura forte à GB Austrália.',
  }

  return summaries[band] || summaries.not_suitable
}

export const getBandActions = (band) => {
  const map = {
    priority: [
      'Atualize seu currículo em inglês com foco em ensino, liderança e métricas de retenção.',
      'Grave um vídeo curto de aula demonstrando clareza, energia e correção técnica.',
      'Solicite uma carta formal de endosso do seu Professor ou Master GB.',
      'Mantenha seu código de referência salvo para próximas etapas com a equipe.',
    ],
    approved: [
      'Fortaleça as áreas abaixo do ideal nos próximos 3 a 6 meses.',
      'Organize documentação de visto, currículo em inglês e referências formais.',
      'Busque mais consistência em aulas infantis, onboarding e relacionamento com alunos.',
      'Refaça a avaliação após consolidar esses avanços.',
    ],
    hold: [
      'Trate primeiro o obstáculo mais urgente indicado nas recomendações.',
      'Mantenha prática semanal de inglês profissional e comunicação de aula.',
      'Avance em ICP, documentação e versatilidade operacional dentro da academia.',
      'Reavalie quando houver progresso concreto e documentado.',
    ],
    not_suitable: [
      'Escolha 2 ou 3 prioridades e trabalhe nelas com disciplina pelos próximos 12 a 18 meses.',
      'Documente experiência de ensino, feedbacks e participação em rotinas de academia.',
      'Fortaleça inglês, vínculo GB e preparação migratória antes de reaplicar.',
      'Retorne com evolução registrada para uma nova leitura do seu perfil.',
    ],
  }

  return map[band] || map.not_suitable
}
