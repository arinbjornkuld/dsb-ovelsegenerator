import { getOvingsformBeskrivelse } from '../data/config'

export default function ExerciseOutput({ exercise, visible }) {
  if (!exercise) return null

  const ovingsformDesc = getOvingsformBeskrivelse(exercise.ovingsform)

  return (
    <div className={`transition-all duration-400 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
      <article className="bg-white border border-dsb-border rounded-lg overflow-hidden">
        {/* Exercise header */}
        <div className="bg-dsb-navy px-5 sm:px-6 py-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl sm:text-3xl mt-0.5">{exercise.ikon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {exercise.tittel}
                </h3>
                {exercise.aiGenerated && (
                  <span className="inline-flex items-center gap-1 bg-white/15 text-white/90 text-[11px] font-semibold px-2 py-0.5 rounded">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                    </svg>
                    AI-generert
                  </span>
                )}
              </div>
              <span className="inline-block mt-2 bg-dsb-orange text-white text-xs font-bold px-2.5 py-1 rounded">
                {exercise.ovingsform}
              </span>
              {ovingsformDesc && (
                <p className="text-white/50 text-sm mt-1.5">{ovingsformDesc}</p>
              )}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Scenario */}
          <section>
            <SectionHeading>Scenario</SectionHeading>
            <div className="bg-dsb-beige rounded-md p-4 border border-dsb-beige-dark">
              <p className="text-dsb-text italic leading-relaxed text-[15px]">{exercise.scenario}</p>
            </div>
          </section>

          {/* Aktivitet */}
          <section>
            <SectionHeading>Aktivitet</SectionHeading>
            <p className="text-dsb-text leading-relaxed text-[15px]">{exercise.aktivitet}</p>
          </section>

          {/* Refleksjon */}
          <section>
            <SectionHeading>Refleksjonsspørsmål</SectionHeading>
            <ol className="space-y-2.5">
              {exercise.refleksjon.map((q, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-dsb-orange text-white text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-dsb-text leading-relaxed text-[15px]">{q}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Tips */}
          <section>
            <SectionHeading>Tips</SectionHeading>
            <div className="space-y-2">
              {exercise.tips.map((tip, i) => (
                <div
                  key={i}
                  className="flex gap-3 bg-dsb-mint-light border-l-[3px] border-dsb-mint rounded-r-md p-3"
                >
                  <span className="text-dsb-mint text-sm mt-px">&#10003;</span>
                  <span className="text-sm text-dsb-text leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    </div>
  )
}

function SectionHeading({ children }) {
  return (
    <h4 className="text-xs font-bold text-dsb-navy uppercase tracking-wider mb-2.5 flex items-center gap-2">
      <span className="w-1 h-4 bg-dsb-orange rounded-full inline-block"></span>
      {children}
    </h4>
  )
}
