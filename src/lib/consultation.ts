import {
  architectLine,
  consultationForm,
  messageTemplate,
  office,
  submissionKeys,
} from '../data/officeData'

export type Answer = {
  title: string
  labels: string[]
}

export type DeliveryResult = 'sent' | 'local' | 'failed'

export type ConsultationDraft = {
  clientName: string
  clientPhone: string
  memo: string
  submittedAt: string
  answers: Answer[]
}

function fill(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '')
}

function formatMessageField(title: string, labels: string[]): string {
  if (labels.length <= 1) {
    return fill(messageTemplate.fieldLine, {
      label: title,
      value: labels[0] ?? '',
    })
  }

  const bullets = labels
    .map((label) => `${messageTemplate.bullet}${label}`)
    .join('\n')
  return `${title}:\n${bullets}`
}

export function formatKoreanDateTime(date: Date): string {
  return new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Seoul',
  }).format(date)
}

export function buildConsultationMessage(draft: ConsultationDraft): string {
  const memo = draft.memo.trim() || messageTemplate.emptyMemo
  const lines = [
    fill(messageTemplate.heading, { officeName: office.name }),
    fill(messageTemplate.architect, { architectLine }),
    fill(messageTemplate.officePhone, { phone: office.phoneDisplay }),
    '',
    messageTemplate.clientHeading,
    fill(messageTemplate.fieldLine, {
      label: consultationForm.nameLabel,
      value: draft.clientName.trim(),
    }),
    fill(messageTemplate.fieldLine, {
      label: consultationForm.phoneLabel,
      value: draft.clientPhone.trim(),
    }),
    '',
    messageTemplate.diagnosisHeading,
    ...draft.answers.map((answer) => formatMessageField(answer.title, answer.labels)),
    '',
    messageTemplate.memoHeading,
    memo,
    '',
    fill(messageTemplate.sentAt, { sentAt: draft.submittedAt }),
  ]

  return lines.join('\n')
}

export function buildPayload(draft: ConsultationDraft, message: string): Record<string, string> {
  const payload: Record<string, string> = {
    [submissionKeys.office]: office.name,
    [submissionKeys.architect]: architectLine,
    [submissionKeys.officePhone]: office.phoneDisplay,
    [submissionKeys.source]: submissionKeys.sourceValue,
    [consultationForm.nameLabel]: draft.clientName.trim(),
    [consultationForm.phoneLabel]: draft.clientPhone.trim(),
    [consultationForm.memoLabel]: draft.memo.trim(),
    [submissionKeys.submittedAt]: draft.submittedAt,
    [submissionKeys.message]: message,
  }

  for (const answer of draft.answers) {
    payload[answer.title] = answer.labels.join(messageTemplate.valueSeparator)
  }

  return payload
}

/**
 * Apps Script 웹앱은 응답 리다이렉트 때문에 브라우저가 CORS 오류를 냅니다.
 * no-cors + text/plain 이면 사전 요청(preflight) 없이 JSON 문자열이 전달되고,
 * 응답 내용은 읽지 않습니다. 주소가 비어 있으면 요청 자체를 하지 않습니다.
 */
export async function submitConsultation(
  payload: Record<string, string>,
): Promise<DeliveryResult> {
  const url = (import.meta.env.VITE_GOOGLE_SCRIPT_URL ?? '').trim()
  if (!url) return 'local'

  try {
    const signal =
      typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
        ? AbortSignal.timeout(15000)
        : undefined
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      cache: 'no-store',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      signal,
    })
    return 'sent'
  } catch {
    return 'failed'
  }
}

export async function copyText(
  text: string,
  source?: HTMLTextAreaElement | null,
): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // 권한 거부 등은 화면에 있는 글을 선택해 한 번 더 복사합니다.
  }

  const area = source ?? document.createElement('textarea')
  const created = !source
  if (created) {
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '0'
    area.style.left = '0'
    document.body.appendChild(area)
  }

  try {
    area.focus()
    area.select()
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    if (created && area.parentNode) area.parentNode.removeChild(area)
  }
}
