import HeroSection from '@/components/sections/home/HeroSection'
import StatsSection from '@/components/sections/home/StatsSection'
import ServicesSection from '@/components/sections/home/ServicesSection'
import WhyChooseSection from '@/components/sections/home/WhyChooseSection'
import IndustriesSection from '@/components/sections/home/IndustriesSection'
import ProcessSection from '@/components/sections/home/ProcessSection'
import ToolsSection from '@/components/sections/home/ToolsSection'
import PortfolioPreviewSection from '@/components/sections/home/PortfolioPreviewSection'
import TestimonialsSection from '@/components/sections/home/TestimonialsSection'
import BlogPreviewSection from '@/components/sections/home/BlogPreviewSection'
import ContactCTASection from '@/components/sections/home/ContactCTASection'
import FAQSection from '@/components/sections/home/FAQSection'

import SEO from '@/components/SEO'

export default function HomePage() {
  return (
    <div id="home-page" className="home-page-main">
      <SEO />
      <HeroSection />
      <StatsSection />
      {/* <OurClientsSection /> */}
      <ServicesSection />
      <WhyChooseSection />
      <IndustriesSection />
      {/* <WorkingModelsSection /> */}
      <ProcessSection />
      <ToolsSection />
      <PortfolioPreviewSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <ContactCTASection />
      <FAQSection />
    </div>
  )
}
