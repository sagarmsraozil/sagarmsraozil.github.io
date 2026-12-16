import type { ListingData } from '@/types/portfolio'
import Figure from '@/components/figures/Figure'
import styles from './ListingHero.module.scss'

const { hero, gallery, galleryItem, titleBlock, title, facts } = styles

const FACT_SEPARATOR = ' · '

interface ListingHeroPropsInterface {
  readonly listing: ListingData
}

const ListingHero = (props: ListingHeroPropsInterface) => {
  const { listing } = props
  const factsLine = listing.facts.join(FACT_SEPARATOR)

  return (
    <div className={hero}>
      <ul className={gallery} aria-label={listing.galleryLabel}>
        {listing.gallery.map((name) => (
          <li key={name} className={galleryItem}>
            <Figure name={name} variant="labelled" />
          </li>
        ))}
      </ul>
      <div className={titleBlock}>
        <h1 className={title}>{listing.title}</h1>
        <p className={facts}>{factsLine}</p>
      </div>
    </div>
  )
}

export default ListingHero
