import { useId } from 'react'
import type { WorkData } from '@/types/portfolio'
import WorkCard from './WorkCard'
import WorkFilter from './WorkFilter'
import styles from './WorkSection.module.scss'

const { section, heading, intro, grid, gridItem } = styles

const TAG_SEPARATOR = ' '

interface WorkSectionPropsInterface {
  readonly work: WorkData
}

const WorkSection = (props: WorkSectionPropsInterface) => {
  const { work } = props
  const headingId = useId()
  const cardTags = work.cards.map(({ tags }) => tags)
  const cardItems = work.cards.map((card) => ({ card, tagList: card.tags.join(TAG_SEPARATOR) }))

  return (
    <section id="work" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {work.heading}
      </h2>
      <p className={intro}>{work.intro}</p>
      <WorkFilter
        filters={work.filters}
        filterLabel={work.filterLabel}
        resultsLabel={work.resultsLabel}
        cardTags={cardTags}
      >
        {/* role="list": list-style none drops the list role in Safari */}
        <ul className={grid} role="list">
          {cardItems.map(({ card, tagList }) => (
            <li key={card.id} className={gridItem} data-tags={tagList}>
              <WorkCard card={card} detailsLabel={work.detailsLabel} />
            </li>
          ))}
        </ul>
      </WorkFilter>
    </section>
  )
}

export default WorkSection
