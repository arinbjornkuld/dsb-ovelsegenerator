import { useState, useCallback } from 'react'
import Header from './components/Header'
import SliderPanel from './components/SliderPanel'
import ExerciseOutput from './components/ExerciseOutput'
import ActionButtons from './components/ActionButtons'
import { generateExercise } from './utils/generator'
import { downloadPDF } from './utils/pdfExport'
import { generateWithAI } from './utils/gemini'
import { isValidCombination } from './data/config'

const DEFAULT_SELECTIONS = {
  antall: '1',
  varighet: 'kort',
  sted: 'hjemme_inne',
  alder: 'voksen',
}

export default function App() {
  const [selections, setSelections] = useState(DEFAULT_SELECTIONS)
  const [exercise, setExercise] = useState(null)
  const [visible, setVisible] = useState(false)
  const [isGeneratingAI, setIsGeneratingAI] = useState(false)
  const [aiError, setAiError] = useState(null)

  const generate = useCallback(
    (sel = selections, excludeTema = null) => {
      if (!isValidCombination(sel.antall, sel.sted)) return
      setAiError(null)
      setVisible(false)
      setTimeout(() => {
        const result = generateExercise(sel, excludeTema)
        setExercise(result)
        setVisible(true)
      }, 120)
    },
    [selections]
  )

  const handleSelectionsChange = (newSelections) => {
    setSelections(newSelections)
    generate(newSelections)
  }

  const handleNewExercise = () => {
    generate(selections, exercise?.tema)
  }

  const handleGenerate = () => {
    generate(selections)
  }

  const handleDownloadPDF = async () => {
    if (exercise) await downloadPDF(exercise)
  }

  const handleGenerateAI = async () => {
    if (!isValidCombination(selections.antall, selections.sted)) return
    setIsGeneratingAI(true)
    setAiError(null)
    setVisible(false)

    try {
      const result = await generateWithAI(selections)
      setExercise(result)
      setVisible(true)
    } catch (err) {
      setAiError(err.message)
      // Fall back to hardcoded exercise
      const fallback = generateExercise(selections)
      setExercise(fallback)
      setVisible(true)
    } finally {
      setIsGeneratingAI(false)
    }
  }

  return (
    <div className="min-h-screen bg-dsb-bg flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero section — dsb.no style with beige background */}
        <div className="bg-dsb-beige border-b border-dsb-beige-dark">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-dsb-navy leading-tight">
              Øvelsesgenerator for egenberedskap
            </h1>
            <p className="mt-3 text-dsb-text-secondary max-w-2xl text-base sm:text-lg leading-relaxed">
              Lag enkle, konkrete beredskapsøvelser tilpasset din situasjon.
              Velg parametere under og generer en øvelse du kan gjennomføre med en gang.
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid lg:grid-cols-[380px_1fr] gap-6 lg:gap-8 items-start">
            {/* Left column — controls */}
            <div className="space-y-4">
              <SliderPanel selections={selections} onChange={handleSelectionsChange} />

              {!exercise && !isGeneratingAI && (
                <button
                  onClick={handleGenerate}
                  className="w-full px-6 py-3 bg-dsb-orange text-white rounded-md font-bold text-sm
                    hover:bg-dsb-orange-hover active:scale-[0.99] transition-all duration-150
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dsb-orange focus-visible:ring-offset-2"
                >
                  Generer øvelse
                </button>
              )}
            </div>

            {/* Right column — output */}
            <div className="space-y-4">
              {(exercise || isGeneratingAI) && (
                <ActionButtons
                  exercise={exercise}
                  onNewExercise={handleNewExercise}
                  onDownloadPDF={handleDownloadPDF}
                  onGenerateAI={handleGenerateAI}
                  isGeneratingAI={isGeneratingAI}
                />
              )}

              {/* AI Error message */}
              {aiError && (
                <div className="bg-dsb-orange-light border border-dsb-orange/20 rounded-md px-4 py-3 text-sm text-dsb-orange flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                  </svg>
                  <div>
                    <span className="font-semibold">AI-generering feilet:</span> {aiError}
                    <br />
                    <span className="text-dsb-text-secondary">Viser en forhåndsdefinert øvelse i stedet.</span>
                  </div>
                </div>
              )}

              {/* Loading state */}
              {isGeneratingAI && !exercise && (
                <div className="bg-white border border-dsb-border rounded-lg p-12 flex flex-col items-center gap-4">
                  <div className="w-10 h-10 border-3 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-dsb-navy">Genererer øvelse med AI...</p>
                    <p className="text-xs text-dsb-text-muted mt-1">Dette tar vanligvis 3–5 sekunder</p>
                  </div>
                </div>
              )}

              <ExerciseOutput exercise={exercise} visible={visible} />

              {/* Empty state */}
              {!exercise && !isGeneratingAI && (
                <div className="bg-white border border-dsb-border border-dashed rounded-lg p-12 flex flex-col items-center gap-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-dsb-beige flex items-center justify-center">
                    <svg className="w-6 h-6 text-dsb-navy/40" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                  </div>
                  <p className="text-sm text-dsb-text-secondary max-w-xs">
                    Velg parametere til venstre og trykk <strong>«Generer øvelse»</strong> for å komme i gang.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Info section — dsb.no "Sikkerhet i hverdagen" style */}
        <div className="bg-dsb-beige border-t border-dsb-beige-dark">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <h3 className="text-base font-bold text-dsb-navy mb-2">Om øvelsesgeneratoren</h3>
                <p className="text-sm text-dsb-text-secondary leading-relaxed">
                  Generatoren lager enkle, konkrete beredskapsøvelser basert på DSBs
                  egenberedskapsråd og øvingsmetodikk. Tilpasset ulike situasjoner og målgrupper.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-dsb-navy mb-2">Basert på DSBs metoder</h3>
                <p className="text-sm text-dsb-text-secondary leading-relaxed">
                  Øvingsformene er basert på DSBs fire metoder: aktivitetsøvelse,
                  diskusjonsøvelse, spilløvelse og fullskalaøvelse — forenklet for hverdagsbruk.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-dsb-navy mb-2">Sikkerhetsråd</h3>
                <p className="text-sm text-dsb-text-secondary leading-relaxed">
                  DSB anbefaler at alle husstander har forsyninger for minst 7 dager.
                  Sjekk <strong>sikkerhverdag.no</strong> for oppdaterte råd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer — dsb.no style */}
      <footer className="bg-dsb-navy">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://www.dsb.no/siteassets/system/logo/dsb__logo.svg"
                alt="DSB"
                className="h-7 brightness-0 invert"
              />
              <div className="text-xs text-white/40 leading-tight">
                <div>Direktoratet for samfunnssikkerhet</div>
                <div>og beredskap</div>
              </div>
            </div>
            <div className="text-xs text-white/30">
              Prototype — basert på DSBs egenberedskapsråd og øvingsmetodikk
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
