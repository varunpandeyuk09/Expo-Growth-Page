import { motion } from 'motion/react'
import AnimatedSection from '@/components/animations/AnimatedSection'
import { ClipboardList, Map, Code2, Activity, Rocket } from 'lucide-react'

const steps = [
  { number: '01', title: 'Requirement Gathering', desc: 'We understand your goals, audience, and requirements', icon: ClipboardList },
  { number: '02', title: 'Strategy & Planning', desc: 'We create a detailed roadmap with timelines and milestones', icon: Map },
  { number: '03', title: 'Development', desc: 'Clean, scalable code with modern technologies', icon: Code2 },
  { number: '04', title: 'Testing & Optimization', desc: 'Rigorous testing for performance, security, and UX', icon: Activity },
  { number: '05', title: 'Launch & Support', desc: 'Smooth deployment with ongoing maintenance and support', icon: Rocket },
]

export default function ProcessSection() {
  return (
    <section id="process-section" className="relative bg-surface section-padding overflow-hidden process-section">
      
      {/* Background Image with Premium Overlay */}
      <div className="absolute inset-0 z-0 process-bg-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000" 
          alt="Team Brainstorming Process" 
          className="w-full h-full object-cover opacity-70 process-bg-img"
        />
        <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-[4px] process-bg-overlay" />
      </div>

      <div className="container-main relative z-10 process-container">
        <AnimatedSection className="text-center max-w-lg mx-auto mb-16 process-header">
          <span className="section-label bg-white/50 backdrop-blur-md px-4 py-1.5 rounded-full inline-block process-label">OUR PROCESS</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-5 process-title">How We Work</h2>
          <p className="mt-4 text-text-secondary font-medium process-desc">A streamlined process designed to deliver exceptional results every time</p>
        </AnimatedSection>

        <div className="relative z-10 process-content-wrapper">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-4 relative z-10 process-grid">
            {steps.map(({ number, title, desc, icon: Icon }, i) => (
              <motion.div
              key={number}
              className="group relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center process-step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: "easeOut" }}
            >
              
              {/* Mobile connecting line to next item */}
              {i < steps.length - 1 && (
                <div className="md:hidden absolute top-[56px] left-[27px] w-[2px] h-[calc(100%-56px+40px)] bg-brand/15 z-[-1] process-line-mobile">
                  <motion.div
                    className="w-full bg-brand process-line-fill-mobile"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.6, delay: i * 0.2 }}
                    style={{ transformOrigin: 'top' }}
                  />
                </div>
              )}

              {/* Desktop connecting line to next item */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-[27px] left-[50%] w-[calc(100%+1rem)] h-[2px] bg-brand/15 z-[-1] process-line-desktop">
                  <motion.div
                    className="h-full bg-brand process-line-fill-desktop"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '-10% 0px' }}
                    transition={{ duration: 0.6, delay: i * 0.2 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </div>
              )}

              {/* Icon Container */}
              <div className="w-14 h-14 shrink-0 rounded-full bg-white border border-border/50 text-brand group-hover:bg-brand group-hover:text-white transition-all duration-500 flex items-center justify-center relative shadow-sm group-hover:shadow-brand/30 group-hover:shadow-lg group-hover:rotate-[360deg] md:mb-5 mr-5 md:mr-0 z-10 process-icon-wrapper">
                <Icon className="w-6 h-6 process-icon" />
                <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-brand text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-sm group-hover:scale-110 transition-transform duration-300 process-number-badge">
                  {number}
                </div>
              </div>
              
              {/* Text Content */}
              <div className="pt-1 md:pt-0 process-text-content">
                <h4 className="font-heading font-bold text-navy text-lg mb-1 md:mb-2 group-hover:text-brand transition-colors duration-300 process-step-title">{title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed max-w-[280px] md:max-w-none mx-auto process-step-desc">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      </div>
    </section>
  )
}
