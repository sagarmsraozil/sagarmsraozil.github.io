import { useId } from 'react'
import type { EducationData } from '@/types/portfolio'
import styles from './EducationSection.module.scss'

const { section, heading, list, institution, detail } = styles

const DETAIL_SEPARATOR = ' · '

interface EducationSectionPropsInterface {
  readonly education: EducationData
}

const EducationSection = (props: EducationSectionPropsInterface) => {
  const { education } = props
  const headingId = useId()
  const entries = education.entries.map(({ institution: institutionName, degree, place, finished, url }) => ({
    institutionName,
    url,
    detailText: [degree, place, finished].join(DETAIL_SEPARATOR),
  }))

  return (
    <section id="education" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {education.heading}
      </h2>
      <ul className={list}>
        {entries.map(({ institutionName, url, detailText }) => (
          <li key={url}>
            <a className={institution} href={url} title={institutionName}>
              {institutionName}
            </a>
            <p className={detail}>{detailText}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EducationSection
