import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import AnimatedSection from '@/components/animations/AnimatedSection'

const serviceOptions = [
  { value: 'ab-testing', label: 'A/B Testing' },
  { value: 'custom', label: 'Custom Website Development' },
  { value: 'shopify', label: 'Shopify Development' },
  { value: 'landing', label: 'Landing Page Development' },
  { value: 'redesign', label: 'Website Redesign' },
  { value: 'customization', label: 'Website Customization' },
  { value: 'performance', label: 'Performance Optimization' },
  { value: 'maintenance', label: 'Website Maintenance' },
  { value: 'other', label: 'Other' },
]

export default function ContactCTASection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      const response = await fetch("https://formspree.io/f/mbdbzrka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      })
      
      if (response.ok) {
        setSubmitted(true)
        setForm({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        alert("Oops! There was a problem submitting your form")
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact-cta-section" className="relative bg-[#0A1628] section-padding overflow-hidden contact-cta-section">
      {/* Premium Background Glow Effects */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/10 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3 contact-cta-glow-top" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3 contact-cta-glow-bottom" />
      
      <div className="container-main relative z-10 contact-cta-container">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-20 items-center contact-cta-grid">
          <AnimatedSection direction="left" className="contact-cta-left-panel">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-bold tracking-widest uppercase mb-6 contact-cta-label">
              GET IN TOUCH
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mt-2 leading-[1.1] contact-cta-title">
              Ready to Grow Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-sky-400 contact-cta-title-highlight">Business?</span>
            </h2>
            <p className="mt-6 text-text-muted text-lg leading-relaxed max-w-md contact-cta-desc">
              Let's discuss your project and create something amazing together. Our team is ready to help you achieve your digital goals.
            </p>
            
            <div className="mt-12 space-y-6 contact-cta-info-list">
              {[
                { icon: Mail, text: 'info@expogrowth.in' },
                { icon: Phone, text: '+91 97735 82494' },
                { icon: MapPin, text: 'Golana Karadiya, Near Awas Vikas Colony, Almora 263601, Uttarakhand' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-4 group contact-cta-info-item">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand/20 group-hover:border-brand/30 transition-colors contact-cta-info-icon-wrapper">
                    <Icon className="w-5 h-5 text-brand contact-cta-info-icon" />
                  </div>
                  <span className="text-white/80 text-[15px] pt-2 group-hover:text-white transition-colors contact-cta-info-text">{text}</span>
                </div>
              ))}
            </div>
            
            <div className="flex items-center gap-6 mt-12 pt-10 border-t border-white/10 contact-cta-social-container">
              <span className="text-white/40 text-sm font-medium contact-cta-social-label">Follow us</span>
              {['LinkedIn', 'Twitter'].map((s) => (
                <a key={s} href="#" className="text-white/60 hover:text-brand transition-colors text-sm font-medium contact-cta-social-link">{s}</a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2} className="contact-cta-right-panel">
            <div className="relative contact-cta-form-wrapper">
              {/* Decorative abstract elements behind form */}
              <div className="absolute -inset-1 bg-gradient-to-b from-brand/20 to-transparent rounded-3xl blur-xl opacity-50 contact-cta-form-bg" />
              
              <div className="relative bg-[#0F1C2E]/80 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.2)] rounded-3xl p-8 md:p-10 contact-cta-form-container">
                {submitted ? (
                  <div className="text-center py-12 contact-cta-success-message">
                    <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6 contact-cta-success-icon-wrapper">
                      <svg className="w-10 h-10 text-green-400 contact-cta-success-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-white contact-cta-success-title">Thank you!</h3>
                    <p className="text-text-muted mt-3 text-lg contact-cta-success-desc">We'll get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 contact-cta-form">
                    <div className="space-y-4 contact-cta-input-group">
                      <div className="relative group contact-cta-input-wrapper">
                        <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-[15px] focus:outline-none focus:bg-white/10 focus:border-brand/50 transition-all contact-cta-input" />
                      </div>
                      
                      <div className="relative group contact-cta-input-wrapper">
                        <input type="email" placeholder="Your Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-[15px] focus:outline-none focus:bg-white/10 focus:border-brand/50 transition-all contact-cta-input" />
                      </div>
                      
                      <div className="relative group contact-cta-input-wrapper">
                        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-[15px] focus:outline-none focus:bg-white/10 focus:border-brand/50 transition-all contact-cta-input" />
                      </div>
                      
                      <div className="relative group contact-cta-input-wrapper">
                        <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white text-[15px] focus:outline-none focus:bg-white/10 focus:border-brand/50 transition-all appearance-none cursor-pointer contact-cta-select">
                          <option value="" className="bg-[#0F1C2E] text-white/50 contact-cta-option">Select Service</option>
                          {serviceOptions.map(opt => (
                            <option key={opt.value} value={opt.value} className="bg-[#0F1C2E] text-white py-2 contact-cta-option">{opt.label}</option>
                          ))}
                        </select>
                        <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-white/40 group-hover:text-white/70 transition-colors contact-cta-select-icon">
                          <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>
                      </div>
                      
                      <div className="relative group contact-cta-input-wrapper">
                        <textarea placeholder="Tell us about your project" required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-white/30 text-[15px] focus:outline-none focus:bg-white/10 focus:border-brand/50 transition-all resize-none contact-cta-textarea" />
                      </div>
                    </div>
                    <button type="submit" disabled={submitting} className="w-full bg-brand hover:bg-brand-light text-white font-bold py-4 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all active:scale-[0.98] mt-2 disabled:opacity-70 disabled:cursor-not-allowed contact-cta-submit-btn">
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
