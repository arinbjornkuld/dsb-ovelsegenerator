export default function Header() {
  return (
    <header>
      {/* Top bar — matches dsb.no's thin utility bar */}
      <div className="bg-dsb-navy">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main header row */}
          <div className="flex items-center justify-between h-16">
            <a href="/" className="flex items-center gap-3">
              <img
                src="https://www.dsb.no/siteassets/system/logo/dsb__logo.svg"
                alt="DSB — Direktoratet for samfunnssikkerhet og beredskap"
                className="h-8 sm:h-9 brightness-0 invert"
              />
            </a>
            <nav className="hidden sm:flex items-center gap-6 text-sm text-white/70">
              <span className="hover:text-white transition-colors cursor-pointer">Egenberedskap</span>
              <span className="hover:text-white transition-colors cursor-pointer">Veiledere</span>
              <span className="hover:text-white transition-colors cursor-pointer">Om DSB</span>
            </nav>
          </div>
        </div>
      </div>

      {/* Orange accent bar — matches dsb.no search bar area */}
      <div className="bg-dsb-orange">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2">
          <svg className="w-4 h-4 text-white/80" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          <span className="text-sm text-white/90 font-medium">
            <span className="text-white/60">dsb.no</span>
            <span className="text-white/40 mx-1.5">/</span>
            <span className="text-white/60">Egenberedskap</span>
            <span className="text-white/40 mx-1.5">/</span>
            <span className="text-white font-semibold">Øvelsesgenerator</span>
          </span>
        </div>
      </div>
    </header>
  )
}
