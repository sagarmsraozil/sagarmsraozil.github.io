import type { PortfolioData } from '@/types/portfolio'
import SkipLink from './SkipLink'
import Header from './Header'
import Footer from './Footer'
import ListingHero from '@/components/listing/ListingHero'
import ListingIntro from '@/components/listing/ListingIntro'
import BringSection from '@/components/listing/BringSection'
import WorkSection from '@/components/work/WorkSection'
import AgentsSection from '@/components/agents/AgentsSection'
import NotYetProvenSection from '@/components/sections/NotYetProvenSection'
import ReferencesSection from '@/components/sections/ReferencesSection'
import EducationSection from '@/components/sections/EducationSection'
import ContactCard from '@/components/contact/ContactCard'
import ContactDock from '@/components/contact/ContactDock'
import ContactSection from '@/components/contact/ContactSection'
import styles from './PortfolioPage.module.scss'

const { main, page, body, content } = styles

interface PortfolioPagePropsInterface {
  readonly data: PortfolioData
}

/** The whole site: one listing page, Airbnb's "is this the one?" page for an engineer. */
const PortfolioPage = (props: PortfolioPagePropsInterface) => {
  const { data } = props

  return (
    <>
      <SkipLink />
      <Header data={data.header} />
      <main id="main" className={main}>
        <div className={page}>
          <ListingHero listing={data.listing} />
          <div className={body}>
            <div className={content}>
              <ListingIntro listing={data.listing} />
              <BringSection bring={data.bring} />
              <WorkSection work={data.work} />
              <AgentsSection agents={data.agents} />
              <NotYetProvenSection notYetProven={data.notYetProven} />
              <ReferencesSection references={data.references} />
              <EducationSection education={data.education} />
            </div>
            <ContactCard contact={data.contact} resumeHref={data.header.resume.href} />
          </div>
        </div>
        <ContactSection contact={data.contact} />
      </main>
      <Footer data={data.footer} />
      <ContactDock contact={data.contact} />
    </>
  )
}

export default PortfolioPage
