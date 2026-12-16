import type { WorkCardData, WorkStatusKind } from '@/types/portfolio'
import Figure from '@/components/figures/Figure'
import styles from './WorkCard.module.scss'

const {
  card,
  figure,
  title,
  where,
  total,
  status,
  statusLive,
  statusStopped,
  statusPreLaunch,
  details,
  summary,
  summaryContext,
  bullets,
  stack,
  links,
  link,
  linkNote,
} = styles

const STATUS_CLASS: Record<WorkStatusKind, string> = {
  live: `${status} ${statusLive}`,
  stopped: `${status} ${statusStopped}`,
  preLaunch: `${status} ${statusPreLaunch}`,
}

const STACK_SEPARATOR = ', '
const NOTE_SEPARATOR = ' · '

interface WorkCardPropsInterface {
  readonly card: WorkCardData
  readonly detailsLabel: string
}

/** One piece of work. The figure repeats the title's fact, so it's hidden from screen readers. */
const WorkCard = (props: WorkCardPropsInterface) => {
  const { card: work, detailsLabel } = props
  const statusClass = STATUS_CLASS[work.status.kind]
  const summaryContextText = `, ${work.title}`
  const hasStack = work.stack.length > 0
  const stackLine = work.stack.join(STACK_SEPARATOR)
  const linkItems = work.links.map(({ label, href, note }) => ({
    label,
    href,
    noteText: note === undefined ? '' : `${NOTE_SEPARATOR}${note}`,
  }))

  return (
    <article className={card}>
      <div className={figure}>
        <Figure name={work.figure} variant="decorative" />
      </div>
      <h3 className={title}>{work.title}</h3>
      <p className={where}>{work.where}</p>
      <p className={total}>{work.total}</p>
      <p className={statusClass}>{work.status.label}</p>
      <details className={details}>
        <summary className={summary} title={detailsLabel}>
          {detailsLabel}
          <span className={summaryContext}>{summaryContextText}</span>
        </summary>
        <ul className={bullets}>
          {work.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        {hasStack && <p className={stack}>{stackLine}</p>}
        <ul className={links}>
          {linkItems.map(({ label, href, noteText }) => (
            <li key={href}>
              <a className={link} href={href} title={label}>
                {label}
              </a>
              <span className={linkNote}>{noteText}</span>
            </li>
          ))}
        </ul>
      </details>
    </article>
  )
}

export default WorkCard
