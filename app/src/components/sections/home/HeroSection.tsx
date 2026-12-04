import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router-dom'

const SLIDES = [
  {
    id: 1,
    titleBefore: "Experts In ",
    highlight: "Conversion-Driven",
    titleAfter: " Web Development",
    videoUrl: "/videos/video1.mp4",
  },
  {
    id: 2,
    titleBefore: "Modernizing Systems For ",
    highlight: "Impactful",
    titleAfter: " Web Experiences",
    videoUrl: "/videos/video2.mp4",
  },
  {
    id: 3,
    titleBefore: "Empowering ",
    highlight: "Ideas",
    titleAfter: " With Technology",
    videoUrl: "/videos/video4.mp4",
  }
]

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length)
    }, 6000) // Change slide every 6 seconds
    return () => clearInterval(timer)
  }, [currentIndex])

  const slide = SLIDES[currentIndex]

  return (
    <section id="hero-section" className="relative h-[45dvh] lg:h-[calc(85dvh-80px)] w-full overflow-hidden bg-navy hero-section">
      {/* Background Videos with Crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0 hero-video-container"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover pointer-events-none hero-video"
            src={slide.videoUrl}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-black/30 z-10 hero-overlay" />

      {/* Content */}
      <div className="relative z-20 container-main h-full flex flex-col justify-center items-center text-center hero-content-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl px-4 hero-text-wrapper"
          >
            <h1 className="font-heading font-bold text-[28px] lg:text-[42px] text-white leading-[1.2] hero-title">
              {slide.titleBefore}
              <span className="relative inline-block whitespace-nowrap hero-title-highlight-wrapper">
                <span className="relative z-10 px-2 hero-title-highlight">{slide.highlight}</span>
                {/* Right-to-Left Animating Underline using Brand Color */}
                <motion.span
                  className="absolute -bottom-1 right-0 h-[8px] md:h-[12px] bg-brand z-[-1] hero-title-underline"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                />
              </span>
              {slide.titleAfter}
            </h1>

            <motion.div
              className="mt-10 flex flex-wrap justify-center gap-4 hero-buttons-wrapper"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link to="/contact" className="btn-primary text-lg px-8 py-3 hero-btn-primary">
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dashes */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex justify-center gap-3 hero-pagination">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-[3px] transition-all duration-500 rounded-full hero-pagination-dot ${idx === currentIndex ? 'w-12 bg-brand hero-pagination-dot-active' : 'w-6 bg-white/40 hover:bg-white/80 hero-pagination-dot-inactive'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
