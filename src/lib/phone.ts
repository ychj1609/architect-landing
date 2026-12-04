export function toTelHref(phoneDisplay: string): string {
  return `tel:${phoneDisplay.replace(/[^\d+]/g, '')}`
}
