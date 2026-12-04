import { Link } from 'react-router-dom'
import { Linkedin, Twitter, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
]

import { services } from '@/data/services'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    toast.success('Thanks for subscribing!')
    setEmail('')
  }

  return (
    <footer id="main-footer" className="footer-container bg-navy text-white">
      <div className="footer-inner container-main pt-16 pb-6 lg:pt-20 lg:pb-6">
        <div className="footer-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="footer-company-info">
            <div className="footer-logo-wrapper flex items-center mb-5">
              <img src="/images/logo-trimmed.png" alt="ExpoGrowth Logo" className="h-14 w-auto object-contain mix-blend-screen" style={{ filter: 'invert(1) grayscale(1) brightness(200%)' }} />
            </div>
            <p className="footer-description text-text-muted text-sm leading-relaxed mb-6">
              IT & web development company helping businesses grow online since 2020.
            </p>
            <div className="footer-socials flex items-center gap-4">
              {[Linkedin, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="footer-social-link text-text-muted hover:text-white transition-colors">
                  <Icon className="footer-social-icon w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-quick-links">
            <h4 className="footer-heading font-heading font-semibold text-base mb-5">Quick Links</h4>
            <ul className="footer-list space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label} className="footer-list-item">
                  <Link to={link.href} className="footer-link text-text-muted text-sm hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-services">
            <h4 className="footer-heading font-heading font-semibold text-base mb-5">Our Services</h4>
            <ul className="footer-list space-y-3">
              {services.slice(0, 7).map((service) => (
                <li key={service.id} className="footer-list-item">
                  <Link to={`/services/${service.slug}`} className="footer-link text-text-muted text-sm hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4 className="footer-heading font-heading font-semibold text-base mb-5">Stay Updated</h4>
            <p className="footer-newsletter-desc text-text-muted text-sm mb-4">Subscribe for latest tech insights and company updates.</p>
            <form className="footer-newsletter-form flex gap-2" onSubmit={handleSubscribe}>
              <div className="footer-input-wrapper relative flex-1">
                <Mail className="footer-input-icon absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  placeholder="Your email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="footer-input w-full bg-white/[0.08] border border-white/[0.12] rounded-full pl-10 pr-4 py-3 text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-sky-brand transition-colors"
                />
              </div>
              <button type="submit" className="footer-newsletter-btn btn-primary px-5 py-3 text-sm whitespace-nowrap">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mt-12 pt-6 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="footer-copyright text-text-secondary text-xs">&copy; {new Date().getFullYear()} ExpoGrowth Private Limited. All rights reserved.</p>
          <p className="footer-credit text-text-secondary text-xs">Designed & Developed by ExpoGrowth</p>
        </div>
      </div>
    </footer>
  )
}
