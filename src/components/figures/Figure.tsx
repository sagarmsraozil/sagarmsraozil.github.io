import type { ReactNode } from 'react'
import type { FigureName } from '@/types/portfolio'
import styles from './Figure.module.scss'

// Every number drawn here is a recorded fact from the resume.
const MERGED_PULL_REQUESTS = 124
const PULL_REQUESTS_PER_ROW = 16
const SLIMES_STAGES = 7
const JOBSS_ROLES = 4
const PADDLE_FLOW = ['Learner', 'Paddle', 'Webhook', 'Access'] as const

const {
  figure,
  boxWash,
  boxWashWarm,
  boxWashCool,
  text,
  wash,
  washWarm,
  washCool,
  primary,
  primaryLine,
  highlight,
  cool,
  coolLine,
  ink,
  inkLine,
  paper,
  faintLine,
  hairline,
  toneInk,
  toneMuted,
  tonePaper,
} = styles

/** labelled: the figure is the only place its fact is said. decorative: a nearby title says it. */
type FigureVariant = 'labelled' | 'decorative'
type TextTone = 'ink' | 'muted' | 'paper'

const TONE_CLASS: Record<TextTone, string> = {
  ink: toneInk,
  muted: toneMuted,
  paper: tonePaper,
}

// The svg box takes its figure's wash, so a cell of another shape shows no band around it.
const FIGURE_CLASS: Record<FigureName, string> = {
  ledger: `${figure} ${boxWash}`,
  paddle: `${figure} ${boxWashWarm}`,
  pullRequests: `${figure} ${boxWash}`,
  slimes: `${figure} ${boxWashWarm}`,
  roles: `${figure} ${boxWashCool}`,
  search: `${figure} ${boxWashCool}`,
}

const FIGURE_LABEL: Record<FigureName, string> = {
  ledger: 'Two buyers reach for the last unit. The row lock lets one through, and the other waits.',
  paddle: 'Learner, Paddle checkout, webhook, access granted. Over 100,000 paid learners pay through it.',
  pullRequests: `${MERGED_PULL_REQUESTS} squares, one per pull request merged on Ritulo, with two agents at a time and 16 decision records.`,
  slimes: `40 skills chained in ${SLIMES_STAGES} stages, from planning a task to the check before merge.`,
  roles: `${JOBSS_ROLES} roles, all checked against one permission model.`,
  search: 'The rubbish removal website. Its owner reports 20% more traffic.',
}

// Caption sizes in the 400-wide drawing. A figure can render at 290px wide, so 16 lands near 12px.
const CAPTION_SIZE = 16
const STEP_SIZE = 14

interface FigureTextPropsInterface {
  readonly x: number
  readonly y: number
  readonly size?: number
  readonly weight?: number
  readonly tone?: TextTone
  readonly anchor?: 'start' | 'middle' | 'end'
  readonly children: ReactNode
}

const FigureText = (props: FigureTextPropsInterface) => {
  const { x, y, size = 14, weight = 500, tone = 'ink', anchor = 'middle', children } = props
  const textClass = `${text} ${TONE_CLASS[tone]}`

  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} className={textClass}>
      {children}
    </text>
  )
}

const LedgerFigure = () => (
  <>
    <rect width="400" height="300" className={wash} />
    <circle cx="70" cy="100" r="22" className={primary} />
    <FigureText x={70} y={105} tone="paper">A</FigureText>
    <circle cx="70" cy="200" r="22" strokeWidth="2" strokeDasharray="4 4" className={`${paper} ${faintLine}`} />
    <FigureText x={70} y={205} tone="muted">B</FigureText>
    <path d="M96 100 H232" strokeWidth="3" className={primaryLine} />
    <path d="M226 94 l8 6 -8 6" fill="none" strokeWidth="3" className={primaryLine} />
    <path d="M96 200 H170" strokeWidth="3" strokeDasharray="6 6" className={faintLine} />
    <rect x="236" y="72" width="120" height="56" rx="12" strokeWidth="2" className={`${paper} ${inkLine}`} />
    <FigureText x={296} y={98} size={16}>1 left → 0</FigureText>
    <FigureText x={296} y={117} size={STEP_SIZE} weight={400} tone="muted">row locked</FigureText>
    <rect x="178" y="186" width="28" height="22" rx="4" className={ink} />
    <path d="M184 186 v-8 a8 8 0 0 1 16 0 v8" fill="none" strokeWidth="3" className={inkLine} />
    <FigureText x={300} y={205} size={CAPTION_SIZE} weight={400} tone="muted">B waits, reads 0</FigureText>
    <FigureText x={200} y={268} size={CAPTION_SIZE} weight={400} tone="muted">SELECT … FOR UPDATE</FigureText>
  </>
)

