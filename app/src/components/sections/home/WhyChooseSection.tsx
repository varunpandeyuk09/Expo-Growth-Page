import { useRef, useState, useEffect } from 'react'
import { ShieldCheck, Zap, Search, Layers, Smartphone, Focus, Clock, Sparkles } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { Link } from 'react-router-dom'

const features = [
  { title: 'Elite Tech Team', desc: 'Skilled developers with deep expertise in modern frameworks', icon: ShieldCheck },
  { title: 'Fast Delivery', desc: 'Efficient workflows that deliver projects on time without compromising quality', icon: Zap },
  { title: 'SEO Optimized', desc: 'Clean, semantic code that helps your website rank higher in search results', icon: Search },
  { title: 'Scalable Architecture', desc: 'Future-proof solutions designed to grow with your business needs', icon: Layers },
  { title: 'Responsive Design', desc: 'Flawless experiences across all devices — desktop, tablet, and mobile', icon: Smartphone },
  { title: 'Pixel Perfect', desc: 'Meticulous attention to detail ensuring every pixel matches the design', icon: Focus },
  { title: 'Ongoing Support', desc: 'Dedicated support team available to assist you long after launch', icon: Clock },
  { title: 'Modern UI/UX', desc: 'User-centered design approach that creates intuitive, engaging experiences', icon: Sparkles },
]

function FeatureCard({ feature }: { feature: typeof features[0] }) {
  const Icon = feature.icon
  const ref = useRef(null)
  // Trigger active state when card enters the middle 40% of the viewport
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" })
  
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const isActive = isMobile && isInView

  return (
    <motion.div 
      ref={ref}
      data-active={isActive}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      className="group bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-sm border border-white 
                 hover:border-brand/30 hover:shadow-xl hover:-translate-y-2 hover:bg-white 
                 data-[active=true]:border-brand/30 data-[active=true]:shadow-xl data-[active=true]:-translate-y-2 data-[active=true]:bg-white 
                 transition-all duration-500 relative overflow-hidden why-choose-card"
    >
      {/* Subtle Gradient Glow on Hover/Active */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand/[0.03] to-transparent opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-500 pointer-events-none why-choose-card-glow" />
      
      <div className="relative z-10 flex flex-row gap-4 sm:gap-6 items-center why-choose-card-content">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-surface flex items-center justify-center shrink-0 border border-border/50 transition-colors duration-500 shadow-inner group-hover:bg-brand group-hover:-rotate-6 group-data-[active=true]:bg-brand group-data-[active=true]:-rotate-6 why-choose-icon-wrapper">
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-brand group-hover:text-white group-data-[active=true]:text-white transition-colors duration-500 why-choose-icon" />
        </div>
        <div className="why-choose-text-wrapper">
          <h4 className="font-heading font-bold text-navy text-xl group-hover:text-brand group-data-[active=true]:text-brand transition-colors duration-300 why-choose-card-title">{feature.title}</h4>
          <p className="text-text-secondary text-[15px] mt-2 leading-relaxed group-hover:text-navy/80 group-data-[active=true]:text-navy/80 transition-colors duration-300 why-choose-card-desc">{feature.desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function WhyChooseSection() {
  return (
    <section id="why-choose-section" className="relative section-padding border-t border-border/50 text-navy why-choose-section">
      
      {/* Full Background Image with Light Premium Overlay */}
      <div className="absolute inset-0 z-0 why-choose-bg-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000" 
          alt="Abstract Technology Node Chain" 
          className="w-full h-full object-cover opacity-100 why-choose-bg-img"
        />
        {/* Strong white overlay to turn the complex dark network into a sleek, subtle light-tech background */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-[2px] why-choose-bg-overlay" />
      </div>

      <div className="container-main relative z-10 why-choose-container">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start relative why-choose-content-wrapper">
          
          {/* Left Column: Sticky Title & Text */}
          <div className="lg:w-5/12 lg:sticky lg:top-32 self-start pt-4 z-20 why-choose-left-column">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="why-choose-header"
            >
              <span className="section-label inline-block mb-3 why-choose-label">WHY CHOOSE US</span>
              <h2 className="font-heading font-bold text-3xl md:text-5xl text-navy leading-tight why-choose-title">
                The ExpoGrowth <span className="text-brand why-choose-title-highlight">Advantage</span>
              </h2>
              <p className="mt-6 text-navy/90 font-medium text-lg leading-relaxed why-choose-desc">
                We don't just write code. We combine elite technical engineering with deep business intelligence to deliver high-performance digital solutions that actually drive growth and revenue.
              </p>
              
              <div className="mt-10 p-6 bg-white/70 backdrop-blur-xl rounded-2xl border border-white shadow-lg hidden lg:block relative overflow-hidden why-choose-cta-box">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 why-choose-cta-glow" />
                <h4 className="font-heading font-bold text-navy text-lg mb-2 why-choose-cta-title">Ready to scale?</h4>
                <p className="text-text-secondary text-sm mb-5 why-choose-cta-desc">Partner with a team that treats your product like their own.</p>
                <Link to="/contact" className="btn-primary w-full justify-center shadow-md hover:shadow-lg why-choose-cta-btn">
                  Start Your Project
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Scrolling Cards */}
          <div className="lg:w-7/12 flex flex-col gap-6 md:gap-8 relative z-10 why-choose-right-column">
            {features.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  )
}
