import type { AgentBlock } from '@/types/portfolio'
import styles from './AgentBlockArticle.module.scss'

const { block: blockClass, heading, meta, paragraph, lines, line, lineName, links, link, linkNote } = styles

const NOTE_SEPARATOR = ' · '

interface AgentBlockArticlePropsInterface {
  readonly block: AgentBlock
}

/** Ritulo, Slimes or the setup: what it is, named lines, then notes and links. */
const AgentBlockArticle = (props: AgentBlockArticlePropsInterface) => {
  const { block } = props
  const hasLines = block.items.length > 0
  const hasLinks = block.links.length > 0
  const linkItems = block.links.map(({ label, href, note }) => ({
    label,
    href,
    noteText: note === undefined ? '' : `${NOTE_SEPARATOR}${note}`,
  }))

  return (
    <article id={block.id} className={blockClass}>
      <div>
        <h3 className={heading}>{block.heading}</h3>
        <p className={meta}>{block.meta}</p>
      </div>
      {block.body.map((text) => (
        <p key={text} className={paragraph}>
          {text}
        </p>
      ))}
      {hasLines && (
        <dl className={lines}>
          {block.items.map(({ name, text }) => (
            <div key={name} className={line}>
              <dt className={lineName}>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      )}
      {block.notes.map((text) => (
        <p key={text} className={paragraph}>
          {text}
        </p>
      ))}
      {hasLinks && (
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
      )}
    </article>
  )
}

export default AgentBlockArticle