const paddleSteps = PADDLE_FLOW.map((step, index) => {
  const isLast = index === PADDLE_FLOW.length - 1
  const x = 20 + index * 94
  return {
    step,
    x,
    textX: x + 40,
    isLast,
    connector: `M${x + 80} 140 h14`,
    boxStrokeWidth: isLast ? 0 : 1.5,
    boxClass: isLast ? highlight : `${paper} ${inkLine}`,
  }
})

const PaddleFigure = () => (
  <>
    <rect width="400" height="300" className={washWarm} />
    <FigureText x={200} y={72} size={34} weight={600}>100,000+</FigureText>
    <FigureText x={200} y={98} size={CAPTION_SIZE} weight={400} tone="muted">paid learners pay through it</FigureText>
    {paddleSteps.map(({ step, x, textX, isLast, connector, boxStrokeWidth, boxClass }) => (
      <g key={step}>
        <rect x={x} y="118" width="80" height="44" rx="10" strokeWidth={boxStrokeWidth} className={boxClass} />
        <FigureText x={textX} y={145} size={STEP_SIZE}>{step}</FigureText>
        {!isLast && <path d={connector} strokeWidth="2" className={inkLine} />}
      </g>
    ))}
    <FigureText x={200} y={222} size={CAPTION_SIZE} weight={400} tone="muted">Programiz Pro · 2021–23</FigureText>
  </>
)

const pullRequestTitle = `${MERGED_PULL_REQUESTS} pull requests merged`

// A fixed grid generated from one count: the position is the identity, so it keys each square.
const pullRequestSquares = Array.from({ length: MERGED_PULL_REQUESTS }, (_, index) => {
  const x = 64 + (index % PULL_REQUESTS_PER_ROW) * 17
  const y = 56 + Math.floor(index / PULL_REQUESTS_PER_ROW) * 17
  return { key: `${x}-${y}`, x, y, opacity: 0.55 + (index / MERGED_PULL_REQUESTS) * 0.45 }
})

const PullRequestsFigure = () => (
  <>
    <rect width="400" height="300" className={wash} />
    <FigureText x={64} y={38} size={18} anchor="start">{pullRequestTitle}</FigureText>
    {pullRequestSquares.map(({ key, x, y, opacity }) => (
      <rect key={key} x={x} y={y} width="13" height="13" rx="3" opacity={opacity} className={primary} />
    ))}
    <FigureText x={64} y={232} size={CAPTION_SIZE} weight={400} tone="muted" anchor="start">
      Ritulo · two agents at a time
    </FigureText>
    <FigureText x={64} y={256} size={CAPTION_SIZE} weight={400} tone="muted" anchor="start">
      16 decision records
    </FigureText>
  </>
)

const slimesTitle = `40 skills · ${SLIMES_STAGES} stages`

const slimesStages = Array.from({ length: SLIMES_STAGES }, (_, index) => {
  const isFirst = index === 0
  const isLast = index === SLIMES_STAGES - 1
  const cx = 50 + index * 50
  return {
    key: `stage-${cx}`,
    cx,
    radius: isFirst || isLast ? 14 : 10,
    stageClass: isLast ? `${highlight} ${inkLine}` : `${paper} ${inkLine}`,
  }
})

