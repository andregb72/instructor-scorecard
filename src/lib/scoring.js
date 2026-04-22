const BELT_SCORES = { white: 0, blue: 3, purple: 5, brown: 8, black: 10 }
const EXPERIENCE_SCORES = { never: 0, under1: 2, one_two: 4, three_five: 7, over5: 10 }
const AFFILIATION_SCORES = { none: 0, student: 2, instructor: 4, school_owner: 5 }
const ICP_SCORES = { no: 0, in_progress: 2, yes_l1: 3, yes_l2: 4, yes_l3: 5 }
const ENGLISH_SCORES = { none: 0, basic: 3, conversational: 7, fluent: 10 }
const TEACH_ENGLISH_SCORES = { no: 0, partial: 3, yes_effort: 6, yes_natural: 10 }
const COMM_PREF_SCORES = { portuguese_only: 0, prefer_pt: 2, indifferent: 5, prefer_en: 5 }
const VISA_SCORES = { no_idea: 0, researching: 3, student_wh: 6, work_visa: 10, already_au: 10 }
const TIMELINE_SCORES = { cannot_12m: 0, six_twelve: 3, three_six: 6, one_three: 8, already_au: 10 }
const GEO_SCORES = { no_flex: 0, some_flex: 2, two_three_cities: 4, any_state: 5 }
const DOCS_SCORES = { none: 0, passport_only: 1, passport_cv: 3, full_package: 5 }
const ROLE_SCORES = { never: 0, with_help: 1, do_well: 2, excellent: 3 }
const HIERARCHY_SCORES = { own_style: 0, follow_reservations: 2, follow_protocols: 4, ambassador: 5 }
const RELATIONSHIP_SCORES = { reserved: 0, effort_needed: 1, natural: 2 }
const ENDORSEMENT_SCORES = { none: 0, informal: 3, formal_professor: 7, formal_master: 10 }
const REFERENCE_SCORES = { none: 0, personal: 1, training_peers: 3, professors_managers: 5 }
const CONFLICT_HISTORY_SCORES = { significant: -5, minor_resolved: 0, clean: 2 }

const normalise = (raw, maxRaw, maxScore) => Math.round((raw / maxRaw) * maxScore)

export function calculateScores(answers = {}) {
  const q1 = BELT_SCORES[answers.Q1_belt] ?? 0
  const q2 = EXPERIENCE_SCORES[answers.Q2_experience] ?? 0
  const q3 = AFFILIATION_SCORES[answers.Q3_affiliation] ?? 0
  const q4 = ICP_SCORES[answers.Q4_icp] ?? 0
  const s1 = normalise(q1 + q2 + q3 + q4, 30, 25)

  const q5 = ENGLISH_SCORES[answers.Q5_english_level] ?? 0
  const q6 = TEACH_ENGLISH_SCORES[answers.Q6_teach_english] ?? 0
  const q7 = COMM_PREF_SCORES[answers.Q7_communication_pref] ?? 0
  const s2 = normalise(q5 + q6 + q7, 25, 20)

  const q8 = VISA_SCORES[answers.Q8_visa] ?? 0
  const q9 = TIMELINE_SCORES[answers.Q9_timeline] ?? 0
  const q10 = GEO_SCORES[answers.Q10_geo_flex] ?? 0
  const q11 = DOCS_SCORES[answers.Q11_docs] ?? 0
  const s3 = normalise(q8 + q9 + q10 + q11, 30, 20)

  const q12 = ROLE_SCORES[answers.Q12_kids] ?? 0
  const q13 = ROLE_SCORES[answers.Q13_beginners] ?? 0
  const q14 = ROLE_SCORES[answers.Q14_onboarding] ?? 0
  const q15 = ROLE_SCORES[answers.Q15_front_desk] ?? 0
  const s4 = normalise(q12 + q13 + q14 + q15, 12, 15)

  const q16 = HIERARCHY_SCORES[answers.Q16_hierarchy] ?? 0
  const values17 = Array.isArray(answers.Q17_humility) ? answers.Q17_humility : []
  const hasQ17Conflict = values17.includes('had_conflicts')
  const q17 = hasQ17Conflict ? 0 : Math.min(3, values17.length)
  const q18 = RELATIONSHIP_SCORES[answers.Q18_relationships] ?? 0
  const s5 = q16 + q17 + q18

  const q19 = ENDORSEMENT_SCORES[answers.Q19_endorsement] ?? 0
  const q20 = REFERENCE_SCORES[answers.Q20_reference_quality] ?? 0
  const q21 = CONFLICT_HISTORY_SCORES[answers.Q21_conflict_history] ?? 0
  const rawS6 = Math.max(0, Math.min(15, q19 + q20 + q21))
  const s6 = normalise(rawS6, 15, 10)

  const total = s1 + s2 + s3 + s4 + s5 + s6

  let band = 'not_suitable'
  if (total >= 85) band = 'priority'
  else if (total >= 70) band = 'approved'
  else if (total >= 55) band = 'hold'

  const flags = {
    english_critical: s2 < 8,
    visa_urgent: s3 < 8,
    low_belt: q1 < 5,
    no_gb_affiliation: answers.Q3_affiliation === 'none',
    no_icp: answers.Q4_icp === 'no',
    low_experience: q2 < 4,
    low_versatility: s4 < 7,
    no_endorsement: answers.Q19_endorsement === 'none',
    conflicts: hasQ17Conflict || answers.Q21_conflict_history === 'significant',
    geo_inflexible: answers.Q10_geo_flex === 'no_flex',
    conflict_history: answers.Q21_conflict_history === 'significant',
  }

  return {
    sections: { s1, s2, s3, s4, s5, s6 },
    total,
    band,
    flags,
  }
}

export default calculateScores
