import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { motion, useScroll } from 'motion/react'
import { navLinks } from '@/data/navLinks'

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const location = useLocation()
  
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setIsMobileOpen(false)
    setActiveDropdown(null)
  }, [location.pathname])

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/'
    return location.pathname.startsWith(href)
  }

  return (
    <>
      <header id="main-header" className="header-container fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-border/50 border-t-4 border-t-brand transform-gpu">
        <div className="header-inner container-main">
          <div className="header-wrapper flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="header-logo-link flex items-center">
              <img src="/images/logo-trimmed.png" alt="ExpoGrowth Logo" className="h-14 w-auto object-contain mix-blend-multiply" />
            </Link>

            {/* Desktop Nav */}
            <nav className="header-nav-desktop hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="header-nav-item relative"
                  onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    to={link.href}
                    className={`header-nav-link flex items-center gap-1 px-4 py-2 text-[15px] font-medium transition-colors rounded-lg ${
                      isActive(link.href)
                        ? 'text-brand bg-brand/5'
                        : 'text-text-primary hover:text-brand hover:bg-brand/5'
                    }`}
                  >
                    {link.label}
                    {link.dropdown && <ChevronDown className="w-4 h-4" />}
                  </Link>

                  {link.dropdown && activeDropdown === link.label && (
                    <div className="header-nav-dropdown-wrapper absolute top-full left-0 pt-2 w-56 z-50">
                      <div className="header-nav-dropdown bg-white rounded-xl shadow-xl border border-border p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="header-nav-dropdown-link block px-4 py-2.5 text-sm text-text-primary hover:bg-surface rounded-lg transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="header-cta-desktop hidden lg:block">
              <Link to="/contact" className="header-cta-link btn-primary text-sm px-6 py-2.5">
                Get Free Consultation
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="header-mobile-toggle lg:hidden p-2 text-navy"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
          
          {/* Scroll Progress Bar */}
          <motion.div
            className="header-scroll-progress absolute bottom-0 left-0 right-0 h-[3px] bg-brand origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <>
          <div
            className="header-mobile-overlay fixed inset-0 bg-navy/40 z-40 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
          <div id="mobile-menu" className="header-mobile-menu fixed top-0 right-0 bottom-0 w-[320px] max-w-full bg-white z-50 shadow-xl lg:hidden animate-in slide-in-from-right duration-300">
            <div className="header-mobile-inner p-6 pt-20">
              <nav className="header-mobile-nav flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`header-mobile-link px-4 py-3 text-[15px] font-medium rounded-lg transition-colors ${
                      isActive(link.href)
                        ? 'text-brand bg-surface'
                        : 'text-text-primary hover:bg-surface'
                    }`}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="header-mobile-cta mt-6">
                <Link to="/contact" className="header-mobile-cta-link btn-primary w-full" onClick={() => setIsMobileOpen(false)}>
                  Get Free Consultation
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
