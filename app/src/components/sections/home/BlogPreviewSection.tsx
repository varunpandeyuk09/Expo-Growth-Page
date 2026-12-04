import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { articles } from '@/data/articles'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'

export default function BlogPreviewSection() {
  const preview = articles.slice(0, 3)

  return (
    <section id="blog-preview-section" className="bg-surface section-padding blog-preview-section">
      <div className="container-main blog-preview-container">
        <AnimatedSection className="text-center max-w-lg mx-auto blog-preview-header">
          <p className="section-label blog-preview-label">INSIGHTS</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 blog-preview-title">Latest From Our Blog</h2>
          <p className="mt-4 text-text-secondary blog-preview-desc">Stay updated with the latest trends, tips, and insights in web development</p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 blog-preview-grid" staggerDelay={0.12}>
          {preview.map((article) => (
            <StaggerItem key={article.id}>
              <Link to={`/blog/${article.slug}`} className="group block bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 blog-preview-card">
                <div className="aspect-video overflow-hidden blog-preview-image-container">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 blog-preview-image" loading="lazy" />
                </div>
                <div className="p-6 blog-preview-content">
                  <div className="flex items-center gap-3 mb-3 blog-preview-meta">
                    <span className="bg-surface text-brand text-xs font-ui font-medium px-3 py-1 rounded-full blog-preview-category">{article.category}</span>
                    <span className="text-text-muted text-xs blog-preview-date">{article.date}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-navy leading-snug group-hover:text-brand transition-colors line-clamp-2 blog-preview-card-title">{article.title}</h3>
                  <p className="text-text-secondary text-sm mt-2 line-clamp-2 blog-preview-excerpt">{article.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-brand font-ui font-medium text-sm mt-4 group-hover:gap-2 transition-all blog-preview-read-more">
                    Read More <ArrowUpRight className="w-4 h-4 blog-preview-icon" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="text-center mt-12 blog-preview-btn-container">
          <Link to="/blog" className="btn-secondary blog-preview-btn">View All Articles <ArrowRight className="w-4 h-4 blog-preview-btn-icon" /></Link>
        </div>
      </div>
    </section>
  )
}
