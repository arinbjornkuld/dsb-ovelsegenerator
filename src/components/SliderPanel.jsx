import { ANTALL_OPTIONS, VARIGHET_OPTIONS, STED_OPTIONS, ALDER_OPTIONS, isValidCombination } from '../data/config'

function SegmentedControl({ label, description, options, value, onChange, disabledValues = [] }) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-semibold text-dsb-navy">{label}</legend>
      {description && (
        <p className="text-xs text-dsb-text-secondary -mt-0.5">{description}</p>
      )}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isDisabled = disabledValues.includes(opt.value)
          const isSelected = value === opt.value
          return (
            <button
              key={opt.value}
              onClick={() => !isDisabled && onChange(opt.value)}
              disabled={isDisabled}
              className={`
                px-4 py-2 rounded-md text-sm font-medium border transition-all duration-150
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dsb-orange focus-visible:ring-offset-1
                ${isDisabled
                  ? 'bg-dsb-bg text-dsb-text-muted border-dsb-border/50 cursor-not-allowed opacity-50'
                  : isSelected
                    ? 'bg-dsb-navy text-white border-dsb-navy shadow-sm'
                    : 'bg-white text-dsb-text border-dsb-border hover:border-dsb-navy-60 hover:bg-dsb-bg cursor-pointer'
                }
              `}
              aria-pressed={isSelected}
              aria-disabled={isDisabled}
              title={isDisabled ? 'Denne kombinasjonen er ikke tilgjengelig' : undefined}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function SliderPanel({ selections, onChange }) {
  const handleChange = (key) => (value) => {
    const newSelections = { ...selections, [key]: value }

    // Auto-correct invalid combinations
    if (key === 'antall' || key === 'sted') {
      if (!isValidCombination(newSelections.antall, newSelections.sted)) {
        // Reset sted to first valid option for this antall
        const firstValid = STED_OPTIONS.find((opt) =>
          isValidCombination(newSelections.antall, opt.value)
        )
        if (firstValid) newSelections.sted = firstValid.value
      }
    }

    onChange(newSelections)
  }

  // Compute disabled sted options based on current antall
  const disabledStedValues = STED_OPTIONS
    .filter((opt) => !isValidCombination(selections.antall, opt.value))
    .map((opt) => opt.value)

  return (
    <div className="bg-white border border-dsb-border rounded-lg p-5 sm:p-6 space-y-5">
      <div className="border-b border-dsb-border pb-4 mb-1">
        <h2 className="text-base font-bold text-dsb-navy">Tilpass øvelsen</h2>
        <p className="text-sm text-dsb-text-secondary mt-0.5">
          Velg parametere for å generere en øvelse tilpasset din situasjon.
        </p>
      </div>

      <SegmentedControl
        label="Antall deltakere"
        options={ANTALL_OPTIONS}
        value={selections.antall}
        onChange={handleChange('antall')}
      />
      <SegmentedControl
        label="Varighet"
        options={VARIGHET_OPTIONS}
        value={selections.varighet}
        onChange={handleChange('varighet')}
      />
      <SegmentedControl
        label="Sted"
        options={STED_OPTIONS}
        value={selections.sted}
        onChange={handleChange('sted')}
        disabledValues={disabledStedValues}
      />
      <SegmentedControl
        label="Aldersgruppe"
        options={ALDER_OPTIONS}
        value={selections.alder}
        onChange={handleChange('alder')}
      />
    </div>
  )
}
