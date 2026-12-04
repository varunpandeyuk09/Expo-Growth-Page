import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { timeline } from '@/data/timeline'
import AnimatedSection from '@/components/animations/AnimatedSection'

export default function StorySection() {
  const lineRef = useRef(null)
  const isInView = useInView(lineRef, { once: true, margin: '-10% 0px' })

  return (
    <section id="about-story" className="about-story bg-white section-padding">
      <div className="story-container container-main">
        <div className="story-grid grid lg:grid-cols-2 gap-12 lg:gap-16">
          <AnimatedSection direction="left" className="story-content">
            <p className="story-label section-label">OUR STORY</p>
            <h2 className="story-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">From a Small Team to Industry Leaders</h2>
            <div className="story-text-wrapper mt-6 space-y-4 text-text-secondary leading-relaxed">
              <p className="story-paragraph">Founded in 2020 in the serene hills of Almora, Uttarakhand, ExpoGrowth began with a simple mission: to help businesses optimize their websites through normal A/B testing. What started as a small, focused team testing simple hypotheses has slowly grown into a full-service conversion optimization agency trusted by clients worldwide.</p>
              <p className="story-paragraph">Over the past 5 years, we grew steadily. We added more clients, ran hundreds of experiments, and mastered enterprise testing tools. Our commitment to data-driven design, rigorous testing, and client success has been the driving force behind our exponential growth.</p>
              <p className="story-paragraph">Today, ExpoGrowth stands as a symbol of technical excellence and conversion innovation. In late 2024, we expanded our expertise into custom Shopify development, combining our deep knowledge of CRO with high-performance e-commerce builds to deliver solutions that make a real difference for our clients' bottom line.</p>
            </div>
            <Link to="/contact" className="story-btn btn-primary mt-8 inline-flex">Work With Us</Link>
          </AnimatedSection>

          <div className="story-timeline-wrapper relative" ref={lineRef}>
            {/* Timeline line */}
            <div className="story-timeline-track absolute left-5 top-0 bottom-0 w-0.5 bg-border">
              <motion.div
                className="story-timeline-progress w-full bg-brand"
                initial={{ scaleY: 0 }}
                animate={isInView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                style={{ transformOrigin: 'top' }}
              />
            </div>

            <div className="story-timeline-items space-y-8">
              {timeline.map(({ year, title, description, highlight }, i) => (
                <motion.div
                  key={year}
                  className="story-timeline-item flex gap-5 relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                >
                  <div className={`story-timeline-node w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 relative z-10 ${highlight ? 'bg-sky-brand' : 'bg-brand'}`}>
                    <div className="story-timeline-dot w-3 h-3 bg-white rounded-full" />
                  </div>
                  <div className="story-timeline-content">
                    <span className="story-timeline-year font-heading font-bold text-sm text-brand">{year}</span>
                    <h4 className="story-timeline-title font-heading font-semibold text-navy mt-0.5">{title}</h4>
                    <p className="story-timeline-desc text-text-secondary text-sm mt-1 leading-relaxed">{description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
