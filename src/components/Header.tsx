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
          <img
            src="/logo.png"
            alt=""
            width={562}
            height={747}
            className="h-9 w-auto shrink-0 bg-transparent object-contain"
          />
          <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">
            {office.name}
          </span>
        </a>
        <nav
          className="ml-auto flex flex-wrap items-stretch justify-end gap-2 max-[380px]:basis-full"
          aria-label={header.navLabel}
        >
          <PhoneLink
            className="inline-flex min-h-14 min-w-[7.5rem] flex-col items-center justify-center whitespace-nowrap rounded-lg bg-gold-deep px-2.5 py-1.5 text-center leading-none text-white hover:bg-[#8a5e16] sm:min-w-[8.5rem] sm:px-3.5"
            ariaLabel={`${header.callLabel}, ${header.callHint}, ${office.phoneDisplay}`}
          >
            <span className="text-sm font-semibold sm:text-base">{header.callLabel}</span>
            <span className="mt-0.5 text-xs font-medium leading-none text-white/80">{header.callHint}</span>
          </PhoneLink>
          <a
            href={`#${diagnosisSection.id}`}
            className="inline-flex min-h-14 min-w-[7.5rem] flex-col items-center justify-center whitespace-nowrap rounded-lg border-2 border-navy px-2.5 py-1.5 text-center leading-none text-navy hover:bg-navy hover:text-white sm:min-w-[8.5rem] sm:px-3.5"
            aria-label={`${header.diagnosisLabel}, ${header.diagnosisHint}`}
          >
            <span className="text-sm font-semibold sm:text-base">{header.diagnosisLabel}</span>
            <span className="mt-0.5 text-xs font-medium leading-none opacity-80">{header.diagnosisHint}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
