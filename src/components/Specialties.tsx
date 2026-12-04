import { specialties, specialtiesSection } from '../data/officeData'

export function Specialties() {
  return (
    <section
      id={specialtiesSection.id}
      className="scroll-mt-32 bg-paper py-16 print:hidden sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="text-base font-semibold text-gold">{specialtiesSection.eyebrow}</p>
        <div className="mt-3 h-0.5 w-12 bg-gold-fill" aria-hidden />
        <h2 className="mt-5 font-serif text-3xl font-semibold leading-snug sm:text-4xl">
          {specialtiesSection.title}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
          {specialtiesSection.description}
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {specialties.map((specialty, index) => {
            const emphasized = Boolean(specialty.badge)
            const badgeClass =
              specialty.badgeTone === 'navy'
                ? 'bg-navy text-white'
                : 'bg-gold-fill text-navy'
            return (
              <article
                key={specialty.id}
                className={`rounded-2xl border bg-white p-7 sm:p-8 ${
                  emphasized ? 'border-gold-fill shadow-[0_16px_40px_rgba(30,41,59,0.06)]' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-serif text-lg text-gold" aria-hidden>
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  {specialty.badge && (
                    <p className={`rounded-full px-3 py-1 text-base font-semibold ${badgeClass}`}>
                      {specialty.badge}
                    </p>
                  )}
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug">{specialty.title}</h3>
                <ul className="mt-5 space-y-3">
                  {specialty.points.map((point) => (
                    <li key={point} className="flex gap-3 text-lg leading-relaxed text-slate-700">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-sm bg-gold-fill" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
