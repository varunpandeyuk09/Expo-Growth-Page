import { Link } from 'react-router-dom'
import AnimatedSection from '@/components/animations/AnimatedSection'

interface Props {
  heading: string
  subtext: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

export default function DarkCTASection({ heading, subtext, primaryCta, secondaryCta }: Props) {
  return (
    <section id="shared-dark-cta" className="shared-dark-cta relative py-20 lg:py-24 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="dark-cta-bg-wrapper absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000" 
          alt="Team working together" 
          className="dark-cta-bg-img w-full h-full object-cover"
        />
        <div className="dark-cta-overlay absolute inset-0 bg-white/75" />
      </div>

      <div className="dark-cta-container container-main text-center relative z-10">
        <AnimatedSection>
          <h2 className="dark-cta-title font-heading font-bold text-3xl md:text-4xl text-navy">{heading}</h2>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <p className="dark-cta-subtext mt-4 text-text-secondary text-lg max-w-lg mx-auto font-medium">{subtext}</p>
        </AnimatedSection>
        {(primaryCta || secondaryCta) && (
          <AnimatedSection delay={0.3} className="dark-cta-actions mt-8 flex flex-wrap justify-center gap-4">
            {primaryCta && <Link to={primaryCta.href} className="dark-cta-btn-primary btn-primary shadow-lg">{primaryCta.label}</Link>}
            {secondaryCta && <Link to={secondaryCta.href} className="dark-cta-btn-secondary btn-secondary bg-white">{secondaryCta.label}</Link>}
          </AnimatedSection>
        )}
      </div>
    </section>
  )
}
