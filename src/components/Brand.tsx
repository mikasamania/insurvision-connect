import { COMPANY_NAME, COMPANY_URL, DATENSCHUTZ_URL, IMPRESSUM_URL, LOGO_NEGATIV } from '../config/brand'

/** Polarnex-Wortmarke + „Vision“ (kein eigenes Vision-Lockup vorhanden) mit Zusatz „Connect“. */
export function BrandHeader() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="inline-flex items-center gap-3 m-0">
        <img src={LOGO_NEGATIV} alt="Polarnex" className="h-8 w-auto" />
        <span className="text-[28px] leading-none font-semibold text-accent tracking-wide">Vision</span>
      </h1>
      <span className="mt-2 text-[11px] font-medium uppercase tracking-[0.3em] text-slate-400">Connect</span>
    </div>
  )
}

export function BrandFooter() {
  return (
    <footer className="text-center text-slate-500 text-xs mt-8 space-y-1">
      <p>
        Ein Produkt der{' '}
        <a href={COMPANY_URL} className="hover:text-slate-300 underline-offset-2 hover:underline">{COMPANY_NAME}</a>
      </p>
      <p className="space-x-3">
        <a href={IMPRESSUM_URL} className="hover:text-slate-300 underline-offset-2 hover:underline">Impressum</a>
        <a href={DATENSCHUTZ_URL} className="hover:text-slate-300 underline-offset-2 hover:underline">Datenschutz</a>
      </p>
    </footer>
  )
}
