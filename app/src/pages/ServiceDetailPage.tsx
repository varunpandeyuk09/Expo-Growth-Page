import { useParams, Link, Navigate } from 'react-router-dom'
import { services } from '@/data/services'
import { Globe, ShoppingBag, Code2, FileText, RefreshCw, Settings, Zap, Wrench, Activity, Check, ArrowLeft, Star } from 'lucide-react'
import DarkCTASection from '@/components/sections/shared/DarkCTASection'
import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

const iconMap: Record<string, React.ElementType> = {
  Globe, ShoppingBag, Code2, FileText, RefreshCw, Settings, Zap, Wrench, Activity
}

import SEO from '@/components/SEO'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = services.find(s => s.slug === slug)

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const Icon = iconMap[service.icon]

  return (
    <div id="service-detail-page" className="service-detail-page-main">
      <SEO title={`${service.title} Services`} description={service.description} image={service.image} />
      {/* Hero Section */}
      <section id="service-detail-hero" className="service-detail-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
        <div className="service-detail-hero-container container-main text-center">
          <Link to="/services" className="service-detail-back-link inline-flex items-center gap-2 text-text-muted hover:text-brand transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="service-detail-back-icon w-4 h-4" /> Back to Services
          </Link>
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full brand-gradient flex items-center justify-center shadow-lg">
              <Icon className="w-8 h-8 text-white" />
            </div>
          </div>
          <p className="service-detail-hero-label section-label">OUR EXPERTISE</p>
          <h1 className="service-detail-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">{service.title}</h1>
          <p className="service-detail-hero-description mt-5 text-text-secondary text-lg max-w-2xl mx-auto">{service.description}</p>
        </div>
      </section>

      {/* Overview Section */}
      <section id="service-overview" className="service-overview-wrapper bg-white section-padding">
        <div className="service-overview-container container-main max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left" className="service-overview-text">
              <h2 className="service-overview-title font-heading font-bold text-2xl md:text-3xl text-navy mb-6">Comprehensive Overview</h2>
              <p className="service-overview-desc text-text-secondary text-lg leading-relaxed">{service.detailedDescription}</p>
              
              <div className="mt-8">
                <h3 className="font-heading font-bold text-xl text-navy mb-4">Core Features</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-brand shrink-0" />
                      <span className="text-navy text-[15px]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right" delay={0.2} className="service-overview-image-anim">
              <img src={service.image} alt={service.title} className="w-full rounded-2xl shadow-xl border border-border" loading="lazy" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section id="service-process" className="service-process-wrapper bg-surface section-padding border-y border-border/50">
        <div className="service-process-container container-main max-w-6xl">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
            <p className="section-label">HOW IT WORKS</p>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-navy mt-2">Our Proven Process</h2>
          </AnimatedSection>
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 hidden lg:block">
               <AnimatedSection direction="left">
                 <img src="/images/process-illustration.png" alt="Process Workflow" className="w-full drop-shadow-2xl hover:-translate-y-2 transition-transform duration-500" loading="lazy" />
               </AnimatedSection>
            </div>
            
            <div className="lg:col-span-7">
              <StaggerContainer className="space-y-6" staggerDelay={0.1}>
                {service.process.map((step, idx) => (
                  <StaggerItem key={idx}>
                    <div className="flex gap-4 p-6 rounded-2xl bg-white shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                      <div className="w-12 h-12 shrink-0 rounded-full bg-brand/10 flex items-center justify-center font-heading font-bold text-brand text-xl">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-lg text-navy mb-2">{step.title}</h4>
                        <p className="text-text-secondary text-sm leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="service-benefits" className="service-benefits-wrapper bg-white section-padding">
        <div className="service-benefits-container container-main max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center lg:grid-flow-dense">
            <AnimatedSection direction="right" className="lg:col-start-2">
              <p className="section-label">WHY CHOOSE US</p>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-navy mt-2 mb-8">The ExpoGrowth Advantage</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-4 p-5 rounded-xl bg-surface border border-border/50">
                    <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-yellow-600 fill-yellow-600" />
                    </div>
                    <span className="text-navy text-[16px] font-medium leading-relaxed pt-2">{benefit}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.2} className="lg:col-start-1 lg:row-start-1">
              <img src="/images/benefits-illustration.png" alt="Business Benefits" className="w-full drop-shadow-2xl hover:-translate-y-2 transition-transform duration-500" loading="lazy" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <DarkCTASection
        heading={`Ready to Start Your ${service.title} Project?`}
        subtext="Contact us today to discuss your requirements and get a free proposal tailored to your business needs."
        primaryCta={{ label: 'Get Free Consultation', href: '/contact' }}
        secondaryCta={{ label: 'View Portfolio', href: '/portfolio' }}
      />
    </div>
  )
}
