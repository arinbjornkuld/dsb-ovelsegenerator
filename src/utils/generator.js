import exercises from '../data/exercises'
import { getOvingsform, getActivityKey, isValidCombination } from '../data/config'

/**
 * Generate an exercise based on user selections.
 * Returns a fully composed exercise object, or null if no match.
 */
export function generateExercise({ antall, varighet, sted, alder }, excludeTema = null) {
  if (!isValidCombination(antall, sted)) return null

  const activityKey = getActivityKey(antall, sted)
  const ovingsform = getOvingsform(antall, varighet)

  // Filter exercises that have content for this combination
  const available = exercises.filter((ex) => {
    const hasActivity = ex.aktiviteter[activityKey]?.[varighet]
    const notExcluded = excludeTema ? ex.tema !== excludeTema : true
    return hasActivity && notExcluded
  })

  // If all excluded, allow the excluded one back
  const pool =
    available.length > 0
      ? available
      : exercises.filter((ex) => ex.aktiviteter[activityKey]?.[varighet])

  if (pool.length === 0) return null

  const exercise = pool[Math.floor(Math.random() * pool.length)]

  return {
    tema: exercise.tema,
    tittel: exercise.tittel,
    ikon: exercise.ikon,
    ovingsform,
    scenario: exercise.scenarioVarianter[varighet],
    aktivitet: exercise.aktiviteter[activityKey][varighet],
    refleksjon: exercise.refleksjon[alder] || exercise.refleksjon.voksen,
    tips: pickRandom(exercise.tips, 3),
  }
}

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, Math.min(count, arr.length))
}
