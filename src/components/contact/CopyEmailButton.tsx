'use client'

import { useRef, useState } from 'react'
import styles from './CopyEmailButton.module.scss'

const { button, buttonStretch, buttonCompact, status } = styles

// How long the button says "Copied" before it goes back.
const COPIED_DISPLAY_MS = 2000

/** stretch: fills its column. standard: its own width, full width on a phone. compact: the docked bar. */
type CopyEmailButtonVariant = 'stretch' | 'standard' | 'compact'

const VARIANT_CLASS: Record<CopyEmailButtonVariant, string> = {
  stretch: `${button} ${buttonStretch}`,
  standard: button,
  compact: `${button} ${buttonCompact}`,
}

interface CopyEmailButtonPropsInterface {
  readonly email: string
  readonly copyLabel: string
  readonly copiedLabel: string
  readonly copiedAnnouncement: string
  readonly variant: CopyEmailButtonVariant
}

/** The one accent-coloured action. Where the clipboard isn't available, it opens the mail app instead. */
const CopyEmailButton = (props: CopyEmailButtonPropsInterface) => {
  const { email, copyLabel, copiedLabel, copiedAnnouncement, variant } = props
  const [view, setView] = useState({ isCopied: false })
  const timerRef = useRef<number | undefined>(undefined)

  const buttonClass = VARIANT_CLASS[variant]
  const label = view.isCopied ? copiedLabel : copyLabel
  const announcement = view.isCopied ? copiedAnnouncement : ''

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      window.location.href = `mailto:${email}`
      return
    }
    setView({ isCopied: true })
    // A second click restarts the wait instead of stacking a second timer.
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setView({ isCopied: false }), COPIED_DISPLAY_MS)
  }

  return (
    <>
      <button type="button" className={buttonClass} title={label} onClick={handleClick}>
        {label}
      </button>
      <span className={status} role="status">
        {announcement}
      </span>
    </>
  )
}

export default CopyEmailButton
