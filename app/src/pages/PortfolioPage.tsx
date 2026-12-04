import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import DarkCTASection from '@/components/sections/shared/DarkCTASection'
import AnimatedSection from '@/components/animations/AnimatedSection'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import AutoScrollImage from '@/components/ui/AutoScrollImage'

const filters = ['All', 'A/B Testing', 'Shopify', 'Frontend', 'Landing Pages', 'Custom Development']

function PortfolioHero() {
  return (
    <section id="portfolio-hero" className="portfolio-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
      <div className="portfolio-hero-container container-main text-center">
        <p className="portfolio-hero-label section-label">PORTFOLIO</p>
        <h1 className="portfolio-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Our Recent Work</h1>
        <p className="portfolio-hero-description mt-5 text-text-secondary text-lg max-w-2xl mx-auto">Explore our portfolio of projects across various industries and technologies.</p>
        <p className="portfolio-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="portfolio-hero-home-link text-brand hover:underline">Home</Link> / Portfolio</p>
      </div>
    </section>
  )
}

import SEO from '@/components/SEO'

export default function PortfolioPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <div id="portfolio-page" className="portfolio-page-main">
      <SEO title="Portfolio & Case Studies" description="View our recent work and case studies across A/B testing, web development, and design." />
      <PortfolioHero />
      <section id="portfolio-grid-section" className="portfolio-grid-wrapper bg-white section-padding">
        <div className="portfolio-grid-container container-main">
          <AnimatedSection className="portfolio-filters flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`portfolio-filter-btn px-5 py-2 rounded-full text-sm font-ui font-medium transition-all ${active === f ? 'bg-brand text-white' : 'bg-transparent border border-border text-text-secondary hover:border-brand hover:text-brand'}`}
              >
                {f}
              </button>
            ))}
          </AnimatedSection>

          <motion.div layout className="portfolio-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="portfolio-card group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow flex flex-col"
                >
                  <div className={`portfolio-card-media relative w-full aspect-[4/3] shrink-0 border-b border-border/50 ${project.category === 'A/B Testing' ? 'cursor-ew-resize' : ''}`}>
                    {project.category === 'A/B Testing' && project.beforeImage && project.afterImage ? (
                      <BeforeAfterSlider 
                        beforeImage={project.beforeImage} 
                        afterImage={project.afterImage} 
                        fit={'imageFit' in project ? project.imageFit : undefined}
                      />
                    ) : ('disableScroll' in project && project.disableScroll) ? (
                      <img src={project.image || project.afterImage} alt={project.title} className={`w-full h-full object-cover ${'objectPositionClass' in project ? project.objectPositionClass : 'object-top'}`} />
                    ) : (
                      <AutoScrollImage src={project.image || project.afterImage} alt={project.title} />
                    )}
                  </div>
                  
                  <div className="portfolio-card-content p-6 md:p-8 flex flex-col flex-1">
                    <div className="portfolio-card-meta flex items-center justify-between mb-4">
                      <span className="portfolio-card-category inline-block bg-surface text-brand text-xs font-ui font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">{project.category}</span>
                      <span className="portfolio-card-industry text-text-muted text-xs font-medium">{project.industry}</span>
                    </div>
                    <h3 className="portfolio-card-title font-heading font-bold text-2xl text-navy mb-2 group-hover:text-brand transition-colors">{project.title}</h3>
                    
                    {/* Highlighted Box for A/B Testing Results */}
                    {project.category === 'A/B Testing' ? (
                      <div className="portfolio-card-impact bg-green-50 border border-green-200 p-4 rounded-xl mb-6">
                        <p className="portfolio-card-impact-text text-green-800 text-sm font-semibold leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                    ) : (
                      <p className="portfolio-card-description text-text-secondary text-[15px] leading-relaxed mb-6">{project.description}</p>
                    )}

                    {/* View Case Study Button moved to the bottom */}
                    <div className="portfolio-card-footer mt-auto pt-4 border-t border-border/30">
                      <Link to={`/portfolio/${project.id}`} className="portfolio-card-link text-brand font-ui font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all group/link w-fit">
                        View Case Study <ArrowUpRight className="portfolio-card-link-icon w-4 h-4 group-hover/link:rotate-45 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <DarkCTASection heading="Have a Project in Mind?" subtext="Let's discuss your project and see how we can bring your vision to life." primaryCta={{ label: 'Start Your Project', href: '/contact' }} />
    </div>
  )
}
