import type { ReactNode } from 'react'
import type { BringIconName } from '@/types/portfolio'

/** The bring icons, plus struck: a circle with a slash for something not yet proven. */
export type LineIconName = BringIconName | 'struck'

const ICON_PATHS: Record<LineIconName, ReactNode> = {
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  roles: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0M16 11l2 2 4-4" />
    </>
  ),
  branch: <path d="M6 3v12M18 9v12M6 15a3 3 0 1 0 0 .1M18 9a3 3 0 1 0 0-.1M6 9c0 6 12 0 12 6" />,
  stages: <path d="M4 6h16M4 12h10M4 18h7" />,
  check: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  struck: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M6 18 18 6" />
    </>
  ),
}

interface LineIconPropsInterface {
  readonly name: LineIconName
  readonly className: string
}

/** A 24px line icon. Decoration only: the text beside it carries the meaning. */
const LineIcon = (props: LineIconPropsInterface) => {
  const { name, className } = props
  const paths = ICON_PATHS[name]

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths}
    </svg>
  )
}

export default LineIcon
