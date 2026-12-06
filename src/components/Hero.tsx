import { diagnosisSection, header, hero, office } from '../data/officeData'
import { PhoneLink } from './PhoneLink'

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-navy text-white print:hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[28%] lg:block"
      >
        <div className="absolute inset-y-0 right-24 w-px bg-white/15" />
        <div className="absolute inset-y-0 right-40 w-px bg-white/10" />
        <div className="absolute top-[12%] right-16 h-2/3 w-px bg-gold-fill/50" />
      </div>
      <div className="relative mx-auto max-w-5xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-36">
        <div className="relative max-w-4xl">
          <div className="absolute inset-y-0 left-0 hidden w-0.5 bg-gold-fill sm:block" aria-hidden />
          <div className="sm:pl-8">
            <p className="inline-flex max-w-full rounded-full border border-gold-fill/50 bg-white/5 px-4 py-2 text-base leading-snug text-gold-fill">
              {hero.badge}
            </p>
            <h1 className="mt-6 font-serif text-[1.85rem] font-semibold leading-snug sm:text-4xl lg:text-[2.65rem] lg:leading-[1.35]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">{hero.subtitle}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <a
                href={`#${diagnosisSection.id}`}
                className="inline-flex min-h-14 w-full flex-col items-center justify-center whitespace-nowrap rounded-xl bg-gold-fill px-6 py-3 text-center leading-none text-navy hover:brightness-105 sm:w-auto sm:min-w-[18rem]"
                aria-label={`${hero.primaryCta}, ${header.diagnosisHint}`}
              >
                <span className="text-lg font-semibold">{hero.primaryCta}</span>
                <span className="mt-1 text-xs font-medium leading-none opacity-80">{header.diagnosisHint}</span>
              </a>
              <PhoneLink
                className="inline-flex min-h-14 w-full flex-col items-center justify-center rounded-xl border-2 border-white/75 px-6 py-3 text-center hover:bg-white/10 sm:w-auto sm:min-w-[18rem]"
                ariaLabel={`${hero.secondaryCta} ${office.phoneDisplay}`}
              >
                <span className="text-lg font-semibold leading-snug">{hero.secondaryCta}</span>
                <span className="mt-0.5 text-base font-medium text-gold-fill">{office.phoneDisplay}</span>
              </PhoneLink>
            </div>
          </div>
        </div>
        {hero.highlights.length > 0 && (
          <ul className="mt-12 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
            {hero.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-slate-100">
                <span className="mt-2 h-2 w-2 shrink-0 bg-gold-fill" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
