import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, ArrowUpRight, Briefcase, LayoutGrid, Mail, Users } from 'lucide-react'
import SEO from '@/components/SEO'

const helpfulLinks = [
  { label: 'Services', description: 'Explore what we do', href: '/services', icon: Briefcase },
  { label: 'Portfolio', description: 'See our recent work', href: '/portfolio', icon: LayoutGrid },
  { label: 'About Us', description: 'Meet the team behind ExpoGrowth', href: '/about', icon: Users },
  { label: 'Contact', description: 'Tell us about your project', href: '/contact', icon: Mail },
]

export default function NotFoundPage() {
  return (
    <div id="not-found-page" className="not-found-page-main">
      <SEO
        title="Page Not Found (404)"
        description="The page you are looking for could not be found. Explore our services, portfolio and contact ExpoGrowth."
      />

      <section id="not-found-hero" className="not-found-hero relative overflow-hidden bg-gradient-to-br from-surface via-white to-brand-light">
        {/* Decorative background */}
        <div aria-hidden="true" className="not-found-bg pointer-events-none absolute inset-0">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-sky-brand/10 blur-3xl" />
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/10" />
          <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand/5" />
        </div>

        <div className="not-found-container container-main relative py-16 md:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="not-found-content mx-auto max-w-3xl text-center"
          >
            <p className="not-found-breadcrumb mb-8 text-sm text-text-muted">
              <Link to="/" className="not-found-home-link text-brand hover:underline">Home</Link> / 404
            </p>

            <span className="not-found-badge inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 font-ui text-xs font-semibold uppercase tracking-[2px] text-brand shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Error 404
            </span>

            <h1 className="not-found-code mt-6 select-none font-heading text-[96px] font-extrabold leading-none tracking-tight md:text-[140px] lg:text-[168px]">
              <span className="sr-only">404 - Page not found</span>
              <span aria-hidden="true" className="bg-gradient-to-r from-brand via-sky-brand to-brand bg-clip-text text-transparent">404</span>
            </h1>

            <p className="not-found-title mt-4 font-heading text-2xl font-bold text-navy md:text-4xl">
              This page took a wrong turn
            </p>
            <p className="not-found-description mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
              The page you&apos;re looking for doesn&apos;t exist, may have been moved, or the link could be broken. Let&apos;s get you back to something useful.
            </p>

            <div className="not-found-actions mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/" className="not-found-btn btn-primary w-full sm:w-auto">
                <ArrowLeft className="h-4 w-4" /> Back to Home
              </Link>
              <Link to="/portfolio" className="not-found-btn btn-secondary w-full bg-white/70 sm:w-auto">
                View Our Portfolio <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="not-found-links-wrapper mx-auto mt-14 max-w-5xl md:mt-16"
          >
            <p className="not-found-links-label text-center font-ui text-xs font-semibold uppercase tracking-[2px] text-text-muted">
              Popular destinations
            </p>

            <div className="not-found-links mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {helpfulLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="not-found-link-card group flex items-start gap-4 rounded-2xl border border-border bg-white p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 font-heading text-base font-bold text-navy">
                        {link.label}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-text-secondary">{link.description}</span>
                    </span>
                  </Link>
                )
              })}
            </div>

            <p className="not-found-help mt-8 text-center text-sm text-text-secondary">
              Still need help?{' '}
              <Link to="/contact" className="not-found-contact-link font-semibold text-brand hover:underline">
                Get in touch with our team
              </Link>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
