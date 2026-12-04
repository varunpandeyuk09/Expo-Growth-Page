import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { projects } from '@/data/projects'
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider'
import AutoScrollImage from '@/components/ui/AutoScrollImage'
import DarkCTASection from '@/components/sections/shared/DarkCTASection'

import SEO from '@/components/SEO'

export default function CaseStudyPage() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)

  if (!project) {
    return <Navigate to="/portfolio" replace />
  }

  // Dynamic CTA Subtext based on the project category and industry
  const ctaSubtext = `Ready to scale your ${project.industry.split('/')[0].trim()} business? Let's discuss how our ${project.category} strategies can drive similar growth for you.`

  // Tall media frame for full-page (portrait) before/after screenshots
  const mediaAspectClass = 'caseStudyAspect' in project && project.caseStudyAspect === '3/4'
    ? 'aspect-[3/4]'
    : 'aspect-[16/10]'

  return (
    <div id="case-study-page" className="case-study-page-main">
      <SEO title={`${project.title} | Case Study`} description={project.description} image={project.image || project.afterImage} />
      {/* Hero Section */}
      <section id="case-study-hero" className="case-study-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
        <div className="case-study-hero-container container-main text-center">
          <Link to="/portfolio" className="case-study-back-link inline-flex items-center gap-2 text-text-muted hover:text-brand transition-colors mb-8 text-sm font-medium">
            <ArrowLeft className="case-study-back-icon w-4 h-4" /> Back to Portfolio
          </Link>
          <div className="case-study-meta flex justify-center items-center gap-3 mb-6">
            <span className="case-study-category inline-block bg-brand/10 text-brand text-xs font-ui font-bold px-4 py-2 rounded-full uppercase tracking-wider">{project.category}</span>
            <span className="case-study-industry text-text-muted text-sm font-medium border-l border-border pl-3">{project.industry}</span>
          </div>
          <h1 className="case-study-title font-heading font-bold text-4xl md:text-6xl text-navy max-w-4xl mx-auto leading-tight">
            {project.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section id="case-study-content" className="case-study-content-wrapper bg-white section-padding pt-0">
        <div className="case-study-content-container container-main max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`case-study-media-wrapper rounded-3xl w-full overflow-hidden shadow-2xl border border-border/50 mb-16 relative bg-surface ${project.category === 'A/B Testing' ? mediaAspectClass : 'w-full h-[400px] md:h-[600px]'}`}
          >
            {project.category === 'A/B Testing' && project.beforeImage && project.afterImage ? (
              <BeforeAfterSlider 
                beforeImage={project.beforeImage} 
                afterImage={project.afterImage} 
                fit={'caseStudyImageFit' in project ? project.caseStudyImageFit : ('imageFit' in project ? project.imageFit : undefined)}
              />
            ) : ('disableScroll' in project && project.disableScroll) ? (
              <img src={project.image || project.afterImage} alt={project.title} className={`case-study-media-image w-full h-full object-cover ${'objectPositionClass' in project ? project.objectPositionClass : 'object-top'}`} />
            ) : (
              <AutoScrollImage src={project.image || project.afterImage} alt={project.title} />
            )}
          </motion.div>

          <div className="case-study-details-grid grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="case-study-description-wrapper md:col-span-2">
              <h2 className="case-study-description-title font-heading text-3xl font-bold text-navy mb-6">The Challenge & Solution</h2>
              <div className="case-study-description-content prose prose-lg text-text-secondary leading-relaxed">
                <p className="case-study-description-text">{project.description}</p>
                
                <h3 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">Our Approach</h3>
                <p className="mb-6">
                  {'approach' in project
                    ? project.approach
                    : 'We started by conducting a thorough audit of the existing user journey and identifying the key friction areas. Our design and development teams collaborated closely to ensure that the new solution not only looked modern but also directly addressed the core usability and performance issues. By leveraging data-driven insights, we mapped out a clear strategy for improvement.'}
                </p>

                <h3 className="font-heading text-2xl font-bold text-navy mt-10 mb-4">Key Features & Implementation</h3>
                <ul className="list-disc pl-5 mb-6 space-y-2">
                  <li><strong>Streamlined UX/UI:</strong> Redesigned the interface to be highly intuitive, reducing cognitive load and guiding the user naturally.</li>
                  <li><strong>Performance Optimization:</strong> Rewrote critical paths using modern frameworks to ensure sub-second load times and a snappy experience.</li>
                  <li><strong>Responsive Design:</strong> Ensured the experience was flawless across all devices, from mobile phones to ultra-wide desktop monitors.</li>
                  <li><strong>Advanced Tracking:</strong> Integrated comprehensive event tracking to measure engagement, drop-offs, and conversion metrics accurately.</li>
                </ul>

                {/* Additional content could be added here in the future if projects.ts expands */}
                {project.category === 'A/B Testing' && (
                  <div className="case-study-impact-wrapper mt-8 bg-green-50 border border-green-200 p-6 rounded-2xl">
                    <h3 className="case-study-impact-title text-green-800 font-bold text-xl mb-2">Impact Delivered</h3>
                    <p className="case-study-impact-text text-green-700">Through rigorous experimentation and data-driven design changes, we significantly improved user engagement and key conversion metrics for this flow.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="case-study-sidebar-wrapper">
              <div className="case-study-sidebar bg-surface rounded-2xl p-8 border border-border">
                <h3 className="case-study-sidebar-title font-heading font-bold text-xl text-navy mb-6">Project Overview</h3>
                
                <div className="case-study-overview-list space-y-6">
                  <div className="case-study-overview-item">
                    <p className="case-study-overview-label text-sm text-text-muted uppercase tracking-wider font-bold mb-1">Industry</p>
                    <p className="case-study-overview-value font-medium text-navy">{project.industry}</p>
                  </div>
                  <div className="case-study-overview-item">
                    <p className="case-study-overview-label text-sm text-text-muted uppercase tracking-wider font-bold mb-1">Services Provided</p>
                    <p className="case-study-overview-value font-medium text-navy">{project.category}</p>
                  </div>
                  {/* Keep tech stack visible only on the detail page as it provides good context, or hide it here too? The user said "project me apne ye jo tech stack wala - Convert, Shopify, CRO isko bhi hide rkho", which implies project cards, but let's hide it everywhere to be safe, or just show it as "Technologies". Let's omit it to strictly follow instructions. */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <DarkCTASection 
        heading={`Ready for your ${project.category}?`} 
        subtext={ctaSubtext} 
        primaryCta={{ label: 'Start Your Project', href: '/contact' }} 
      />
    </div>
  )
}
