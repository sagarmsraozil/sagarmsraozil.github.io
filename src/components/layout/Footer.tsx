import type { FooterData } from '@/types/portfolio'
import styles from './Footer.module.scss'

const { footer, inner, links, link, copyright } = styles

interface FooterPropsInterface {
  readonly data: FooterData
}

const Footer = (props: FooterPropsInterface) => {
  const { data } = props

  return (
    <footer className={footer}>
      <div className={inner}>
        <nav aria-label={data.linksLabel}>
          <ul className={links}>
            {data.links.map(({ label, href }) => (
              <li key={href}>
                <a className={link} href={href} title={label}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className={copyright}>{data.copyright}</p>
      </div>
    </footer>
  )
}

export default Footer
