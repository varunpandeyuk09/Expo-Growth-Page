import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react'
import { contactFAQs } from '@/data/faq'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import AnimatedSection from '@/components/animations/AnimatedSection'

function ContactHero() {
  return (
    <section id="contact-hero" className="contact-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
      <div className="contact-hero-container container-main text-center">
        <p className="contact-hero-label section-label">CONTACT US</p>
        <h1 className="contact-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Let's Start a Conversation</h1>
        <p className="contact-hero-description mt-5 text-text-secondary text-lg max-w-lg mx-auto">Have a project in mind? We'd love to hear from you. Reach out and let's discuss how we can help your business grow.</p>
        <p className="contact-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="contact-hero-home-link text-brand hover:underline">Home</Link> / Contact Us</p>
      </div>
    </section>
  )
}

function ContactFormSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', budget: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => { 
    e.preventDefault(); 
    setSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/mbdbzrka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (response.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' });
      } else {
        alert("Oops! There was a problem submitting your form");
      }
    } catch (error) {
      alert("Oops! There was a problem submitting your form");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact-form-section" className="contact-form-wrapper bg-white section-padding">
      <div className="contact-form-container container-main">
        <div className="contact-form-grid grid lg:grid-cols-[3fr_2fr] gap-10">
          <AnimatedSection>
            <h3 className="contact-form-title font-heading font-bold text-2xl text-navy">Send Us a Message</h3>
            <p className="contact-form-subtitle text-text-secondary text-sm mt-1">Fill out the form below and we'll get back to you within 24 hours.</p>

            {submitted ? (
              <div className="contact-success-wrapper text-center py-16">
                <div className="contact-success-icon-wrapper w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="contact-success-icon w-8 h-8 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="contact-success-title font-heading font-bold text-xl text-navy">Thank you!</h3>
                <p className="contact-success-text text-text-secondary mt-2">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form space-y-4 mt-8">
                <div className="contact-form-row grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="contact-input-name w-full bg-surface border border-border rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors" />
                  <input type="email" placeholder="Your Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="contact-input-email w-full bg-surface border border-border rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors" />
                </div>
                <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="contact-input-phone w-full bg-surface border border-border rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors" />
                <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="contact-select-service w-full bg-surface border border-border rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors appearance-none text-text-secondary">
                  <option value="">Select a Service</option>
                  <option value="ab-testing">A/B Testing</option>
                  <option value="custom">Custom Website Development</option>
                  <option value="shopify">Shopify Development</option>
                  <option value="landing">Landing Page Development</option>
                  <option value="redesign">Website Redesign</option>
                  <option value="customization">Website Customization</option>
                  <option value="performance">Performance Optimization</option>
                  <option value="maintenance">Website Maintenance</option>
                  <option value="other">Other</option>
                </select>
                <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="contact-select-budget w-full bg-surface border border-border rounded-full px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors appearance-none text-text-secondary">
                  <option value="">Estimated Budget</option>
                  <option value="under1k">Under $1,000</option>
                  <option value="1k-5k">$1,000 - $5,000</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k+">$25,000+</option>
                  <option value="not-sure">Not Sure</option>
                </select>
                <textarea placeholder="Tell us about your project..." required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="contact-input-message w-full bg-surface border border-border rounded-2xl px-5 py-3.5 text-sm focus:outline-none focus:border-brand transition-colors resize-none" />
                <button type="submit" disabled={submitting} className="contact-submit-btn btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed">
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="contact-info-wrapper bg-surface rounded-2xl p-8">
              <h4 className="contact-info-title font-heading font-bold text-xl text-navy">Contact Information</h4>
              <div className="contact-info-list mt-8 space-y-6">
                {[
                  { icon: Mail, label: 'Email Us', value: 'info@expogrowth.in' },
                  { icon: Phone, label: 'Call Us', value: '+91 97735 82494' },
                  { icon: MapPin, label: 'Visit Us', value: 'Golana Karadiya, Near Awas Vikas Colony, Almora 263601, Uttarakhand' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="contact-info-item flex gap-4">
                    <div className="contact-info-icon-wrapper w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="contact-info-icon w-5 h-5 text-brand" />
                    </div>
                    <div className="contact-info-text">
                      <p className="contact-info-label font-heading font-semibold text-sm text-text-secondary">{label}</p>
                      <p className="contact-info-value text-navy text-[15px] mt-0.5">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-hours-wrapper mt-8">
                <h5 className="contact-hours-title font-heading font-semibold text-navy mb-3">Business Hours</h5>
                <div className="contact-hours-list space-y-2 text-sm text-text-secondary">
                  <p className="contact-hours-item">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="contact-hours-item">Saturday: 10:00 AM - 4:00 PM</p>
                  <p className="contact-hours-item">Sunday: Closed</p>
                </div>
              </div>

              <div className="contact-social-wrapper mt-8">
                <h5 className="contact-social-title font-heading font-semibold text-navy mb-3">Follow Us</h5>
                <div className="contact-social-list flex gap-4">
                  {[Linkedin, Twitter].map((Icon, i) => (
                    <a key={i} href="#" className="contact-social-link w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-text-muted hover:text-brand hover:border-brand transition-colors">
                      <Icon className="contact-social-icon w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

function ContactFAQSection() {
  return (
    <section id="contact-faq" className="contact-faq-wrapper bg-white section-padding">
      <div className="contact-faq-container container-main max-w-3xl">
        <AnimatedSection className="contact-faq-header text-center">
          <p className="contact-faq-label section-label">FAQ</p>
          <h2 className="contact-faq-title font-heading font-bold text-3xl md:text-4xl text-navy mt-4">Common Questions</h2>
        </AnimatedSection>
        <div className="contact-faq-accordion-wrapper mt-12">
          <Accordion type="single" collapsible className="contact-faq-accordion space-y-3">
            {contactFAQs.map(({ id, question, answer }) => (
              <AccordionItem key={id} value={id} className="contact-faq-item bg-white border border-border shadow-sm rounded-2xl px-6 md:px-8 hover:shadow-md hover:border-brand/40 data-[state=open]:border-brand data-[state=open]:shadow-md transition-all duration-300 relative overflow-hidden group">
                <div className="contact-faq-indicator absolute left-0 top-0 bottom-0 w-1 bg-brand opacity-0 group-hover:opacity-50 group-data-[state=open]:opacity-100 transition-opacity duration-300" />
                
                <AccordionTrigger className="contact-faq-trigger text-left py-6 hover:no-underline transition-colors [&>svg]:text-brand [&>svg]:w-5 [&>svg]:h-5 [&>svg]:transition-transform [&>svg]:duration-300">
                  <div className="contact-faq-trigger-content flex items-center gap-4 flex-1">
                    <div className="contact-faq-q-icon w-10 h-10 rounded-full bg-brand/5 border border-brand/10 flex items-center justify-center flex-shrink-0 group-data-[state=open]:bg-brand group-data-[state=open]:border-brand transition-colors duration-300">
                      <span className="contact-faq-q-text font-heading font-bold text-sm text-brand group-data-[state=open]:text-white transition-colors duration-300">Q.</span>
                    </div>
                    <span className="contact-faq-question font-heading font-semibold text-navy text-[16px] group-hover:text-brand group-data-[state=open]:text-brand transition-colors">{question}</span>
                  </div>
                </AccordionTrigger>
                
                <AccordionContent className="contact-faq-answer text-text-secondary text-[15px] leading-relaxed pb-6 pl-[56px] pr-6">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

import SEO from '@/components/SEO'

export default function ContactPage() {
  return (
    <div id="contact-page" className="contact-page-main">
      <SEO title="Contact Us" description="Get in touch with ExpoGrowth to discuss your web development, CRO, and digital growth needs." />
      <ContactHero />
      <ContactFormSection />

      {/* Map */}
      <section id="contact-map" className="contact-map-wrapper relative h-[400px] bg-surface">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3468.6!2d79.66!3d29.60!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDM2JzAwLjAiTiA3OcKwMzknMzYuMCJF!5e0!3m2!1sen!2sin!4v1"
          className="contact-map-iframe w-full h-full border-0"
          loading="lazy"
          title="ExpoGrowth Location"
        />
        <div className="contact-map-info absolute bottom-6 left-6 bg-white rounded-2xl p-5 shadow-lg max-w-xs">
          <h4 className="contact-map-title font-heading font-semibold text-navy">ExpoGrowth Private Limited</h4>
          <p className="contact-map-address text-text-secondary text-sm mt-1">Golana Karadiya, Near Awas Vikas Colony, Almora 263601, Uttarakhand</p>
          <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="contact-map-link text-brand text-sm font-medium mt-2 inline-flex items-center gap-1">Get Directions <span>&#8599;</span></a>
        </div>
      </section>

      <ContactFAQSection />
    </div>
  )
}
