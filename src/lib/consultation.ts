import {
  architectLine,
  consultationForm,
  messageTemplate,
  office,
  type StepId,
} from '../data/officeData'

/** 환경변수가 비어 있을 때 사용하는 웹 앱 주소. 끝은 반드시 /exec 입니다. */
const DEFAULT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbxc36Sn9AFrIE5hTSsHwQ0R5bcBC_L4BWD9Nvfw3sKEBl70Dz8XOJrnUgvhwMUaeqr9qg/exec'

export type Answer = {
  stepId: StepId
  title: string
  labels: string[]
  checkpoints: string[]
}

/** Code.gs 가 읽는 키와 1:1 로 맞춘 접수 본문입니다. */
export type ConsultationPayload = {
  name: string
  phone: string
  location: string
  buildingType: string[]
  violationType: string[]
  area: string
  approvalDate: string
  diagnosisResult: string
  message: string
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

function labelsFor(draft: ConsultationDraft, stepId: StepId): string[] {
  return draft.answers.find((answer) => answer.stepId === stepId)?.labels ?? []
}

function buildDiagnosisResult(answers: Answer[]): string {
  return answers
    .map((answer) => {
      const body = answer.labels
        .map((label, index) => {
          const checkpoint = answer.checkpoints[index]
          return checkpoint ? `${label}\n${checkpoint}` : label
        })
        .join('\n')
      return `${answer.title}\n${body}`
    })
    .join('\n\n')
}

export function buildPayload(draft: ConsultationDraft, message: string): ConsultationPayload {
  return {
    name: draft.clientName.trim(),
    phone: draft.clientPhone.trim(),
    location: labelsFor(draft, 'location')[0] ?? '',
    buildingType: labelsFor(draft, 'buildingUse'),
    violationType: labelsFor(draft, 'issues'),
    area: labelsFor(draft, 'scale')[0] ?? '',
    approvalDate: labelsFor(draft, 'violationPeriod')[0] ?? '',
    diagnosisResult: buildDiagnosisResult(draft.answers),
    message,
  }
}

/** 환경변수에 전체 주소가 있으면 그 주소를 쓰고, 없으면 기본 웹 앱 주소를 씁니다. */
export function resolveWebAppUrl(raw?: string): string {
  const configured = (raw ?? '').trim() || DEFAULT_WEB_APP_URL
  const withoutTrailingSlash = configured.replace(/\/+$/, '')
  return withoutTrailingSlash.endsWith('/exec')
    ? withoutTrailingSlash
    : `${withoutTrailingSlash}/exec`
}

/**
 * Apps Script 웹앱은 응답 리다이렉트 때문에 브라우저가 CORS 오류를 냅니다.
 * no-cors + text/plain 이면 사전 요청(preflight) 없이 JSON 문자열이 전달되고,
 * 응답 내용은 읽지 않습니다. 네트워크 예외는 호출한 쪽에서 재시도 안내로 처리합니다.
 */
export async function submitConsultation(payload: ConsultationPayload): Promise<DeliveryResult> {
  const url = resolveWebAppUrl(import.meta.env.VITE_GOOGLE_SCRIPT_URL)
  if (!url) return 'local'

  const signal =
    typeof AbortSignal !== 'undefined' && 'timeout' in AbortSignal
      ? AbortSignal.timeout(15000)
      : undefined
  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    signal,
  })
  return 'sent'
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
