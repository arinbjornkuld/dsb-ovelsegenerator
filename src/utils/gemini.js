import {
  getOvingsform,
  getOvingsformBeskrivelse,
  getAntallLabel,
  getVarighetLabel,
  getStedLabel,
  getAlderLabel,
} from '../data/config'

const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

/**
 * Generate a novel exercise using Google Gemini.
 * Falls back gracefully if the API is unavailable.
 */
export async function generateWithAI({ antall, varighet, sted, alder }) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) {
    throw new Error('Gemini API-nøkkel mangler. Legg til VITE_GEMINI_API_KEY i .env-filen.')
  }

  const ovingsform = getOvingsform(antall, varighet)
  const ovingsformDesc = getOvingsformBeskrivelse(ovingsform)

  const prompt = `Du er en ekspert på beredskap og øvelser for DSB (Direktoratet for samfunnssikkerhet og beredskap) i Norge.

Generer en unik, kreativ beredskapsøvelse med følgende parametere:
- Antall deltakere: ${getAntallLabel(antall)}
- Varighet: ${getVarighetLabel(varighet)}
- Sted: ${getStedLabel(sted)}
- Aldersgruppe: ${getAlderLabel(alder)}
- Øvingsform: ${ovingsform} (${ovingsformDesc})

Øvelsen skal handle om et realistisk beredskapsscenario relevant for norske forhold.
IKKE gjenbruk disse temaene: strømbrudd, vannbrudd, evakuering, beredskapslager, kommunikasjon uten mobilnett, ekstremvær, førstehjelp.
Tenk kreativt — f.eks. cyberangrep, pandemi, matmangel, jordskjelv, industriulykke, atomulykke, snøskred, skogbrann, terrorhendelse, dyresykdom, osv.

Svar BARE med gyldig JSON (ingen markdown, ingen forklaring) i dette formatet:
{
  "tittel": "Kort, beskrivende tittel",
  "ikon": "Én passende emoji",
  "scenario": "2-3 setninger som setter scenen for øvelsen",
  "aktivitet": "Konkret beskrivelse av hva deltakerne skal gjøre, 3-5 setninger",
  "refleksjon": ["Refleksjonsspørsmål 1", "Refleksjonsspørsmål 2", "Refleksjonsspørsmål 3"],
  "tips": ["Praktisk tips 1", "Praktisk tips 2", "Praktisk tips 3"]
}

Krav:
- Alt på norsk bokmål
- Konkret og gjennomførbart — ikke abstrakt
- Tilpasset aldersgruppen (${getAlderLabel(alder)})
- Refleksjonsspørsmål tilpasset alder
- Relevante, praktiske tips`

  const response = await fetch(`${API_URL}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 1024,
      },
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    if (response.status === 429) {
      throw new Error('API-kvoten er brukt opp. Prøv igjen senere eller sjekk Google AI Studio.')
    }
    throw new Error(error.error?.message || `API-feil: ${response.status}`)
  }

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text

  if (!text) {
    throw new Error('Tomt svar fra AI.')
  }

  // Parse JSON — handle potential markdown wrapping
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
  const parsed = JSON.parse(cleaned)

  return {
    tema: 'ai_generated',
    tittel: parsed.tittel,
    ikon: parsed.ikon || '🤖',
    ovingsform,
    scenario: parsed.scenario,
    aktivitet: parsed.aktivitet,
    refleksjon: parsed.refleksjon,
    tips: parsed.tips,
    aiGenerated: true,
  }
}
