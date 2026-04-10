import { useState } from 'react'

export default function ActionButtons({
  exercise,
  onNewExercise,
  onDownloadPDF,
  onGenerateAI,
  isGeneratingAI,
}) {
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)

  if (!exercise && !isGeneratingAI) return null

  const handleCopy = async () => {
    if (!exercise) return
    const text = formatExerciseText(exercise)
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = async () => {
    if (!exercise) return
    setDownloading(true)
    try {
      await onDownloadPDF()
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {/* New exercise */}
      <Button onClick={onNewExercise} variant="secondary" disabled={isGeneratingAI}>
        <RefreshIcon />
        Ny øvelse
      </Button>

      {/* Download PDF */}
      <Button onClick={handleDownload} variant="primary" disabled={downloading || isGeneratingAI || !exercise}>
        <DownloadIcon />
        {downloading ? 'Genererer...' : 'Last ned PDF'}
      </Button>

      {/* Copy */}
      <Button onClick={handleCopy} variant="outline" disabled={isGeneratingAI || !exercise}>
        {copied ? (
          <>
            <CheckIcon />
            <span className="text-green-700">Kopiert!</span>
          </>
        ) : (
          <>
            <CopyIcon />
            Del / Kopier
          </>
        )}
      </Button>

    </div>
  )
}

function Button({ children, onClick, variant = 'secondary', disabled = false }) {
  const base = 'inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dsb-orange focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-dsb-orange text-white hover:bg-dsb-orange-hover active:scale-[0.98]',
    secondary: 'bg-dsb-navy text-white hover:bg-dsb-navy-80 active:scale-[0.98]',
    outline: 'bg-white text-dsb-navy border border-dsb-border hover:bg-dsb-bg active:scale-[0.98]',
    ai: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 active:scale-[0.98] shadow-sm',
  }

  return (
    <button onClick={onClick} disabled={disabled} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  )
}

function RefreshIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 0 1-.75.75H9.75a.75.75 0 0 1-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-green-700" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  )
}

function SparklesIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
    </svg>
  )
}

function formatExerciseText(ex) {
  return `${ex.tittel}
Øvingsform: ${ex.ovingsform}

SCENARIO
${ex.scenario}

AKTIVITET
${ex.aktivitet}

REFLEKSJONSSPØRSMÅL
${ex.refleksjon.map((q, i) => `${i + 1}. ${q}`).join('\n')}

TIPS
${ex.tips.map((t) => `- ${t}`).join('\n')}

---
Generert fra DSBs øvelsesgenerator`
}
