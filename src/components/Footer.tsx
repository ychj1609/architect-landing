import { architectLine, footer, legalNotice, office } from '../data/officeData'
import { PhoneLink } from './PhoneLink'

export function Footer() {
  return (
    <footer className="bg-navy text-white print:hidden">
      <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt=""
            width={562}
            height={747}
            className="h-14 w-auto shrink-0 bg-transparent object-contain"
          />
          <p className="font-serif text-2xl font-semibold">{office.name}</p>
        </div>
        <p className="mt-4 text-lg leading-relaxed">
          {architectLine}
          <span className="mx-2 text-gold-fill" aria-hidden>
            ·
          </span>
          <PhoneLink className="font-semibold text-gold-fill underline decoration-gold-fill/50 underline-offset-4">
            {office.phoneDisplay}
          </PhoneLink>
        </p>
        <p className="mt-3 text-lg leading-relaxed text-slate-100">
          <span className="text-gold-fill">{footer.regionLabel}</span>
          <span className="mx-2 text-white/40" aria-hidden>
            ·
          </span>
          {office.regionSummary}
        </p>
        <p className="mt-8 max-w-3xl border-t border-white/15 pt-6 text-base leading-relaxed text-slate-200">
          {legalNotice}
        </p>
      </div>
    </footer>
  )
}
