import type { ReactNode } from 'react'
import { office } from '../data/officeData'
import { toTelHref } from '../lib/phone'

type PhoneLinkProps = {
  className?: string
  children: ReactNode
  ariaLabel?: string
}

export function PhoneLink({ className, children, ariaLabel }: PhoneLinkProps) {
  return (
    <a className={className} href={toTelHref(office.phoneDisplay)} aria-label={ariaLabel}>
      {children}
    </a>
  )
}
