import { Target, Eye } from 'lucide-react'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

const cards = [
  { icon: Target, title: 'Our Mission', text: "To empower e-commerce and growth-focused businesses with data-backed digital solutions that eliminate guesswork and maximize ROI. We believe every business deserves a world-class, high-converting digital presence.", bgImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80" },
  { icon: Eye, title: 'Our Vision', text: "To become the most trusted web development and CRO partner for businesses worldwide, known for technical excellence, rigorous A/B testing, and an unwavering commitment to skyrocketing our clients' conversion rates.", bgImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80" },
]

export default function MissionVisionSection() {
  return (
    <section id="about-mission-vision" className="about-mission-vision bg-surface section-padding">
      <div className="mission-vision-container container-main">
        <StaggerContainer className="mission-vision-grid grid md:grid-cols-2 gap-6" staggerDelay={0.15}>
          {cards.map(({ icon: Icon, title, text, bgImage }) => (
            <StaggerItem key={title} className="mission-vision-item h-full">
              <div className="mission-vision-card group relative bg-navy border border-white/10 rounded-2xl p-10 lg:p-12 shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-[0.4] pointer-events-none transition-opacity duration-300 group-hover:opacity-[0.6]">
                  <img src={bgImage} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 z-0 bg-gradient-to-t from-navy via-navy/80 to-navy/30 pointer-events-none" />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mission-vision-header flex items-center gap-4 mb-4 lg:mb-6">
                    <div className="mission-vision-icon-wrapper w-14 h-14 lg:w-16 lg:h-16 rounded-full brand-gradient flex items-center justify-center shrink-0 shadow-lg">
                      <Icon className="mission-vision-icon w-6 h-6 lg:w-7 lg:h-7 text-white" />
                    </div>
                    <h3 className="mission-vision-title font-heading font-bold text-xl md:text-2xl lg:text-3xl text-white">{title}</h3>
                  </div>
                  <p className="mission-vision-text text-white/80 mt-2 leading-relaxed">{text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
