import { useId } from 'react'
import type { ContactData, ResumeData } from '@/types/portfolio'
import CopyEmailButton from './CopyEmailButton'
import styles from './ContactCard.module.scss'

const { card, heading, terms, reassurance, rows, row, term, value } = styles

interface ContactCardPropsInterface {
  readonly contact: ContactData
  readonly resumeHref: ResumeData['href']
}

/** The floating card beside the listing, from the desktop width up. */
const ContactCard = (props: ContactCardPropsInterface) => {
  const { contact, resumeHref } = props
  const headingId = useId()
  const { card: cardData } = contact

  return (
    <aside className={card} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {cardData.heading}
      </h2>
      <p className={terms}>{cardData.terms}</p>
      <CopyEmailButton
        email={contact.email}
        copyLabel={contact.copyLabel}
        copiedLabel={contact.copiedLabel}
        copiedAnnouncement={contact.copiedAnnouncement}
        variant="stretch"
      />
      <p className={reassurance}>{contact.reassurance}</p>
      <dl className={rows}>
        {cardData.rows.map(({ term: termText, value: valueText }) => (
          <div key={termText} className={row}>
            <dt className={term}>{termText}</dt>
            <dd className={value}>{valueText}</dd>
          </div>
        ))}
        <div className={row}>
          <dt className={term}>{cardData.resumeTerm}</dt>
          <dd className={value}>
            <a href={resumeHref} title={cardData.resumeLabel}>
              {cardData.resumeLabel}
            </a>
          </dd>
        </div>
      </dl>
    </aside>
  )
}

export default ContactCard
