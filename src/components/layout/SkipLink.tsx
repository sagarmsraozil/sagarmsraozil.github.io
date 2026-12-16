import styles from './SkipLink.module.scss'

const { skipLink } = styles

const SKIP_LABEL = 'Skip to content'

const SkipLink = () => (
  <a className={skipLink} href="#main" title={SKIP_LABEL}>
    {SKIP_LABEL}
  </a>
)

export default SkipLink
