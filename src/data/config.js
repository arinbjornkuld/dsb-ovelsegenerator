export const ANTALL_OPTIONS = [
  { value: '1', label: '1 person' },
  { value: '2', label: '2 personer' },
  { value: 'gruppe', label: 'Gruppe' },
]

export const VARIGHET_OPTIONS = [
  { value: 'kort', label: 'Kort (5–10 min)' },
  { value: 'middels', label: 'Middels (15–30 min)' },
  { value: 'lang', label: 'Lang (45–60 min)' },
]

export const STED_OPTIONS = [
  { value: 'hjemme_inne', label: 'Hjemme (inne)' },
  { value: 'hjemme_ute', label: 'Hjemme (ute)' },
  { value: 'klasserom', label: 'Klasserom' },
  { value: 'jobb', label: 'På jobben' },
]

export const ALDER_OPTIONS = [
  { value: 'barn', label: 'Barn' },
  { value: 'student', label: 'Student' },
  { value: 'voksen', label: 'Voksen' },
  { value: 'eldre', label: 'Eldre' },
]

// Invalid combinations — these don't make sense in the real world
// e.g. "1 person alone in a classroom" or "group at home outside"
const INVALID_COMBOS = new Set([
  '1_klasserom',   // 1 person alene i klasserom gir ikke mening
  '1_jobb',        // 1 person "på jobben" er egentlig bare "inne" — bruk hjemme_inne
  'gruppe_hjemme_ute', // en gruppe øver ikke ute i hagen
])

export function isValidCombination(antall, sted) {
  const key = getActivityKey(antall, sted)
  return !INVALID_COMBOS.has(key)
}

export function getActivityKey(antall, sted) {
  if (antall === '1') return `1_${sted}`
  if (antall === '2') return `2_${sted}`
  return `gruppe_${sted}`
}

// Map parameter combinations to exercise types (based on DSB methodology)
export function getOvingsform(antall, varighet) {
  if (antall === '1') return 'Aktivitetsøvelse'
  if (antall === '2') return 'Diskusjonsøvelse light'
  if (antall === 'gruppe' && varighet === 'kort') return 'Diskusjonsøvelse'
  return 'Spilløvelse light'
}

export function getOvingsformBeskrivelse(ovingsform) {
  const map = {
    'Aktivitetsøvelse': 'En konkret, praktisk aktivitet du gjennomfører på egen hånd.',
    'Diskusjonsøvelse light': 'Diskuter sammen og gjennomfør en enkel aktivitet.',
    'Diskusjonsøvelse': 'Diskuter et scenario og problemstillinger i gruppen.',
    'Spilløvelse light': 'Et scenario som utvikler seg — med rollespill og samarbeid.',
  }
  return map[ovingsform] || ''
}

// Readable labels for AI prompts and display
export function getAntallLabel(value) {
  return ANTALL_OPTIONS.find(o => o.value === value)?.label || value
}
export function getVarighetLabel(value) {
  return VARIGHET_OPTIONS.find(o => o.value === value)?.label || value
}
export function getStedLabel(value) {
  return STED_OPTIONS.find(o => o.value === value)?.label || value
}
export function getAlderLabel(value) {
  return ALDER_OPTIONS.find(o => o.value === value)?.label || value
}
