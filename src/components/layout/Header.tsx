import Image from 'next/image'
import Link from 'next/link'
import type { HeaderData } from '@/types/portfolio'
import ResumeDialogButton from './ResumeDialogButton'
import styles from './Header.module.scss'

const { header, brand, photo, nav, navList, navLink } = styles

interface HeaderPropsInterface {
  readonly data: HeaderData
}

const Header = (props: HeaderPropsInterface) => {
  const { data } = props

  return (
    <header className={header}>
      <Link className={brand} href="/" title={data.name}>
        <Image className={photo} src={data.photoSrc} alt="" width={32} height={32} priority />
        {data.name}
      </Link>
      <nav className={nav} aria-label={data.navLabel}>
        <ul className={navList}>
          {data.links.map(({ label, href }) => (
            <li key={href}>
              <a className={navLink} href={href} title={label}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ResumeDialogButton resume={data.resume} />
    </header>
  )
}

export default Header
