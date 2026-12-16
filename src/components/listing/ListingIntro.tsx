import Image from 'next/image'
import type { ListingData } from '@/types/portfolio'
import styles from './ListingIntro.module.scss'

const { host, photo, name, career, intro, paragraph } = styles

interface ListingIntroPropsInterface {
  readonly listing: ListingData
}

const ListingIntro = (props: ListingIntroPropsInterface) => {
  const { listing } = props

  return (
    <div>
      <div className={host}>
        <Image className={photo} src={listing.photoSrc} alt="" width={56} height={56} />
        <div>
          <p className={name}>{listing.name}</p>
          <p className={career}>{listing.career}</p>
        </div>
      </div>
      <div className={intro}>
        {listing.intro.map((text) => (
          <p key={text} className={paragraph}>
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

export default ListingIntro
