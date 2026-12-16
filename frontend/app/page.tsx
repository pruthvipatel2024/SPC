import { Hero } from '@/components/hero'
import { HomeLocationSection } from '@/components/home-location-section'
import { fetchPublicContent } from '@/lib/backend-api'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const { siteImages } = await fetchPublicContent()

  return (
    <main>
      <Hero heroImage={siteImages.heroImage} />
      <HomeLocationSection />
    </main>
  )
}
