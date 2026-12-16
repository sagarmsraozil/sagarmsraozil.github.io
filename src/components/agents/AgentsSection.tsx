import { useId } from 'react'
import type { AgentsData } from '@/types/portfolio'
import AgentBlockArticle from './AgentBlockArticle'
import styles from './AgentsSection.module.scss'

const { section, heading, intro, blocks } = styles

interface AgentsSectionPropsInterface {
  readonly agents: AgentsData
}

const AgentsSection = (props: AgentsSectionPropsInterface) => {
  const { agents } = props
  const headingId = useId()

  return (
    <section id="agents" className={section} aria-labelledby={headingId}>
      <h2 id={headingId} className={heading}>
        {agents.heading}
      </h2>
      <p className={intro}>{agents.intro}</p>
      <div className={blocks}>
        {agents.blocks.map((block) => (
          <AgentBlockArticle key={block.id} block={block} />
        ))}
      </div>
    </section>
  )
}

export default AgentsSection
