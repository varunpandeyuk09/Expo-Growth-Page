import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowUpRight } from 'lucide-react'
import { articles } from '@/data/articles'
import AnimatedSection from '@/components/animations/AnimatedSection'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'

const categories = ['All', 'A/B Testing', 'Frontend', 'Shopify', 'UI/UX', 'Performance', 'Business']

function BlogHero() {
  return (
    <section id="blog-hero" className="blog-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
      <div className="blog-hero-container container-main text-center">
        <p className="blog-hero-label section-label">BLOG</p>
        <h1 className="blog-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Insights & Resources</h1>
        <p className="blog-hero-description mt-5 text-text-secondary text-lg max-w-xl mx-auto">Stay updated with the latest trends, tips, and best practices in web development.</p>
        <p className="blog-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="blog-hero-home-link text-brand hover:underline">Home</Link> / Blog</p>
      </div>
    </section>
  )
}

import SEO from '@/components/SEO'

export default function BlogPage() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const filtered = articles.filter(a => {
    const matchCat = active === 'All' || a.category === active
    const matchQuery = !query || a.title.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQuery
  })
  const featured = articles[0]

  return (
    <div id="blog-page" className="blog-page-main">
      <SEO title="Blog & Insights" description="Read our latest articles on web development, A/B testing, and CRO strategies." />
      <BlogHero />

      {/* Search & Categories */}
      <section id="blog-filters" className="blog-filters-wrapper bg-white py-10">
        <div className="blog-filters-container container-main">
          <div className="blog-filters-layout flex flex-col xl:flex-row items-center justify-between gap-6 max-w-6xl mx-auto">
            <div className="blog-search-wrapper relative w-full xl:max-w-md flex-1">
              <Search className="blog-search-icon absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search articles..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="blog-search-input w-full bg-surface border border-border rounded-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-brand transition-colors"
              />
            </div>
            <div className="blog-categories flex flex-wrap justify-center gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`blog-category-button px-4 py-2 rounded-full text-sm font-ui font-medium transition-all ${active === c ? 'bg-brand text-white' : 'bg-surface border border-border text-text-secondary hover:border-brand hover:text-brand'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {!query && active === 'All' && (
        <section id="blog-featured" className="blog-featured-wrapper bg-white pb-10">
          <div className="blog-featured-container container-main">
            <AnimatedSection>
              <Link to={`/blog/${featured.slug}`} className="blog-featured-card group block bg-surface rounded-2xl overflow-hidden">
                <div className="blog-featured-grid grid md:grid-cols-2">
                  <div className="blog-featured-image-wrapper aspect-video md:aspect-auto">
                    <img src={featured.image} alt={featured.title} className="blog-featured-image w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="blog-featured-content p-8 lg:p-12 flex flex-col justify-center">
                    <span className="blog-featured-category inline-block bg-brand text-white text-xs font-ui font-medium px-3 py-1 rounded-full w-fit mb-3">{featured.category}</span>
                    <span className="blog-featured-date text-text-muted text-xs mb-3">{featured.date}</span>
                    <h3 className="blog-featured-title font-heading font-bold text-xl lg:text-2xl text-navy group-hover:text-brand transition-colors leading-snug">{featured.title}</h3>
                    <p className="blog-featured-excerpt text-text-secondary mt-3 leading-relaxed">{featured.excerpt}</p>
                    <span className="blog-featured-cta btn-primary w-fit mt-6">Read Article</span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section id="blog-grid-section" className="blog-grid-wrapper bg-white section-padding">
        <div className="blog-grid-container container-main">
          <StaggerContainer className="blog-grid grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.03}>
            {filtered.map((article) => (
              <StaggerItem key={article.id}>
                <Link to={`/blog/${article.slug}`} className="blog-grid-card group block bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="blog-grid-image-wrapper aspect-video overflow-hidden">
                    <img src={article.image} alt={article.title} className="blog-grid-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="blog-grid-content p-6">
                    <div className="blog-grid-meta flex items-center gap-3 mb-3">
                      <span className="blog-grid-category bg-surface text-brand text-xs font-ui font-medium px-3 py-1 rounded-full">{article.category}</span>
                      <span className="blog-grid-date text-text-muted text-xs">{article.date}</span>
                    </div>
                    <h3 className="blog-grid-title font-heading font-semibold text-navy leading-snug group-hover:text-brand transition-colors line-clamp-2">{article.title}</h3>
                    <p className="blog-grid-excerpt text-text-secondary text-sm mt-2 line-clamp-2">{article.excerpt}</p>
                    <span className="blog-grid-cta inline-flex items-center gap-1 text-brand font-ui font-medium text-sm mt-4 group-hover:gap-2 transition-all">
                      Read More <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
