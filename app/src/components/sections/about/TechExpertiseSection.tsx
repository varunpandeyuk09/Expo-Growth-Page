import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

interface TechCategoryProps { title: string; items: string[] }

const TechCategory = ({ title, items }: TechCategoryProps) => (
  <div className="tech-card bg-white border border-border rounded-2xl p-8 h-full flex flex-col">
    <h4 className="tech-category-title font-heading font-semibold text-navy shrink-0">{title}</h4>
    <div className="tech-category-divider w-full h-px bg-border-light my-4" />
    <div className="tech-tags flex flex-wrap gap-3">
      {items.map((item) => (
        <span key={item} className="tech-tag bg-surface text-brand px-3 py-1.5 rounded-lg text-sm font-ui font-medium">{item}</span>
      ))}
    </div>
  </div>
)

const categories: TechCategoryProps[] = [
  { title: 'CRO & A/B Testing', items: ['Optimizely', 'VWO', 'Convert', 'AB Tasty', 'Google Tag Manager', 'Varify.io'] },
  { title: 'Frontend & Design', items: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3', 'Figma'] },
  { title: 'E-commerce & CMS', items: ['Shopify', 'Liquid', 'WordPress'] },
]

export default function TechExpertiseSection() {
  return (
    <section id="about-tech" className="about-tech bg-surface section-padding">
      <div className="tech-container container-main">
        <AnimatedSection className="tech-header text-center max-w-lg mx-auto">
          <p className="tech-label section-label">TECH STACK</p>
          <h2 className="tech-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">Technologies We Master</h2>
          <p className="tech-subtitle mt-4 text-text-secondary">We use the latest and most reliable technologies to build exceptional digital products</p>
        </AnimatedSection>

        <StaggerContainer className="tech-grid grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16" staggerDelay={0.15}>
          {categories.map((cat) => (
            <StaggerItem key={cat.title} className="tech-item h-full">
              <TechCategory {...cat} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
