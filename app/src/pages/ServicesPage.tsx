import { Link } from 'react-router-dom'
import { Globe, ShoppingBag, Code2, FileText, RefreshCw, Settings, Zap, Wrench, Check, Activity } from 'lucide-react'
import { services } from '@/data/services'
import DarkCTASection from '@/components/sections/shared/DarkCTASection'
import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

const iconMap: Record<string, React.ElementType> = {
  Globe, ShoppingBag, Code2, FileText, RefreshCw, Settings, Zap, Wrench, Activity
}

function ServicesHero() {
  return (
    <section id="services-hero" className="services-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
      <div className="services-hero-container container-main text-center">
        <p className="services-hero-label section-label">OUR SERVICES</p>
        <h1 className="services-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Comprehensive Web Development Services</h1>
        <p className="services-hero-description mt-5 text-text-secondary text-lg max-w-2xl mx-auto">From A/B testing to full-scale website solutions, we provide everything you need to succeed online.</p>
        <p className="services-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="services-hero-home-link text-brand hover:underline">Home</Link> / Services</p>
      </div>
    </section>
  )
}

function QuickGrid() {
  const quickServices = services.slice(0, 8)
  return (
    <section id="services-quick-grid" className="services-quick-wrapper bg-white py-16">
      <div className="services-quick-container container-main">
        <AnimatedSection className="services-quick-header text-center">
          <h2 className="services-quick-title font-heading font-bold text-2xl md:text-3xl text-navy">What We Offer</h2>
        </AnimatedSection>
        <StaggerContainer className="services-quick-list grid grid-cols-2 md:grid-cols-4 gap-4 mt-10" staggerDelay={0.06}>
          {quickServices.map((s) => {
            const Icon = iconMap[s.icon]
            return (
              <StaggerItem key={s.id}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(s.slug);
                    if (el) {
                      const offset = 96; // For fixed header
                      const y = el.getBoundingClientRect().top + window.scrollY - offset;
                      window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                  }}
                  className="services-quick-item w-full bg-surface rounded-xl p-5 text-left hover:bg-brand hover:text-white group transition-all duration-200 cursor-pointer"
                >
                  <Icon className="services-quick-icon w-6 h-6 text-brand group-hover:text-white mb-2 transition-colors" />
                  <span className="services-quick-label font-heading font-semibold text-sm">{s.title}</span>
                </button>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}

function ServiceDetail({ service, index }: { service: typeof services[0]; index: number }) {
  const isReversed = index % 2 !== 0

  return (
    <section id={service.slug} className={`service-detail-wrapper scroll-mt-24 ${index % 2 === 0 ? 'bg-white' : 'bg-surface'} section-padding`}>
      <div className="service-detail-container container-main">
        <div className={`service-detail-grid grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:grid-flow-dense' : ''}`}>
          <AnimatedSection direction={isReversed ? 'right' : 'left'} className={`service-detail-content-anim ${isReversed ? 'lg:col-start-2' : ''}`}>
            <div className={`service-detail-content ${!isReversed ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
              <p className="service-detail-label section-label">{service.title.toUpperCase()}</p>
              <h2 className="service-detail-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">{service.title}</h2>
              <p className="service-detail-description mt-4 text-text-secondary leading-relaxed">{service.description}</p>
              <ul className="service-detail-features mt-6 space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="service-detail-feature flex items-center gap-3">
                    <Check className="service-detail-feature-icon w-5 h-5 text-brand flex-shrink-0" />
                    <span className="service-detail-feature-text text-navy text-[15px]">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="service-detail-actions flex flex-wrap items-center gap-4 mt-8">
                <Link to="/contact" className="service-detail-cta btn-primary">
                  {service.title.includes('Maintenance') ? 'Get Maintenance Support' : `Start Your ${service.title.split(' ')[0]} Project`}
                </Link>
                <Link to={`/services/${service.slug}`} className="service-detail-more-cta btn-secondary">
                  More Info
                </Link>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction={isReversed ? 'left' : 'right'} delay={0.2} className={`service-detail-image-anim ${isReversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
            <img src={service.image} alt={service.title} className="service-detail-image w-full rounded-2xl shadow-xl" loading="lazy" />
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

import SEO from '@/components/SEO'

export default function ServicesPage() {
  return (
    <div id="services-page" className="services-page-main">
      <SEO title="Our Services" description="Explore our web development, CRO, Shopify, and UI/UX design services to scale your business online." />
      <ServicesHero />
      <QuickGrid />
      {services.map((service, i) => (
        <ServiceDetail key={service.id} service={service} index={i} />
      ))}
      <DarkCTASection
        heading="Not Sure Which Service You Need?"
        subtext="Schedule a free consultation and we'll help you identify the right solution for your business."
        primaryCta={{ label: 'Get Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'Contact Us', href: '/contact' }}
      />
    </div>
  )
}
