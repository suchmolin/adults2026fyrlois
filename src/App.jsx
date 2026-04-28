import { BenefitsGridSection } from './components/BenefitsGridSection.jsx'
import { FaqSection } from './components/FaqSection.jsx'
import { FinalCtaSection } from './components/FinalCtaSection.jsx'
import { HeroSection } from './components/HeroSection.jsx'
import { PromoCounterSection } from './components/PromoCounterSection.jsx'
import { PartnersTrustSection } from './components/PartnersTrustSection.jsx'
import { PricingPlansSection } from './components/PricingPlansSection.jsx'
import { SedesSection } from './components/SedesSection.jsx'
import { SiteHeader } from './components/SiteHeader.jsx'
import { TestimonialsSection } from './components/TestimonialsSection.jsx'
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton.jsx'
import { WhyVideoSection } from './components/WhyVideoSection.jsx'

function App() {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col overflow-x-hidden bg-white">
      <SiteHeader />
      <main className="flex-1 bg-white">
        <HeroSection />
        <PromoCounterSection />
        <PartnersTrustSection />
        <WhyVideoSection />
        <BenefitsGridSection />
        <PricingPlansSection />
        <SedesSection />
        <TestimonialsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <WhatsAppFloatButton />
    </div>
  )
}

export default App
