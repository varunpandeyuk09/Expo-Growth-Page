import { useParams, Link } from 'react-router-dom'
import { Twitter, Linkedin, Facebook, Link2 } from 'lucide-react'
import { articles } from '@/data/articles'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'

import SEO from '@/components/SEO'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const article = articles.find(a => a.slug === slug)
  if (!article) return <div className="pt-40 text-center text-text-secondary">Article not found</div>

  const related = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3)

  return (
    <div id="blog-detail-page" className="blog-detail-page-main">
      <SEO title={`${article.title} | Blog`} description={article.excerpt} image={article.image} />
      {/* Article Header */}
      <section id="blog-detail-header" className="blog-detail-header-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
        <div className="blog-detail-header-container container-main max-w-3xl text-center">
          <p className="blog-detail-breadcrumb text-text-muted text-sm mb-4"><Link to="/" className="blog-detail-home-link text-brand hover:underline">Home</Link> / <Link to="/blog" className="blog-detail-blog-link text-brand hover:underline">Blog</Link> / <span className="blog-detail-breadcrumb-current text-text-muted">{article.title.slice(0, 40)}...</span></p>
          <span className="blog-detail-category inline-block bg-brand text-white text-xs font-ui font-medium px-3 py-1 rounded-full mb-4">{article.category}</span>
          <h1 className="blog-detail-title font-heading font-bold text-2xl md:text-4xl lg:text-5xl text-navy leading-tight">{article.title}</h1>
          <div className="blog-detail-meta flex items-center justify-center gap-4 mt-6 text-sm text-text-muted">
            <div className="blog-detail-author flex items-center gap-2">
              {/* <div className="blog-detail-avatar-wrapper w-8 h-8 rounded-full overflow-hidden"><img src={article.author.avatar} alt={article.author.name} className="blog-detail-avatar w-full h-full object-cover" /></div> */}
              {/* <span className="blog-detail-author-name text-navy font-medium">{article.author.name}</span> */}
            </div>
            <span className="blog-detail-date">{article.date}</span>
            <span className="blog-detail-read-time">{article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      <section id="blog-detail-featured-image" className="blog-detail-image-wrapper bg-white pb-10">
        <div className="blog-detail-image-container container-main max-w-4xl">
          <img src={article.image} alt={article.title} className="blog-detail-image w-full rounded-2xl shadow-lg" loading="eager" />
        </div>
      </section>

      {/* Article Content */}
      <section id="blog-detail-content" className="blog-detail-content-wrapper bg-white pb-16">
        <div className="blog-detail-content-container container-main max-w-3xl">
          <div className="blog-detail-prose prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />

          {/* Tags & Share */}
          <div className="blog-detail-footer mt-12 pt-8 border-t border-border">
            <div className="blog-detail-tags-share flex flex-wrap items-center justify-between gap-4">
              <div className="blog-detail-tags flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span key={tag} className="blog-detail-tag bg-surface text-brand px-4 py-1.5 rounded-full text-xs font-ui font-medium">{tag}</span>
                ))}
              </div>
              <div className="blog-detail-share flex items-center gap-2">
                <span className="blog-detail-share-label text-text-secondary text-sm mr-2">Share:</span>
                <button onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}&text=${encodeURIComponent(article.title)}`, '_blank')} className="blog-detail-share-button w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-brand hover:bg-brand/10 transition-colors" aria-label="Share on Twitter">
                  <Twitter className="w-4 h-4" />
                </button>
                <button onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, '_blank')} className="blog-detail-share-button w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-brand hover:bg-brand/10 transition-colors" aria-label="Share on LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </button>
                <button onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, '_blank')} className="blog-detail-share-button w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-brand hover:bg-brand/10 transition-colors" aria-label="Share on Facebook">
                  <Facebook className="w-4 h-4" />
                </button>
                <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert('Link copied!'); }} className="blog-detail-share-button w-8 h-8 rounded-full bg-surface flex items-center justify-center text-text-muted hover:text-brand hover:bg-brand/10 transition-colors" aria-label="Copy link">
                  <Link2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Author Bio */}
            {/* <div className="blog-detail-author-bio mt-10 bg-surface rounded-2xl p-6 flex gap-5 items-start">
              <img src={article.author.avatar} alt={article.author.name} className="blog-detail-author-bio-avatar w-20 h-20 rounded-full object-cover flex-shrink-0" />
              <div className="blog-detail-author-bio-info">
                <h4 className="blog-detail-author-bio-name font-heading font-semibold text-navy">{article.author.name}</h4>
                <p className="blog-detail-author-bio-title text-brand text-sm">{article.author.title}, ExpoGrowth</p>
                <p className="blog-detail-author-bio-desc text-text-secondary text-sm mt-2">Passionate about web development and helping businesses grow through technology. Follow for more insights.</p>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section id="blog-detail-related" className="blog-detail-related-wrapper bg-surface py-16">
          <div className="blog-detail-related-container container-main">
            <AnimatedSection>
              <h3 className="blog-detail-related-title font-heading font-bold text-2xl text-navy mb-8">Related Articles</h3>
            </AnimatedSection>
            <StaggerContainer className="blog-detail-related-grid grid grid-cols-1 md:grid-cols-3 gap-6" staggerDelay={0.12}>
              {related.map((a) => (
                <StaggerItem key={a.id}>
                  <Link to={`/blog/${a.slug}`} className="blog-detail-related-card group block bg-white border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <div className="blog-detail-related-image-wrapper aspect-video overflow-hidden">
                      <img src={a.image} alt={a.title} className="blog-detail-related-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                    <div className="blog-detail-related-content p-5">
                      <span className="blog-detail-related-category text-brand text-xs font-ui font-medium">{a.category}</span>
                      <h4 className="blog-detail-related-card-title font-heading font-semibold text-navy text-sm mt-1 group-hover:text-brand transition-colors line-clamp-2">{a.title}</h4>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}
    </div>
  )
}
