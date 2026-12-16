import { useId } from 'react'
import type { BringData } from '@/types/portfolio'
import LineIcon from '@/components/ui/LineIcon'
import styles from './BringSection.module.scss'

const { section, heading, list, item, icon, itemTitle, itemDetail } = styles

interface BringSectionPropsInterface {
  readonly bring: BringData
}

const BringSection = (props: BringSectionPropsInterface) => {
  const { bring } = props
  const headingId = useId()

  return (
    <section id="bring" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {bring.heading}
      </h2>
      <ul className={list}>
        {bring.items.map(({ icon: iconName, title, detail }) => (
          <li key={title} className={item}>
            <LineIcon name={iconName} className={icon} />
            <div>
              <p className={itemTitle}>{title}</p>
              <p className={itemDetail}>{detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BringSection
