import type { ContactData } from '@/types/portfolio'
import CopyEmailButton from './CopyEmailButton'
import styles from './ContactDock.module.scss'

const { dock, text, title, note } = styles

interface ContactDockPropsInterface {
  readonly contact: ContactData
}

/** The contact card, docked to the bottom of a phone screen. */
const ContactDock = (props: ContactDockPropsInterface) => {
  const { contact } = props

  return (
    <aside className={dock} aria-label={contact.dock.label}>
      <p className={text}>
        <span className={title}>{contact.dock.title}</span>
        <span className={note}>{contact.dock.note}</span>
      </p>
      <CopyEmailButton
        email={contact.email}
        copyLabel={contact.copyLabel}
        copiedLabel={contact.copiedLabel}
        copiedAnnouncement={contact.copiedAnnouncement}
        variant="compact"
      />
    </aside>
  )
}

export default ContactDock
