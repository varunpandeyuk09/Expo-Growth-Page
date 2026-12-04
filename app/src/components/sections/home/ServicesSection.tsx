import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Globe, ShoppingBag, Palette, ArrowRight, ChevronLeft, ChevronRight, Activity, TrendingUp, ShieldCheck } from 'lucide-react'
import AnimatedSection from '@/components/animations/AnimatedSection'

const servicesData = [
  { 
    icon: Activity, 
    title: 'A/B Testing & Experimentation', 
    desc: 'Data-driven testing frameworks designed to uncover winning variations, eliminate guesswork, and maximize your websites conversion potential.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
    slug: 'ab-testing'
  },
  { 
    icon: TrendingUp, 
    title: 'CRO Development', 
    desc: 'Strategic code implementations focused entirely on Conversion Rate Optimization. We build frictionless user journeys that turn visitors into buyers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    slug: 'landing-page-development'
  },
  { 
    icon: Globe, 
    title: 'Enterprise Web Applications', 
    desc: 'Scalable, high-performance web applications built on modern stacks to solve complex business challenges.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600',
    slug: 'custom-website-development'
  },
  { 
    icon: ShoppingBag, 
    title: 'Shopify Development', 
    desc: 'Data-driven, high-converting digital storefronts designed to maximize average order value and scale revenue.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600',
    slug: 'shopify-development'
  },
  { 
    icon: Palette, 
    title: 'UI/UX & Product Design', 
    desc: 'User-centric interface design that bridges the gap between aesthetics and functionality, ensuring seamless user journeys.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600',
    slug: 'website-redesign'
  },
  { 
    icon: ShieldCheck, 
    title: 'Manual Quality Assurance (QA)', 
    desc: 'Rigorous manual testing processes to guarantee your website or app is completely bug-free, perfectly responsive, and ready for launch.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600',
    slug: 'website-maintenance'
  },
]

export default function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % servicesData.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + servicesData.length) % servicesData.length)
  }, [])

  // Desktop & Mobile Card Component
  const ServiceCard = ({ service, index, isMobile }: { service: typeof servicesData[0], index: number, isMobile?: boolean }) => {
    const Icon = service.icon
    return (
      <motion.div
        initial={isMobile ? false : { opacity: 0, y: 20 }}
        whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={isMobile ? undefined : { duration: 0.5, delay: index * 0.1 }}
        className={`group relative rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col overflow-hidden border border-white/10 h-full services-card ${!isMobile ? 'hover:-translate-y-1' : ''}`}
      >
        {/* Background Image with Zoom Effect */}
        <div className="absolute inset-0 z-0 bg-navy services-card-img-wrapper">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out opacity-60 services-card-img"
          />
        </div>

        {/* Dark Navy Overlay to make text readable but show image clearly */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/70 group-hover:via-navy/75 transition-colors duration-500 z-10 services-card-overlay" />
        
        {/* Card Content */}
        <div className="relative z-20 p-6 lg:p-8 flex flex-col h-full services-card-content">
          {/* Header row: Icon + Title */}
          <div className="flex items-center gap-4 mb-5 services-card-header">
            <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-brand transition-colors duration-500 services-card-icon-wrapper">
              <Icon className="w-6 h-6 text-white transition-colors duration-500 services-card-icon" />
            </div>
            <h3 className="font-heading font-bold text-lg md:text-xl text-white group-hover:text-brand-light transition-colors duration-300 leading-tight services-card-title">
              {service.title}
            </h3>
          </div>
          
          <p className="text-blue-50/70 text-[15px] leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300 services-card-desc">
            {service.desc}
          </p>
          
          <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-brand-light font-ui font-medium text-sm group-hover:gap-3 group-hover:text-white transition-all mt-auto w-max services-card-link">
            Explore Service <ArrowRight className="w-4 h-4 services-card-link-icon" />
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <section id="services-section" className="bg-surface/30 section-padding relative overflow-hidden services-section">
      <div className="container-main services-container">
        
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16 services-header">
          <span className="section-label inline-block mb-3 services-label">OUR SERVICES</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-navy services-title">Digital Solutions That <span className="text-brand services-title-highlight">Drive Results</span></h2>
          <p className="mt-5 text-text-secondary text-lg services-desc">From concept to launch, we engineer premium digital experiences perfectly tailored to your business goals.</p>
        </AnimatedSection>

        {/* Desktop Grid Layout (Hidden on Mobile) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 services-grid-desktop">
          {servicesData.map((service, idx) => (
            <ServiceCard key={service.title} service={service} index={idx} />
          ))}
        </div>

        {/* Mobile Slider Layout (Hidden on Desktop) */}
        <div className="md:hidden px-2 services-slider-mobile-wrapper">
          {/* Slider & Controls wrapper (dots excluded from this relative container) */}
          <div className="relative services-slider-container">
            <div className="overflow-hidden rounded-2xl services-slider-track-wrapper">
              <motion.div 
                className="flex cursor-grab active:cursor-grabbing items-stretch services-slider-track"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_e, { offset, velocity }) => {
                  const swipe = offset.x + velocity.x * 0.2;
                  if (swipe < -50) {
                    nextSlide();
                  } else if (swipe > 50) {
                    prevSlide();
                  }
                }}
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ ease: "easeInOut", duration: 0.3 }}
              >
                {servicesData.map((service, idx) => (
                  <div key={service.title} className="w-full flex-shrink-0 px-1 flex flex-col services-slider-slide">
                    <ServiceCard service={service} index={idx} isMobile={true} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Centered Controls */}
            <button 
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand hover:scale-110 transition-all focus:outline-none z-10 services-slider-prev-btn"
            >
              <ChevronLeft className="w-5 h-5 services-slider-prev-icon" />
            </button>
            
            <button 
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand hover:scale-110 transition-all focus:outline-none z-10 services-slider-next-btn"
            >
              <ChevronRight className="w-5 h-5 services-slider-next-icon" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex gap-2 items-center justify-center mt-6 services-slider-pagination">
            {servicesData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`rounded-full transition-all duration-300 services-slider-dot ${idx === currentIndex ? 'h-2 w-6 bg-brand services-slider-dot-active' : 'h-2 w-2 bg-brand/20 services-slider-dot-inactive'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
