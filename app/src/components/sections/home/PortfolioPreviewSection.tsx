// import { useState } from 'react' // removed to fix unused import
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import AnimatedSection from '@/components/animations/AnimatedSection'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import { projects } from '@/data/projects'

export default function PortfolioPreviewSection() {
  // Hardcoded to show exactly 2 A/B Testing projects
  const filtered = projects.filter(p => p.category === 'A/B Testing').slice(0, 2)

  return (
    <section id="portfolio-preview-section" className="bg-surface section-padding portfolio-preview-section">
      <div className="container-main portfolio-preview-container">
        <AnimatedSection className="text-center max-w-xl mx-auto portfolio-preview-header">
          <p className="section-label portfolio-preview-label">OUR WORK</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 portfolio-preview-title">Featured Projects</h2>
          <p className="mt-4 text-text-secondary portfolio-preview-desc">Explore our latest work and see how we've helped businesses transform their digital presence</p>
        </AnimatedSection>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 portfolio-preview-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col portfolio-preview-card"
              >
                <div className={`relative w-full aspect-[4/3] shrink-0 border-b border-border/50 portfolio-preview-slider-container ${project.category === 'A/B Testing' ? 'cursor-ew-resize' : ''}`}>
                  {project.category === 'A/B Testing' && project.beforeImage && project.afterImage ? (
                    <BeforeAfterSlider 
                      beforeImage={project.beforeImage} 
                      afterImage={project.afterImage} 
                      fit={'imageFit' in project ? project.imageFit : undefined}
                    />
                  ) : (
                    <img src={project.image || project.afterImage} alt={project.title} className="w-full h-full object-cover" />
                  )}
                </div>
                
                <div className="p-6 md:p-8 flex flex-col flex-1 portfolio-preview-card-content">
                  <div className="flex items-center justify-between mb-4 portfolio-preview-meta">
                    <span className="inline-block bg-surface text-brand text-xs font-ui font-bold px-3 py-1.5 rounded-full uppercase tracking-wider portfolio-preview-category">{project.category}</span>
                    <span className="text-text-muted text-xs font-medium portfolio-preview-industry">{project.industry}</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-navy mb-2 group-hover:text-brand transition-colors portfolio-preview-card-title">{project.title}</h3>
                  
                  {/* Highlighted Box for A/B Testing Results */}
                  {project.category === 'A/B Testing' ? (
                    <div className="bg-green-50 border border-green-200 p-4 rounded-xl mb-6 portfolio-preview-highlight-box">
                      <p className="text-green-800 text-sm font-semibold leading-relaxed portfolio-preview-highlight-text">
                        {project.description}
                      </p>
                    </div>
                  ) : (
                    <p className="text-text-secondary text-[15px] leading-relaxed mb-6 portfolio-preview-card-desc">{project.description}</p>
                  )}

                  {/* View Case Study Button moved to the bottom so it doesn't block the slider */}
                  <div className="mt-auto pt-4 border-t border-border/30 portfolio-preview-action-wrapper">
                    <Link to={`/portfolio/${project.id}`} className="text-brand font-ui font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all group/link w-fit portfolio-preview-link">
                      View Case Study <ArrowUpRight className="w-4 h-4 group-hover/link:rotate-45 transition-transform portfolio-preview-link-icon" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-12 portfolio-preview-btn-wrapper">
          <Link to="/portfolio" className="btn-secondary portfolio-preview-btn">
            View All Projects <ArrowRight className="w-4 h-4 portfolio-preview-btn-icon" />
          </Link>
        </div>
      </div>
    </section>
  )
}
