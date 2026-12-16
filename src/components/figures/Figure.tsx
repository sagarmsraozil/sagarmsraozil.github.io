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
  pullRequests: '124 squares, one per pull request merged on Ritulo.',
  slimes: '40 skills chained in seven stages, from planning a task to the check before merge.',
  roles: 'Four roles, all checked against one permission model.',
  search: 'The rubbish removal website. Its owner reports 20% more traffic.',
}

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
    <FigureText x={296} y={98}>1 left → 0</FigureText>
    <FigureText x={296} y={116} size={12} weight={400} tone="muted">row locked</FigureText>
    <rect x="178" y="186" width="28" height="22" rx="4" className={ink} />
    <path d="M184 186 v-8 a8 8 0 0 1 16 0 v8" fill="none" strokeWidth="3" className={inkLine} />
    <FigureText x={296} y={205} size={13} weight={400} tone="muted">B waits, then reads 0</FigureText>
    <FigureText x={200} y={268} size={13} weight={400} tone="muted">SELECT … FOR UPDATE</FigureText>
  </>
)

const paddleSteps = PADDLE_FLOW.map((step, index) => {
  const isLast = index === PADDLE_FLOW.length - 1
  return {
    step,
    x: 20 + index * 94,
    isLast,
    boxStrokeWidth: isLast ? 0 : 1.5,
    boxClass: isLast ? highlight : `${paper} ${inkLine}`,
  }
})

const PaddleFigure = () => (
  <>
    <rect width="400" height="300" className={washWarm} />
    <FigureText x={200} y={72} size={34} weight={600}>100,000+</FigureText>
    <FigureText x={200} y={96} size={13} weight={400} tone="muted">paid learners pay through it</FigureText>
    {paddleSteps.map(({ step, x, isLast, boxStrokeWidth, boxClass }) => (
      <g key={step}>
        <rect
          x={x}
          y="118"
          width="80"
          height="44"
          rx="10"
          strokeWidth={boxStrokeWidth}
          className={boxClass}
        />
        <FigureText x={x + 40} y={145} size={13}>{step}</FigureText>
        {!isLast && <path d={`M${x + 80} 140 h14`} strokeWidth="2" className={inkLine} />}
      </g>
    ))}
    <FigureText x={200} y={222} size={13} weight={400} tone="muted">Programiz Pro · 2021–23</FigureText>
  </>
)

const pullRequestSquares = Array.from({ length: MERGED_PULL_REQUESTS }, (_, index) => ({
  key: index,
  x: 64 + (index % PULL_REQUESTS_PER_ROW) * 17,
  y: 60 + Math.floor(index / PULL_REQUESTS_PER_ROW) * 17,
  opacity: 0.55 + (index / MERGED_PULL_REQUESTS) * 0.45,
}))

const PullRequestsFigure = () => (
  <>
    <rect width="400" height="300" className={wash} />
    <FigureText x={64} y={40} size={15} anchor="start">{`${MERGED_PULL_REQUESTS} pull requests merged`}</FigureText>
    {pullRequestSquares.map(({ key, x, y, opacity }) => (
      <rect key={key} x={x} y={y} width="13" height="13" rx="3" opacity={opacity} className={primary} />
    ))}
    <FigureText x={64} y={222} size={12} weight={400} tone="muted" anchor="start">
      Ritulo · under three months · two agents at a time
    </FigureText>
    <FigureText x={64} y={242} size={12} weight={400} tone="muted" anchor="start">16 decision records</FigureText>
  </>
)

const slimesStages = Array.from({ length: SLIMES_STAGES }, (_, index) => {
  const isFirst = index === 0
  const isLast = index === SLIMES_STAGES - 1
  return {
    key: index,
    cx: 50 + index * 50,
    radius: isFirst || isLast ? 14 : 10,
    stageClass: isLast ? `${highlight} ${inkLine}` : `${paper} ${inkLine}`,
  }
})

const SlimesFigure = () => (
  <>
    <rect width="400" height="300" className={washWarm} />
    <FigureText x={200} y={70} size={18} weight={600}>{`40 skills · ${SLIMES_STAGES} stages`}</FigureText>
    <path d="M50 150 H350" strokeWidth="2" className={inkLine} />
    {slimesStages.map(({ key, cx, radius, stageClass }) => (
      <circle key={key} cx={cx} cy="150" r={radius} strokeWidth="2" className={stageClass} />
    ))}
    <FigureText x={50} y={190} size={12} weight={400} tone="muted">plan</FigureText>
    <FigureText x={350} y={190} size={12} weight={400} tone="muted">pre-merge</FigureText>
    <FigureText x={200} y={250} size={12} weight={400} tone="muted">Slimes · private</FigureText>
  </>
)

const roleRows = Array.from({ length: JOBSS_ROLES }, (_, index) => ({
  key: index,
  label: `role ${index + 1}`,
  y: 84 + index * 40,
}))

const RolesFigure = () => (
  <>
    <rect width="400" height="300" className={washCool} />
    {roleRows.map(({ key, label, y }) => (
      <g key={key}>
        <FigureText x={96} y={y + 5} size={12} weight={400} tone="muted" anchor="end">{label}</FigureText>
        <circle cx="122" cy={y} r="11" className={cool} />
        <path d={`M133 ${y} L246 144`} strokeWidth="2" className={coolLine} />
      </g>
    ))}
    <rect x="246" y="116" width="120" height="56" rx="12" strokeWidth="2" className={`${paper} ${inkLine}`} />
    <FigureText x={306} y={140}>1 permission</FigureText>
    <FigureText x={306} y={158}>model</FigureText>
    <FigureText x={200} y={262} size={13} weight={400} tone="muted">4 roles · 1 permission model · Jobss.ai</FigureText>
  </>
)

const browserDots = [64, 76, 88]

const SearchFigure = () => (
  <>
    <rect width="400" height="300" className={washCool} />
    <rect x="48" y="50" width="304" height="200" rx="12" strokeWidth="1.5" className={`${paper} ${inkLine}`} />
    <path d="M48 76 H352" className={faintLine} />
    {browserDots.map((cx) => (
      <circle key={cx} cx={cx} cy="63" r="4" className={hairline} />
    ))}
    <rect x="68" y="96" width="150" height="14" rx="4" className={ink} />
    <rect x="68" y="118" width="210" height="8" rx="4" className={hairline} />
    <rect x="68" y="132" width="180" height="8" rx="4" className={hairline} />
    <rect x="68" y="156" width="88" height="28" rx="14" className={cool} />
    <FigureText x={200} y={226} size={13} weight={400} tone="muted">+20% traffic, as the owner reports it</FigureText>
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

  if (variant === 'decorative') {
    return (
      <svg viewBox="0 0 400 300" className={figureClass} aria-hidden="true" focusable="false">
        <Drawing />
      </svg>
    )
  }

  const label = FIGURE_LABEL[name]

  return (
    <svg viewBox="0 0 400 300" className={figureClass} role="img" aria-label={label}>
      <Drawing />
    </svg>
  )
}

export default Figure
