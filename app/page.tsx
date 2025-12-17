import Header from '@/components/Header'
import Hero from '@/components/Hero'
import TrustBadges from '@/components/TrustBadges'
import ProductCategories from '@/components/ProductCategories'
import HowItWorks from '@/components/HowItWorks'
import Industries from '@/components/Industries'
import Capabilities from '@/components/Capabilities'
import Inquiry from '@/components/Inquiry'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBadges />
      <ProductCategories />
      <HowItWorks />
      <Industries />
      <Capabilities />
      <Inquiry />
      <Footer />
    </div>
  )
}