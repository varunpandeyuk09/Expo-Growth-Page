import { useState, useCallback } from 'react'
import { Heart, Award, Lightbulb, Eye, Users, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react'
import { values } from '@/data/values'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'
import { motion } from 'motion/react'

const iconMap: Record<string, React.ElementType> = { Heart, Award, Lightbulb, Eye, Users, BookOpen }

export default function ValuesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % values.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + values.length) % values.length)
  }, [])

  const ValueCard = ({ value }: { value: typeof values[0] }) => {
    const Icon = iconMap[value.icon]
    return (
      <div className="values-card group relative bg-navy border border-white/10 rounded-2xl p-8 text-center hover:border-brand hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col items-center w-full overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-[0.4] pointer-events-none transition-opacity duration-300 group-hover:opacity-[0.6]">
          <img src={value.bgImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-navy via-navy/80 to-navy/30 pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center h-full">
          <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-5 shrink-0 backdrop-blur-sm border border-white/20 group-hover:bg-brand transition-colors">
            <Icon className="values-icon w-6 h-6 text-white transition-colors" />
          </div>
          <h3 className="values-card-title font-heading font-semibold text-white shrink-0 text-lg">{value.title}</h3>
          <p className="values-card-desc text-white/80 text-sm mt-3 leading-relaxed">{value.description}</p>
        </div>
      </div>
    )
  }

  return (
    <section id="about-values" className="about-values bg-surface section-padding">
      <div className="values-container container-main">
        <AnimatedSection className="values-header text-center">
          <p className="values-label section-label">OUR VALUES</p>
          <h2 className="values-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">What Drives Us Every Day</h2>
        </AnimatedSection>

        {/* Desktop Layout: Grid */}
        <StaggerContainer className="values-grid hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16" staggerDelay={0.1}>
          {values.map((val) => (
            <StaggerItem key={val.id} className="values-item h-full">
              <ValueCard value={val} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Mobile Slider Layout */}
        <div className="values-mobile-slider md:hidden px-2 mt-12">
          <div className="values-slider-container relative">
            <div className="values-slider-viewport overflow-hidden rounded-2xl">
              <motion.div 
                className="values-slider-track flex cursor-grab active:cursor-grabbing items-stretch"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_e, { offset, velocity }) => {
                  const swipe = offset.x + velocity.x * 0.2;
                  if (swipe < -50) nextSlide();
                  else if (swipe > 50) prevSlide();
                }}
                animate={{ x: `-${currentIndex * 100}%` }}
                transition={{ ease: "easeInOut", duration: 0.3 }}
              >
                {values.map((val) => (
                  <div key={val.id} className="values-slider-item w-full flex-shrink-0 px-1 flex flex-col">
                    <ValueCard value={val} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Slider Controls */}
            <button onClick={prevSlide} className="values-slider-prev absolute left-0 top-1/2 -translate-y-1/2 -ml-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand transition-all focus:outline-none z-10">
              <ChevronLeft className="values-slider-icon w-5 h-5" />
            </button>
            <button onClick={nextSlide} className="values-slider-next absolute right-0 top-1/2 -translate-y-1/2 -mr-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand transition-all focus:outline-none z-10">
              <ChevronRight className="values-slider-icon w-5 h-5" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="values-pagination flex gap-2 items-center justify-center mt-6">
            {values.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`values-pagination-dot rounded-full transition-all duration-300 ${idx === currentIndex ? 'h-2 w-6 bg-brand' : 'h-2 w-2 bg-brand/20'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
