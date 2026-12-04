import { useRef, useState, type FormEvent } from 'react'
import type { DiagnosisOption, DiagnosisStep } from '../data/officeData'
import {
  architectLine,
  consultationForm,
  consultationSuccess,
  diagnosisSection,
  diagnosisSteps,
  legalNotice,
  messageTemplate,
  noteStepIds,
  office,
  summaryStepIds,
} from '../data/officeData'
import type { Answer, DeliveryResult } from '../lib/consultation'
import {
  buildConsultationMessage,
  buildPayload,
  copyText,
  formatKoreanDateTime,
  submitConsultation,
} from '../lib/consultation'
import { PhoneLink } from './PhoneLink'

type Phase = 'editing' | 'submitting' | 'done'

function selectedOptions(step: DiagnosisStep, ids: string[]): DiagnosisOption[] {
  return step.options.filter((option) => ids.includes(option.id))
}

function isPhonePlausible(value: string): boolean {
  if (/[^0-9+\-\s()]/.test(value)) return false
  const digits = value.replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15
}

export function Diagnosis() {
  const [single, setSingle] = useState<Record<string, string>>({})
  const [multi, setMulti] = useState<Record<string, string[]>>({})
  const [validationRequested, setValidationRequested] = useState(false)
  const [resultVisible, setResultVisible] = useState(false)
  const [openedAt, setOpenedAt] = useState<Date | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [memo, setMemo] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [formErrorField, setFormErrorField] = useState<'name' | 'phone' | null>(null)
  const [phase, setPhase] = useState<Phase>('editing')
  const [delivery, setDelivery] = useState<DeliveryResult | null>(null)
  const [sentMessage, setSentMessage] = useState('')
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const previewRef = useRef<HTMLTextAreaElement>(null)
  const submitLock = useRef(false)

  function idsFor(step: DiagnosisStep): string[] {
    if (step.multiple) return multi[step.id] ?? []
    return single[step.id] ? [single[step.id]] : []
  }

  function choose(step: DiagnosisStep, optionId: string) {
    if (step.multiple) {
      setMulti((current) => {
        const previous = current[step.id] ?? []
        const next = previous.includes(optionId)
          ? previous.filter((id) => id !== optionId)
          : [...previous, optionId]
        return { ...current, [step.id]: next }
      })
      return
    }
    setSingle((current) => ({ ...current, [step.id]: optionId }))
  }

  const selections = diagnosisSteps.map((step) => ({
    step,
    options: selectedOptions(step, idsFor(step)),
  }))
  const complete = selections.every((item) => item.options.length > 0)
  const showResult = resultVisible && complete
  const answers: Answer[] = selections.map((item) => ({
    stepId: item.step.id,
    title: item.step.title,
    labels: item.options.map((option) => option.label),
    checkpoints: item.options.map((option) => option.checkpoint),
  }))
  const summarySteps = summaryStepIds.flatMap((id) => {
    const found = selections.find((item) => item.step.id === id)
    return found ? [found] : []
  })
  const notes = noteStepIds.flatMap((id) => {
    const found = selections.find((item) => item.step.id === id)
    return found?.options[0] ? [found] : []
  })
  const missingSteps = validationRequested
    ? diagnosisSteps.filter((step) => idsFor(step).length === 0)
    : []

  function revealResult() {
    const missing = diagnosisSteps.filter((step) => idsFor(step).length === 0)
    if (missing.length > 0) {
      setValidationRequested(true)
      document.getElementById(`step-${missing[0].id}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
      return
    }
    setValidationRequested(false)
    setOpenedAt(new Date())
    setResultVisible(true)
    requestAnimationFrame(() => {
      document.getElementById('result')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitLock.current || !complete) return

    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    if (!trimmedName || !trimmedPhone) {
      setFormError(consultationForm.requiredHint)
      setFormErrorField(trimmedName ? 'phone' : 'name')
      ;(trimmedName ? phoneRef : nameRef).current?.focus()
      return
    }
    if (!isPhonePlausible(trimmedPhone)) {
      setFormError(consultationForm.phoneInvalid)
      setFormErrorField('phone')
      phoneRef.current?.focus()
      return
    }

    const draft = {
      clientName: trimmedName,
      clientPhone: trimmedPhone,
      memo,
      submittedAt: formatKoreanDateTime(new Date()),
      answers,
    }
    const message = buildConsultationMessage(draft)
    submitLock.current = true
    setPhase('submitting')
    setFormError(null)
    setFormErrorField(null)
    setCopyState('idle')

    try {
      const result = await submitConsultation(buildPayload(draft, message))
      setDelivery(result)
      setSentMessage(message)
      setPhase('done')
      requestAnimationFrame(() => {
        document.getElementById('consult-success')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      })
    } catch {
      setDelivery(null)
      setPhase('editing')
      setFormError(consultationForm.retryHint)
      requestAnimationFrame(() => {
        document.getElementById('consult-form')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        })
      })
    } finally {
      submitLock.current = false
    }
  }

  async function onCopy() {
    const copied = await copyText(sentMessage, previewRef.current)
    setCopyState(copied ? 'copied' : 'failed')
    if (!copied) previewRef.current?.select()
  }

  function editAgain() {
    setPhase('editing')
    setDelivery(null)
    setCopyState('idle')
    requestAnimationFrame(() => {
      document.getElementById('consult-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  const successCopy =
    delivery === 'sent'
      ? { title: consultationSuccess.sentTitle, body: consultationSuccess.sentBody }
      : delivery === 'failed'
        ? { title: consultationSuccess.failedTitle, body: consultationSuccess.failedBody }
        : { title: consultationSuccess.localTitle, body: consultationSuccess.localBody }

  return (
    <section
      id={diagnosisSection.id}
      className="scroll-mt-32 bg-band py-16 print:bg-white print:py-0 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="print:hidden">
          <p className="text-base font-semibold text-gold">{diagnosisSection.eyebrow}</p>
          <div className="mt-3 h-0.5 w-12 bg-gold-fill" aria-hidden />
          <h2 className="mt-5 max-w-3xl font-serif text-3xl font-semibold leading-snug sm:text-4xl">
            {diagnosisSection.title}
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-700">
            {diagnosisSection.description}
          </p>

          <div className="mt-10 space-y-5">
            {diagnosisSteps.map((step) => {
              const chosen = new Set(idsFor(step))
              const isMissing = missingSteps.some((item) => item.id === step.id)
              return (
                <div
                  key={step.id}
                  id={`step-${step.id}`}
                  role="group"
                  aria-labelledby={`step-title-${step.id}`}
                  aria-invalid={isMissing || undefined}
                  className={`scroll-mt-32 rounded-2xl border-2 p-5 sm:p-7 ${
                    isMissing ? 'border-amber-700 bg-amber-50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <p className="font-serif text-base font-semibold text-gold">{step.stepLabel}</p>
                  {isMissing && (
                    <p className="mt-2 text-base font-semibold text-amber-800">
                      {step.emptyHint ??
                        (step.multiple
                          ? diagnosisSection.missingMultipleHint
                          : diagnosisSection.missingSingleHint)}
                    </p>
                  )}
                  <h3 id={`step-title-${step.id}`} className="mt-1 font-serif text-2xl font-semibold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-slate-700">{step.hint}</p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {step.options.map((option) => {
                      const selected = chosen.has(option.id)
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => choose(step, option.id)}
                          className={`flex min-h-14 items-start gap-3 rounded-xl border-2 px-4 py-3.5 text-left text-lg leading-snug ${
                            selected
                              ? 'border-navy bg-navy text-white'
                              : 'border-slate-300 bg-white text-navy hover:border-slate-500'
                          }`}
                        >
                          <span
                            aria-hidden
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
                              step.multiple ? 'rounded-[4px]' : 'rounded-full'
                            } ${selected ? 'border-gold-fill bg-gold-fill text-navy' : 'border-slate-400 bg-white'}`}
                          >
                            {selected && (
                              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6">
                                <path d="M4 10.5 8 14.5 16 6.5" />
                              </svg>
                            )}
                          </span>
                          <span className="font-medium">{option.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {missingSteps.length > 0 && (
            <p
              role="alert"
              className="mt-5 rounded-xl border border-gold-deep bg-cream px-4 py-3 text-lg leading-relaxed text-gold-deep"
            >
              {diagnosisSection.incompletePrefix}
              {missingSteps.map((step) => step.title).join(', ')}
            </p>
          )}

          <button
            type="button"
            onClick={revealResult}
            className="mt-6 flex min-h-14 w-full items-center justify-center rounded-xl bg-navy px-6 py-4 text-center text-lg font-semibold leading-snug text-white hover:bg-navy-deep"
          >
            {diagnosisSection.resultButton}
          </button>
        </div>

        {showResult && openedAt && (
          <article
            id="result"
            className="mt-10 scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_40px_rgba(30,41,59,0.06)] print:mt-0 print:border-navy print:shadow-none sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <p className="font-serif text-2xl font-semibold">{office.name}</p>
                <p className="mt-1 text-lg">{architectLine}</p>
                <h3 id="result-title" tabIndex={-1} className="mt-6 font-serif text-3xl font-semibold leading-snug">
                  {diagnosisSection.result.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{diagnosisSection.result.lead}</p>
                <p className="mt-2 text-base text-slate-600">
                  {diagnosisSection.result.preparedAtLabel}: {formatKoreanDateTime(openedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="ml-auto inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-navy px-4 py-2 text-base font-semibold text-navy hover:bg-navy hover:text-white print:hidden"
              >
                {diagnosisSection.result.printLabel}
              </button>
            </div>

            <ol className="mt-8 space-y-4">
              {summarySteps.map((item, index) => (
                <li key={item.step.id} className="rounded-2xl border border-slate-200 bg-cream px-5 py-5">
                  <p className="font-serif text-base font-semibold text-gold">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h4 className="mt-1 font-serif text-xl font-semibold">{item.step.resultTitle}</h4>
                  {item.options.length === 1 ? (
                    <p className="mt-3 text-lg leading-relaxed text-slate-700">{item.options[0].checkpoint}</p>
                  ) : (
                    <ul className="mt-4 space-y-4">
                      {item.options.map((option) => (
                        <li key={option.id}>
                          <p className="text-lg font-semibold">{option.label}</p>
                          <p className="mt-1 text-lg leading-relaxed text-slate-700">{option.checkpoint}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.step.multiple && item.options.length > 1 && (
                    <p className="mt-4 text-lg leading-relaxed text-gold-deep">
                      {diagnosisSection.result.multiIssueNote}
                    </p>
                  )}
                </li>
              ))}
            </ol>

            {notes.length > 0 && (
              <div className="mt-4 grid gap-4">
                {notes.map((note) => (
                  <div key={note.step.id} className="rounded-2xl bg-navy px-5 py-5 text-white">
                    <h4 className="font-serif text-xl font-semibold">{note.step.resultTitle}</h4>
                    <p className="mt-2 text-base font-semibold text-gold-fill">{note.options[0].label}</p>
                    <p className="mt-3 text-lg leading-relaxed text-slate-100">{note.options[0].checkpoint}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8">
              <h4 className="font-serif text-xl font-semibold">{diagnosisSection.result.documentsTitle}</h4>
              <ul className="mt-4 space-y-3">
                {diagnosisSection.result.documents.map((document) => (
                  <li key={document} className="flex gap-3 text-lg leading-relaxed">
                    <span className="mt-2.5 h-2.5 w-2.5 shrink-0 bg-gold-fill" aria-hidden />
                    <span>{document}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                {diagnosisSection.result.documentsNote}
              </p>
            </div>

            {(name.trim() || phone.trim()) && (
              <dl className="mt-8 hidden border-t border-slate-200 pt-5 print:block">
                <div className="grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-slate-600">{consultationForm.nameLabel}</dt>
                  <dd className="font-medium">{name.trim()}</dd>
                </div>
                <div className="mt-2 grid gap-1 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-slate-600">{consultationForm.phoneLabel}</dt>
                  <dd className="font-medium">{phone.trim()}</dd>
                </div>
                {memo.trim() && (
                  <div className="mt-2 grid gap-1 sm:grid-cols-[9rem_1fr]">
                    <dt className="text-slate-600">{consultationForm.memoLabel}</dt>
                    <dd className="whitespace-pre-wrap font-medium">{memo.trim()}</dd>
                  </div>
                )}
              </dl>
            )}

            <p className="mt-8 border-t border-slate-200 pt-5 text-base leading-relaxed text-slate-700">
              {legalNotice}
            </p>

            {phase !== 'done' ? (
              <form
                id="consult-form"
                className="mt-8 scroll-mt-32 border-t border-slate-200 pt-8 print:hidden"
                onSubmit={onSubmit}
                noValidate
                aria-busy={phase === 'submitting'}
              >
                <h4 className="font-serif text-2xl font-semibold">{consultationForm.title}</h4>
                <p className="mt-2 text-lg leading-relaxed text-slate-700">{consultationForm.description}</p>
                <div className="mt-5 rounded-xl bg-paper px-4 py-4">
                  <p className="text-lg font-semibold">{consultationForm.summaryTitle}</p>
                  <dl className="mt-3 space-y-3">
                    {answers.map((answer) => (
                      <div key={answer.title} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-3">
                        <dt className="text-base text-slate-600">{answer.title}</dt>
                        <dd className="text-lg font-medium">
                          {answer.labels.join(messageTemplate.valueSeparator)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="mt-5 grid gap-5">
                  <label className="block">
                    <span className="text-lg font-semibold">{consultationForm.nameLabel}</span>
                    <input
                      ref={nameRef}
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value)
                        setFormError(null)
                        setFormErrorField(null)
                      }}
                      name="name"
                      autoComplete="name"
                      maxLength={40}
                      disabled={phase === 'submitting'}
                      aria-invalid={formErrorField === 'name'}
                      placeholder={consultationForm.namePlaceholder}
                      className="mt-2 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg text-navy placeholder:text-slate-400 disabled:bg-slate-100"
                    />
                  </label>
                  <label className="block">
                    <span className="text-lg font-semibold">{consultationForm.phoneLabel}</span>
                    <input
                      ref={phoneRef}
                      value={phone}
                      onChange={(event) => {
                        setPhone(event.target.value)
                        setFormError(null)
                        setFormErrorField(null)
                      }}
                      name="tel"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={30}
                      disabled={phase === 'submitting'}
                      aria-invalid={formErrorField === 'phone'}
                      placeholder={consultationForm.phonePlaceholder}
                      className="mt-2 w-full rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg text-navy placeholder:text-slate-400 disabled:bg-slate-100"
                    />
                  </label>
                  <label className="block">
                    <span className="text-lg font-semibold">{consultationForm.memoLabel}</span>
                    <textarea
                      value={memo}
                      onChange={(event) => setMemo(event.target.value)}
                      name="memo"
                      rows={4}
                      maxLength={1000}
                      disabled={phase === 'submitting'}
                      placeholder={consultationForm.memoPlaceholder}
                      className="mt-2 w-full resize-y rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-lg leading-relaxed text-navy placeholder:text-slate-400 disabled:bg-slate-100"
                    />
                  </label>
                </div>
                {formError && (
                  <p role="alert" className="mt-4 text-lg font-medium text-gold-deep">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={phase === 'submitting'}
                  className="mt-6 flex min-h-14 w-full items-center justify-center rounded-xl bg-navy px-6 py-4 text-center text-lg font-semibold leading-snug text-white hover:bg-navy-deep disabled:cursor-wait disabled:opacity-70"
                >
                  {phase === 'submitting' ? consultationForm.submittingLabel : consultationForm.submitLabel}
                </button>
              </form>
            ) : (
              <div
                id="consult-success"
                className="mt-8 scroll-mt-32 rounded-2xl border border-gold-fill bg-cream px-5 py-6 print:hidden sm:px-6"
                role="status"
              >
                <h4 className="font-serif text-2xl font-semibold">{successCopy.title}</h4>
                <p className="mt-3 text-lg leading-relaxed text-slate-700">{successCopy.body}</p>
                <button
                  type="button"
                  onClick={onCopy}
                  className="mt-6 flex min-h-14 w-full items-center justify-center rounded-xl bg-navy px-6 py-4 text-center text-lg font-semibold leading-snug text-white hover:bg-navy-deep"
                >
                  {consultationSuccess.copyLabel}
                </button>
                <p className="mt-3 text-base leading-relaxed text-slate-700" aria-live="polite">
                  {copyState === 'copied'
                    ? consultationSuccess.copiedLabel
                    : copyState === 'failed'
                      ? consultationSuccess.copyFailed
                      : consultationSuccess.copyHint}
                </p>
                <PhoneLink className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-navy px-5 py-3 text-center text-lg font-semibold text-navy hover:bg-navy hover:text-white">
                  {consultationSuccess.callLabel}
                </PhoneLink>
                <label className="mt-6 block">
                  <span className="text-lg font-semibold">{consultationSuccess.previewLabel}</span>
                  <textarea
                    ref={previewRef}
                    readOnly
                    value={sentMessage}
                    rows={14}
                    aria-label={consultationSuccess.previewLabel}
                    onFocus={(event) => event.currentTarget.select()}
                    className="mt-2 w-full resize-y rounded-xl border-2 border-slate-300 bg-white px-4 py-3 text-base leading-relaxed text-navy"
                  />
                </label>
                <button
                  type="button"
                  onClick={editAgain}
                  className="mt-4 text-base font-semibold text-gold-deep underline decoration-gold-deep/40 underline-offset-4"
                >
                  {consultationSuccess.editLabel}
                </button>
              </div>
            )}
          </article>
        )}
      </div>
    </section>
  )
}
