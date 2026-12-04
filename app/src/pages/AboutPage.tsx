import StorySection from '@/components/sections/about/StorySection'
import MissionVisionSection from '@/components/sections/about/MissionVisionSection'
import ValuesSection from '@/components/sections/about/ValuesSection'
import AchievementsSection from '@/components/sections/about/AchievementsSection'
import TechExpertiseSection from '@/components/sections/about/TechExpertiseSection'
import DarkCTASection from '@/components/sections/shared/DarkCTASection'
import { Link } from 'react-router-dom'

function AboutHero() {
  return (
    <section id="about-hero" className="about-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
      <div className="about-hero-container container-main text-center">
        <p className="about-hero-label section-label">ABOUT US</p>
        <h1 className="about-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Building Conversion-Driven Experiences Since 2020</h1>
        <p className="about-hero-description mt-5 text-text-secondary text-lg max-w-2xl mx-auto">We are a specialized team of CRO experts, developers, and designers dedicated to turning your visitors into loyal customers through rigorous A/B testing and data-driven design.</p>
        <p className="about-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="about-hero-link text-brand hover:underline">Home</Link> / About Us</p>
      </div>
    </section>
  )
}

import SEO from '@/components/SEO'

export default function AboutPage() {
  return (
    <div id="about-page" className="about-page-main">
      <SEO title="About Us" description="Learn about our mission, vision, and the team behind ExpoGrowth's high-converting digital solutions." />
      <AboutHero />
      <StorySection />
      <MissionVisionSection />
      <ValuesSection />
      <AchievementsSection />
      <TechExpertiseSection />
      <DarkCTASection
        heading="Ready to Start Your Project?"
        subtext="Let's turn your vision into reality. Contact us today for a free consultation."
        primaryCta={{ label: 'Get Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'View Our Portfolio', href: '/portfolio' }}
      />
    </div>
  )
}
