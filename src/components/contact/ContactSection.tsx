import { useId } from 'react'
import type { ContactData } from '@/types/portfolio'
import CopyEmailButton from './CopyEmailButton'
import styles from './ContactSection.module.scss'

const { band, inner, heading, body, action, small, links, link } = styles

interface ContactSectionPropsInterface {
  readonly contact: ContactData
}

/** The close of the page, on a light band. It's the contact for every width. */
const ContactSection = (props: ContactSectionPropsInterface) => {
  const { contact } = props
  const headingId = useId()
  const { section } = contact
  const mailtoHref = `mailto:${contact.email}`

  return (
    <section id="contact" className={band} aria-labelledby={headingId}>
      <div className={inner}>
        <div>
          <h2 id={headingId} className={heading}>
            {section.heading}
          </h2>
          <p className={body}>{section.body}</p>
        </div>
        <div className={action}>
          <CopyEmailButton
            email={contact.email}
            copyLabel={contact.copyLabel}
            copiedLabel={contact.copiedLabel}
            copiedAnnouncement={contact.copiedAnnouncement}
            variant="standard"
          />
          <p className={small}>{contact.reassurance}</p>
          <p className={links}>
            {section.emailPrefix}{' '}
            <a className={link} href={mailtoHref} title={contact.email}>
              {contact.email}
            </a>
          </p>
          <p className={links}>
            <a className={link} href={section.resumeHref} title={section.resumeLabel}>
              {section.resumeLabel}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
