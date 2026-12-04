import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { testimonials } from '@/data/testimonials'
import AnimatedSection from '@/components/animations/AnimatedSection'

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(interval)
  }, [isPaused])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section id="testimonials-section" className="bg-white section-padding testimonials-section" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
      <div className="container-main testimonials-container">
        <AnimatedSection className="text-center max-w-xl mx-auto testimonials-header">
          <p className="section-label testimonials-label">TESTIMONIALS</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 testimonials-title">What Our Clients Say</h2>
        </AnimatedSection>

        <div className="mt-16 relative max-w-5xl mx-auto testimonials-content-wrapper">
          <div className="overflow-hidden testimonials-slider-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 testimonials-grid"
              >
                {[0, 1, 2].map((offset) => {
                  const idx = (current + offset) % testimonials.length
                  const t = testimonials[idx]
                  return (
                    <div key={`${current}-${offset}`} className={`bg-white border border-border rounded-2xl p-8 relative testimonials-card ${offset > 0 ? 'hidden lg:block' : ''}`}>
                      <Quote className="w-8 h-8 text-brand/20 absolute top-6 left-6 testimonials-quote-icon" />
                      <p className="text-navy font-heading font-medium text-[15px] leading-relaxed mt-8 mb-6 testimonials-quote-text">
                        "{t.quote}"
                      </p>
                      <div className="border-t border-border-light pt-5 flex items-center gap-3 testimonials-author-wrapper">
                        <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center testimonials-avatar-wrapper">
                          <span className="font-heading font-bold text-sm text-brand testimonials-avatar-initials">{t.initials}</span>
                        </div>
                        <div className="flex-1 testimonials-author-info">
                          <p className="font-heading font-semibold text-navy text-[15px] testimonials-author-name">{t.author}</p>
                          <p className="text-text-secondary text-xs testimonials-author-title">{t.title}</p>
                        </div>
                        <div className="flex gap-0.5 testimonials-rating-wrapper">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400 testimonials-star-icon" />
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8 testimonials-controls">
            <button onClick={prev} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary hover:bg-brand hover:text-white hover:border-brand transition-all testimonials-prev-btn">
              <ChevronLeft className="w-5 h-5 testimonials-prev-icon" />
            </button>
            <div className="flex gap-2 testimonials-pagination">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all testimonials-pagination-dot ${current === i ? 'bg-brand w-6 testimonials-pagination-dot-active' : 'bg-border testimonials-pagination-dot-inactive'}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary hover:bg-brand hover:text-white hover:border-brand transition-all testimonials-next-btn">
              <ChevronRight className="w-5 h-5 testimonials-next-icon" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
