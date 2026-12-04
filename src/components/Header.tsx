import { diagnosisSection, header, office } from '../data/officeData'
import { PhoneLink } from './PhoneLink'

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-gold-fill bg-white print:hidden">
      <a
        href={`#${diagnosisSection.id}`}
        className="absolute left-4 top-0 z-[60] -translate-y-full bg-white px-4 py-3 text-base font-semibold text-navy focus:translate-y-3"
      >
        {header.skipLabel}
      </a>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-3 sm:px-8">
        <a href="#hero" className="flex min-w-0 items-center gap-2.5 text-navy">
          <span
            aria-hidden
            className="flex h-9 w-9 shrink-0 items-end justify-center gap-0.5 rounded-md bg-navy px-1.5 pb-1.5 pt-2"
          >
            <span className="h-3 w-1 bg-gold-fill" />
            <span className="h-5 w-1 bg-white" />
            <span className="h-4 w-1 bg-gold-fill" />
          </span>
          <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">
            {office.name}
          </span>
        </a>
        <nav className="ml-auto flex flex-wrap justify-end gap-2" aria-label={header.navLabel}>
          <PhoneLink
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg bg-gold-deep px-3.5 py-2 text-base font-semibold text-white hover:bg-[#8a5e16]"
            ariaLabel={`${header.callLabel} ${office.phoneDisplay}`}
          >
            {header.callLabel}
          </PhoneLink>
          <a
            href={`#${diagnosisSection.id}`}
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border-2 border-navy px-3.5 py-2 text-base font-semibold text-navy hover:bg-navy hover:text-white"
          >
            {header.diagnosisLabel}
          </a>
        </nav>
      </div>
    </header>
  )
}
