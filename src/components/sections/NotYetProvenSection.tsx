import { useId } from 'react'
import type { NotYetProvenData } from '@/types/portfolio'
import LineIcon from '@/components/ui/LineIcon'
import styles from './NotYetProvenSection.module.scss'

const { section, heading, list, item, icon, claim } = styles

const REASON_SEPARATOR = ' · '

interface NotYetProvenSectionPropsInterface {
  readonly notYetProven: NotYetProvenData
}

/** Each claim is struck through and explained in place. The s element isn't announced, so the reason carries it. */
const NotYetProvenSection = (props: NotYetProvenSectionPropsInterface) => {
  const { notYetProven } = props
  const headingId = useId()
  const items = notYetProven.items.map(({ claim: claimText, reason }) => ({
    claimText,
    reasonText: `${REASON_SEPARATOR}${reason}`,
  }))

  return (
    <section id="not-yet-proven" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {notYetProven.heading}
      </h2>
      <ul className={list}>
        {items.map(({ claimText, reasonText }) => (
          <li key={claimText} className={item}>
            <LineIcon name="struck" className={icon} />
            <p>
              <s className={claim}>{claimText}</s>
              {reasonText}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default NotYetProvenSection
