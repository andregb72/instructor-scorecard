const OUTCOME_LIBRARY = [
  {
    id: 'english_critical',
    priority: 100,
    when: ({ flags }) => flags.english_critical,
    title: '🗣️ Inglês: Prioridade Máxima',
    body: 'Seu maior obstáculo no momento é o inglês. O mercado australiano exige comunicação profissional fluente — tanto com alunos quanto com a gestão da academia. Recomendamos pelo menos 6 meses de curso intensivo focado em inglês para contextos profissionais e esportivos antes de avançar com a candidatura.',
  },
  {
    id: 'visa_urgent',
    priority: 98,
    when: ({ flags }) => flags.visa_urgent,
    title: '✈️ Visto: Resolva Isso Primeiro',
    body: 'A situação de visto precisa ser endereçada com urgência. Sem um caminho legal claro para trabalhar na Austrália, a candidatura não pode avançar. Consulte um agente de migração registrado (MARA) e explore as opções de visto 482 (patrocínio), 186 (residência) ou Working Holiday (subclasse 417/462) se você ainda tem elegibilidade de idade.',
  },
  {
    id: 'low_belt',
    priority: 96,
    when: ({ flags }) => flags.low_belt,
    title: '🥋 Nível Técnico: Desenvolvimento Necessário',
    body: 'O mercado australiano de BJJ geralmente requer faixa roxa ou superior para posições de instrutor principal. Continue seu desenvolvimento técnico e considere reavaliar sua candidatura em 12–18 meses, quando seu nível estiver mais alinhado com as expectativas das academias GB na Austrália.',
  },
  {
    id: 'no_gb_affiliation',
    priority: 95,
    when: ({ flags }) => flags.no_gb_affiliation,
    title: '🛡️ Filiação GB: Passo Fundamental',
    body: 'Não ter filiação ativa à Gracie Barra é um impeditivo significativo. A GB Austrália contrata exclusivamente instrutores com histórico verificável dentro da organização. Regularize sua filiação ou comece a treinar em uma academia GB afiliada por pelo menos 6 meses antes de se candidatar.',
  },
  {
    id: 'no_icp_low_experience',
    priority: 92,
    when: ({ flags }) => flags.no_icp && flags.low_experience,
    title: '📋 ICP + Experiência: Dois Passos Importantes',
    body: 'A combinação de sem ICP e pouca experiência de ensino documentada coloca esta candidatura abaixo do perfil mínimo. Inicie o Instructor Certification Program o quanto antes e acumule pelo menos 2 anos de ensino regular com registro de turmas e alunos.',
  },
  {
    id: 'low_versatility',
    priority: 90,
    when: ({ flags }) => flags.low_versatility,
    title: '🔄 Versatilidade: Seu Diferencial Competitivo',
    body: 'Academias australianas de BJJ são negócios completos — precisam de instrutores que também saibam trabalhar com crianças, fazer onboarding de iniciantes e apoiar a equipe de recepção e retenção. Desenvolva essas habilidades ativamente; elas são frequentemente o fator decisivo entre dois candidatos tecnicamente equivalentes.',
  },
  {
    id: 'no_endorsement',
    priority: 88,
    when: ({ flags }) => flags.no_endorsement,
    title: '📝 Endosso GB: Essencial para Avançar',
    body: 'A ausência de endosso formal de um Professor ou Master GB é um ponto crítico. Converse com seu Professor sobre a possibilidade de uma carta de recomendação formal endereçada à GB Austrália. Este documento é frequentemente o primeiro item verificado no processo seletivo.',
  },
  {
    id: 'conflicts',
    priority: 87,
    when: ({ flags }) => flags.conflicts,
    title: '🤝 Histórico Profissional: Transparência é Chave',
    body: 'Foram identificados conflitos profissionais anteriores em sua avaliação. Recomendamos abordar esse histórico proativamente em entrevistas — com transparência, contexto e evidência de aprendizado. A GB Austrália valoriza muito a maturidade e a capacidade de resolver conflitos com respeito.',
  },
  {
    id: 'geo_inflexible',
    priority: 84,
    when: ({ flags }) => flags.geo_inflexible,
    title: '📍 Flexibilidade Geográfica: Amplie suas Opções',
    body: 'As vagas abertas na Austrália raramente ficam na cidade da sua preferência. No momento, há academias GB em crescimento em Queensland, Victoria, NSW e ACT. Ampliar sua flexibilidade geográfica aumenta consideravelmente suas chances de receber uma oferta concreta.',
  },
  {
    id: 'strong_technical_weak_soft',
    priority: 83,
    when: ({ scores }) => scores.s1 >= 20 && scores.s5 < 6,
    title: '🥋 BJJ Forte, Soft Skills a Desenvolver',
    body: 'Seu nível técnico de BJJ é excelente — isso é sua base. Mas academias australianas valorizam muito inteligência emocional, humildade e capacidade de construir relacionamentos com alunos. Trabalhe esses aspectos conscientemente; eles são o que diferencia um bom lutador de um excelente professor.',
  },
  {
    id: 'priority_candidate',
    priority: 75,
    when: ({ band }) => band === 'priority',
    title: '🟢 Candidato Prioritário — Próximos Passos',
    body: 'Parabéns! Você é exatamente o perfil que a GB Austrália busca. Para avançar: prepare seu currículo em inglês (máx. 2 páginas), grave um vídeo de aula de 5–10 minutos demonstrando seu estilo de ensino, e solicite a carta formal de endosso do seu Professor. Guarde seu código de referência — nossa equipe pode entrar em contato.',
  },
  {
    id: 'approved_candidate',
    priority: 70,
    when: ({ band }) => band === 'approved',
    title: '🔵 Base de Dados GB Austrália — Você está Dentro',
    body: 'Você tem um perfil sólido e será adicionado à nossa base de candidatos qualificados. Use os próximos 3–6 meses para fortalecer as áreas identificadas abaixo. Quando reavaluado, um score de 85+ te coloca como candidato prioritário para a próxima rodada de contratações.',
  },
  {
    id: 'hold_english_ok_visa_weak',
    priority: 68,
    when: ({ band, flags }) => band === 'hold' && !flags.english_critical && flags.visa_urgent,
    title: '🟡 Perfil Promissor — Visto é o Obstáculo',
    body: 'Você comunica bem e tem bom perfil técnico, mas a situação de visto é um obstáculo prático que precisa ser resolvido antes de qualquer avanço. Resolva isso primeiro — o resto do seu perfil é forte.',
  },
  {
    id: 'hold_visa_ok_english_weak',
    priority: 67,
    when: ({ band, flags }) => band === 'hold' && flags.english_critical && !flags.visa_urgent,
    title: '🟡 Caminho Legal Claro — Inglês é o Foco',
    body: 'Você tem um caminho legal viável para a Austrália, o que é excelente. Agora o foco deve ser exclusivamente o inglês. Com um nível conversacional fluente, seu perfil se torna muito competitivo.',
  },
  {
    id: 'not_suitable_multiple_gaps',
    priority: 60,
    when: ({ band }) => band === 'not_suitable',
    title: '🔴 Plano de Desenvolvimento — 12 a 18 Meses',
    body: 'Existem várias áreas que precisam de desenvolvimento antes desta candidatura avançar. Isso não é um não definitivo — é um roadmap. As áreas prioritárias estão identificadas abaixo. Reavalie em 12–18 meses com as melhorias implementadas; candidatos que retornam com evolução documentada são vistos com muito respeito.',
  },
]

export function getOutcomes(scores = {}, flags = {}, answers = {}) {
  const band = scores.band || answers.band
  const ctx = { scores, flags, answers, band }

  const matches = OUTCOME_LIBRARY.filter((item) => item.when(ctx))
    .sort((a, b) => b.priority - a.priority)
    .filter((item, index, arr) => arr.findIndex((entry) => entry.id === item.id) === index)

  return matches.slice(0, 3)
}

export default getOutcomes
