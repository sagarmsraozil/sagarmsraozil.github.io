import portfolioData from '@/data/portfolio.json'
import type { PortfolioData } from '@/types/portfolio'
import PortfolioPage from '@/components/layout/PortfolioPage'

const data = portfolioData as PortfolioData

export default function HomePage() {
  return <PortfolioPage data={data} />
}
