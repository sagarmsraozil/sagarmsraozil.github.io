import { useId } from 'react'
import type { ReferencesData } from '@/types/portfolio'
import styles from './ReferencesSection.module.scss'

const { section, heading, list, person, avatar, name, role, closing } = styles

interface ReferencesSectionPropsInterface {
  readonly references: ReferencesData
}

const ReferencesSection = (props: ReferencesSectionPropsInterface) => {
  const { references } = props
  const headingId = useId()

  return (
    <section id="references" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {references.heading}
      </h2>
      <ul className={list}>
        {references.people.map(({ name: personName, initials, role: personRole, linkedinUrl }) => (
          <li key={linkedinUrl} className={person}>
            <span className={avatar} aria-hidden="true">
              {initials}
            </span>
            <div>
              <a className={name} href={linkedinUrl} title={personName}>
                {personName}
              </a>
              <p className={role}>{personRole}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className={closing}>{references.closing}</p>
    </section>
  )
}

export default ReferencesSection
