'use client'

import { type MouseEvent, useId, useRef, useState } from 'react'
import type { ResumeData } from '@/types/portfolio'
import styles from './ResumeDialogButton.module.scss'

const { trigger, dialog, bar, title, actions, download, close, frame } = styles

interface ResumeDialogButtonPropsInterface {
  readonly resume: ResumeData
}

/**
 * Opens the resume PDF in a native modal dialog. showModal() makes the rest of the
 * page inert, which keeps focus inside, and closing hands focus back to this button.
 */
const ResumeDialogButton = (props: ResumeDialogButtonPropsInterface) => {
  const { resume } = props
  const [view, setView] = useState({ isOpen: false })
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  function handleOpen() {
    setView({ isOpen: true })
    dialogRef.current?.showModal()
    // Start on Close, so Escape or Enter leaves at once and Tab reaches Download next.
    closeRef.current?.focus()
  }

  function handleCloseClick() {
    dialogRef.current?.close()
  }

  // Runs for the close button, Escape and a click on the backdrop alike.
  function handleDialogClose() {
    setView({ isOpen: false })
    triggerRef.current?.focus()
  }

  // The dialog has no padding, so a click whose target is the dialog itself hit the backdrop.
  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      dialogRef.current?.close()
    }
  }

  return (
    <>
      <button ref={triggerRef} type="button" className={trigger} title={resume.label} onClick={handleOpen}>
        {resume.label}
      </button>
      <dialog
        ref={dialogRef}
        className={dialog}
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        onClick={handleDialogClick}
      >
        <div className={bar}>
          <h2 id={titleId} className={title}>
            {resume.dialogTitle}
          </h2>
          <div className={actions}>
            <a className={download} href={resume.href} download title={resume.downloadLabel}>
              {resume.downloadLabel}
            </a>
            <button ref={closeRef} type="button" className={close} title={resume.closeLabel} onClick={handleCloseClick}>
              {resume.closeLabel}
            </button>
          </div>
        </div>
        {view.isOpen && <iframe className={frame} src={resume.href} title={resume.frameTitle} />}
      </dialog>
    </>
  )
}

export default ResumeDialogButton
