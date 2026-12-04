import { useState, useCallback } from 'react'
import { Linkedin, ChevronLeft, ChevronRight } from 'lucide-react'
import { teamMembers } from '@/data/teamMembers'
import AnimatedSection from '@/components/animations/AnimatedSection'
import { motion } from 'motion/react'

export default function TeamSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length)
  }, [])

  const TeamCard = ({ member }: { member: typeof teamMembers[0] }) => (
    <div className="team-card bg-white border border-border rounded-2xl overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col w-full text-center">
      <div className="team-avatar-wrapper w-full aspect-[5/4] bg-gradient-to-br from-brand/20 via-surface to-brand/10 flex items-center justify-center shrink-0 border-b border-border/50 relative overflow-hidden">
        {member.avatar ? (
          <img src={member.avatar} alt={member.name} className="team-avatar w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 mix-blend-multiply contrast-105 brightness-105" loading="lazy" />
        ) : (
          <span className="team-initials font-heading font-bold text-5xl text-brand">{member.initials}</span>
        )}
      </div>
      <div className="team-info p-5 flex flex-col flex-grow items-center justify-center">
        <h3 className="team-name font-heading font-bold text-navy text-lg">{member.name}</h3>
        <p className="team-role text-brand text-xs font-ui mt-1">{member.title}</p>
        <div className="team-social mt-4">
          {member.linkedin ? (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-social-link text-text-muted hover:text-brand transition-colors"><Linkedin className="team-social-icon w-4 h-4" /></a>
          ) : (
            <a href="#" className="team-social-link text-text-muted hover:text-brand transition-colors"><Linkedin className="team-social-icon w-4 h-4" /></a>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <section id="about-team" className="about-team bg-white section-padding">
      <div className="team-container container-main">
        <AnimatedSection className="team-header text-center max-w-lg mx-auto">
          <p className="team-label section-label">OUR TEAM</p>
          <h2 className="team-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">Meet The Experts Behind ExpoGrowth</h2>
          <p className="team-subtitle mt-4 text-text-secondary">A passionate team of developers, designers, and strategists dedicated to your success</p>
        </AnimatedSection>

        {/* Desktop Layout: Flex Wrap Centered (3 top, 2 bottom) */}
        <div className="team-desktop-grid hidden md:flex flex-wrap justify-center gap-6 mt-16">
          {teamMembers.map((member) => (
            <motion.div 
              key={member.id} 
              className="team-item w-[calc(50%-12px)] lg:w-[260px] flex"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <TeamCard member={member} />
            </motion.div>
          ))}
        </div>

        {/* Mobile Slider Layout */}
        <div className="team-mobile-slider md:hidden px-2 mt-12">
          <div className="team-slider-container relative">
            <div className="team-slider-viewport overflow-hidden rounded-2xl">
              <motion.div 
                className="team-slider-track flex cursor-grab active:cursor-grabbing items-stretch"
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
                {teamMembers.map((member) => (
                  <div key={member.id} className="team-slider-item w-full flex-shrink-0 px-1 flex flex-col">
                    <TeamCard member={member} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Slider Controls */}
            <button onClick={prevSlide} className="team-slider-prev absolute left-0 top-1/2 -translate-y-1/2 -ml-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand transition-all focus:outline-none z-10">
              <ChevronLeft className="team-slider-icon w-5 h-5" />
            </button>
            <button onClick={nextSlide} className="team-slider-next absolute right-0 top-1/2 -translate-y-1/2 -mr-2 w-10 h-10 rounded-full bg-white shadow-lg border border-border/50 flex items-center justify-center text-navy hover:text-brand transition-all focus:outline-none z-10">
              <ChevronRight className="team-slider-icon w-5 h-5" />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="team-pagination flex gap-2 items-center justify-center mt-6">
            {teamMembers.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`team-pagination-dot rounded-full transition-all duration-300 ${idx === currentIndex ? 'h-2 w-6 bg-brand' : 'h-2 w-2 bg-brand/20'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