const SlimesFigure = () => (
  <>
    <rect width="400" height="300" className={washWarm} />
    <FigureText x={200} y={72} size={22} weight={600}>{slimesTitle}</FigureText>
    <path d="M50 150 H350" strokeWidth="2" className={inkLine} />
    {slimesStages.map(({ key, cx, radius, stageClass }) => (
      <circle key={key} cx={cx} cy="150" r={radius} strokeWidth="2" className={stageClass} />
    ))}
    <FigureText x={50} y={194} size={CAPTION_SIZE} weight={400} tone="muted">plan</FigureText>
    <FigureText x={340} y={194} size={CAPTION_SIZE} weight={400} tone="muted">pre-merge</FigureText>
    <FigureText x={200} y={252} size={CAPTION_SIZE} weight={400} tone="muted">Slimes · private</FigureText>
  </>
)

const rolesCaption = `${JOBSS_ROLES} roles · 1 permission model · Jobss.ai`

const roleRows = Array.from({ length: JOBSS_ROLES }, (_, index) => {
  const y = 80 + index * 40
  return { key: `role-${index + 1}`, label: `role ${index + 1}`, y, labelY: y + 5, line: `M133 ${y} L246 140` }
})

const RolesFigure = () => (
  <>
    <rect width="400" height="300" className={washCool} />
    {roleRows.map(({ key, label, y, labelY, line }) => (
      <g key={key}>
        <FigureText x={100} y={labelY} size={STEP_SIZE} weight={400} tone="muted" anchor="end">{label}</FigureText>
        <circle cx="122" cy={y} r="11" className={cool} />
        <path d={line} strokeWidth="2" className={coolLine} />
      </g>
    ))}
    <rect x="246" y="112" width="128" height="56" rx="12" strokeWidth="2" className={`${paper} ${inkLine}`} />
    <FigureText x={310} y={136} size={16}>1 permission</FigureText>
    <FigureText x={310} y={156} size={16}>model</FigureText>
    <FigureText x={200} y={264} size={CAPTION_SIZE} weight={400} tone="muted">{rolesCaption}</FigureText>
  </>
)

const browserDots = [64, 76, 88]

const SearchFigure = () => (
  <>
    <rect width="400" height="300" className={washCool} />
    <rect x="48" y="44" width="304" height="212" rx="12" strokeWidth="1.5" className={`${paper} ${inkLine}`} />
    <path d="M48 70 H352" className={faintLine} />
    {browserDots.map((cx) => (
      <circle key={cx} cx={cx} cy="57" r="4" className={hairline} />
    ))}
    <rect x="68" y="90" width="150" height="14" rx="4" className={ink} />
    <rect x="68" y="112" width="210" height="8" rx="4" className={hairline} />
    <rect x="68" y="126" width="180" height="8" rx="4" className={hairline} />
    <rect x="68" y="150" width="88" height="28" rx="14" className={cool} />
    <FigureText x={200} y={226} size={CAPTION_SIZE} weight={400} tone="muted">+20% traffic, owner-reported</FigureText>
  </>
)

const FIGURE_DRAWING: Record<FigureName, () => ReactNode> = {
  ledger: LedgerFigure,
  paddle: PaddleFigure,
  pullRequests: PullRequestsFigure,
  slimes: SlimesFigure,
  roles: RolesFigure,
  search: SearchFigure,
}

interface FigurePropsInterface {
  readonly name: FigureName
  readonly variant: FigureVariant
}

const Figure = (props: FigurePropsInterface) => {
  const { name, variant } = props
  const Drawing = FIGURE_DRAWING[name]
  const figureClass = FIGURE_CLASS[name]

  switch (variant) {
    case 'decorative':
      return (
        <svg viewBox="0 0 400 300" className={figureClass} aria-hidden="true" focusable="false">
          <Drawing />
        </svg>
      )
    case 'labelled': {
      const label = FIGURE_LABEL[name]
      return (
        <svg viewBox="0 0 400 300" className={figureClass} role="img" aria-label={label}>
          <Drawing />
        </svg>
      )
    }
    default: {
      const unhandled: never = variant
      return unhandled
    }
  }
}

export default Figure
