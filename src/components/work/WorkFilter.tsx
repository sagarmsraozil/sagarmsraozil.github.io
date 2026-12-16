'use client'

import { type MouseEvent, type ReactNode, useState } from 'react'
import type { WorkFilter as WorkFilterOption, WorkFilterId, WorkTag } from '@/types/portfolio'
import styles from './WorkFilter.module.scss'

const { chips, chip, status } = styles

const ALL_FILTER: WorkFilterId = 'all'

interface WorkFilterPropsInterface {
  readonly filters: readonly WorkFilterOption[]
  readonly filterLabel: string
  readonly resultsLabel: string
  readonly cardTags: readonly (readonly WorkTag[])[]
  readonly children: ReactNode
}

function countShown(cardTags: readonly (readonly WorkTag[])[], filterId: WorkFilterId): number {
  if (filterId === ALL_FILTER) {
    return cardTags.length
  }
  return cardTags.filter((tags) => tags.some((tag) => tag === filterId)).length
}

function fillResultsLabel(template: string, shown: number, total: number): string {
  return template.replace('{shown}', String(shown)).replace('{total}', String(total))
}

/**
 * The chips and the one piece of state they set. The cards stay server-rendered as
 * children; the wrapper's data-filter attribute lets CSS hide the ones that don't match.
 */
const WorkFilter = (props: WorkFilterPropsInterface) => {
  const { filters, filterLabel, resultsLabel, cardTags, children } = props
  const [view, setView] = useState<{ activeFilter: WorkFilterId; hasChanged: boolean }>({
    activeFilter: ALL_FILTER,
    hasChanged: false,
  })

  const chipItems = filters.map(({ id, label }) => ({ id, label, isPressed: id === view.activeFilter }))
  const shown = countShown(cardTags, view.activeFilter)
  const resultsText = fillResultsLabel(resultsLabel, shown, cardTags.length)
  // Say nothing on first load; announce only after a chip is pressed.
  const statusText = view.hasChanged ? resultsText : ''

  function handleChipClick(event: MouseEvent<HTMLButtonElement>) {
    const pressedId = event.currentTarget.value
    const pressedFilter = filters.find(({ id }) => id === pressedId)
    if (pressedFilter === undefined) {
      return
    }
    setView({ activeFilter: pressedFilter.id, hasChanged: true })
  }

  return (
    <>
      <div className={chips} role="group" aria-label={filterLabel}>
        {chipItems.map(({ id, label, isPressed }) => (
          <button
            key={id}
            type="button"
            className={chip}
            value={id}
            aria-pressed={isPressed}
            title={label}
            onClick={handleChipClick}
          >
            {label}
          </button>
        ))}
      </div>
      <p className={status} role="status">
        {statusText}
      </p>
      <div data-filter={view.activeFilter}>{children}</div>
    </>
  )
}

export default WorkFilter
