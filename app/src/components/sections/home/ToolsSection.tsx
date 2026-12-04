import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import { motion } from 'motion/react'

const tools = [
  {
    name: 'Optimizely',
    logo: '/images/optimizely-logo-022.webp',
  },
  {
    name: 'VWO',
    logo: '/images/vwo-logo-png.webp',
  },
  {
    name: 'Adobe Target',
    logo: '/images/Adobe Target.webp',
  },
  {
    name: 'Convert',
    logo: '/images/convert-logo.webp',
  },
  {
    name: 'AB Tasty',
    logo: '/images/abTasty.webp',
  },
  {
    name: 'Google Tag Manager',
    logo: '/images/google-tag-manager.webp',
  },
  {
    name: 'Omniconvert',
    logo: '/images/omniconvert.webp',
  },
  {
    name: 'Varify.io',
    logo: '/images/varify-io.webp',
  },
]

export default function ToolsSection() {
  return (
    <section id="tools-section" className="relative bg-[#0A1628] section-padding overflow-hidden tools-section">
      {/* Background glow effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3 tools-glow-top" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/3 translate-y-1/3 tools-glow-bottom" />
      
      <div className="container-main relative z-10 tools-container">
        <AnimatedSection className="text-center max-w-2xl mx-auto tools-header">
          <span className="inline-block px-4 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-bold tracking-widest uppercase mb-6 tools-label">
            OUR TECH STACK
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-white mt-2 leading-[1.1] tools-title">Tools We Use to Drive <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-sky-400 tools-title-highlight">Growth</span></h2>
          <p className="mt-6 text-white/70 text-lg leading-relaxed tools-desc">
            We leverage industry-leading tools and platforms to run data-driven experiments, optimize conversions, and track performance.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 mt-12 md:mt-16 tools-grid" staggerDelay={0.1}>
          {tools.map((tool, index) => (
            <StaggerItem key={index}>
              <motion.div 
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="bg-[#0F1C2E]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-4 md:p-6 flex flex-col items-center justify-center text-center group hover:shadow-[0_0_30px_rgba(56,189,248,0.1)] hover:border-brand/40 transition-colors duration-500 h-full tools-card"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-xl bg-white flex items-center justify-center mb-4 md:mb-5 group-hover:scale-110 transition-transform duration-500 overflow-hidden shadow-lg border border-white/10 relative p-2 md:p-3 tools-logo-wrapper">
                  <img 
                    src={tool.logo} 
                    alt={tool.name} 
                    className="w-full h-full object-contain relative z-10 filter group-hover:brightness-110 transition-all duration-500 tools-logo-img"
                    loading="lazy" 
                  />
                </div>
                <h3 className="font-heading font-bold text-sm md:text-lg text-white tracking-wide tools-card-title">{tool.name}</h3>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
