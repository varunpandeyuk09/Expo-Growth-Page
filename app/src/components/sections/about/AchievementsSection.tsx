import CountUp from 'react-countup'
import { achievements } from '@/data/achievements'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'

export default function AchievementsSection() {
  return (
    <section id="about-achievements" className="about-achievements bg-white section-padding">
      <div className="achievements-container container-main">
        <AnimatedSection className="achievements-header text-center">
          <p className="achievements-label section-label">ACHIEVEMENTS</p>
          <h2 className="achievements-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">Numbers That Speak For Us</h2>
        </AnimatedSection>

        <StaggerContainer className="achievements-grid grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16" staggerDelay={0.08}>
          {achievements.map(({ id, numericEnd, suffix, label }) => (
            <StaggerItem key={id} className="achievement-item h-full">
              <div className="achievement-card bg-white border border-border rounded-2xl p-8 lg:p-10 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-center items-center">
                <CountUp end={numericEnd} suffix={suffix} duration={2} enableScrollSpy scrollSpyOnce className="achievement-value font-heading font-bold text-4xl lg:text-5xl text-brand" aria-label={label} />
                <p className="achievement-label-text text-text-secondary text-sm mt-2 leading-tight">{label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
