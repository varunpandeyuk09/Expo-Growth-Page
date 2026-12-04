import { Lock, Clock, Users, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'

const models = [
  {
    icon: Lock, title: 'Fixed Price Model',
    desc: 'Perfect for well-defined projects with clear requirements and scope. Get a fixed quote and timeline before we start.',
    features: ['Clear scope & deliverables', 'Fixed budget & timeline', 'Milestone-based payments', 'No hidden costs'],
    cta: 'Get a Quote', badge: 'MOST POPULAR',
  },
  {
    icon: Clock, title: 'Time & Material Model',
    desc: 'Ideal for projects with evolving requirements. Pay for the actual time and resources used with full transparency.',
    features: ['Flexible scope changes', 'Pay as you go', 'Weekly/monthly billing', 'Priority on features'],
    cta: 'Discuss Your Project',
  },
  {
    icon: Users, title: 'Dedicated Team Model',
    desc: 'Get a dedicated team of developers working exclusively on your project. Best for long-term partnerships.',
    features: ['Full-time dedicated team', 'Direct communication', 'Scalable team size', 'Long-term partnership'],
    cta: 'Build Your Team',
  },
]

export default function WorkingModelsSection() {
  return (
    <section id="working-models-section" className="gradient-dark section-padding working-models-section">
      <div className="container-main working-models-container">
        <AnimatedSection className="text-center max-w-xl mx-auto working-models-header">
          <p className="section-label text-sky-brand working-models-label">ENGAGEMENT MODELS</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mt-4 working-models-title">Flexible Working Models</h2>
          <p className="mt-4 text-text-muted working-models-desc">Choose the engagement model that best fits your project needs and budget</p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16 working-models-grid" staggerDelay={0.15}>
          {models.map(({ icon: Icon, title, desc, features, cta, badge }) => (
            <StaggerItem key={title}>
              <div className="relative bg-navy-light border border-white/[0.08] rounded-2xl p-8 lg:p-10 hover:border-sky-brand/30 hover:-translate-y-1 hover:shadow-glow transition-all duration-300 group working-models-card">
                {badge && (
                  <span className="absolute -top-3 right-6 bg-brand text-white text-[11px] font-ui font-semibold px-3 py-1 rounded-full working-models-badge">
                    {badge}
                  </span>
                )}
                <Icon className="w-8 h-8 text-sky-brand mb-5 working-models-icon" />
                <h3 className="font-heading font-bold text-xl text-white mb-3 working-models-card-title">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 working-models-card-desc">{desc}</p>
                <ul className="space-y-3 mb-8 working-models-features-list">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-text-muted working-models-feature-item">
                      <Check className="w-4 h-4 text-sky-brand flex-shrink-0 working-models-check-icon" /> <span className="working-models-feature-text">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary text-sm w-full justify-center working-models-cta-btn">{cta}</Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
