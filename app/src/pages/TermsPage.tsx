import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Introduction',
    content: '<p>These Terms and Conditions ("Terms") govern your use of the ExpoGrowth Private Limited website and services. By accessing or using our services, you agree to be bound by these Terms.</p><p>If you disagree with any part of these terms, you may not access our services.</p>',
  },
  {
    title: 'Definitions',
    content: '<ul><li>"Company", "We", "Us", "Our" refers to ExpoGrowth Private Limited.</li><li>"Client", "You", "Your" refers to the individual or entity using our services.</li><li>"Services" refers to the web development and related services provided by ExpoGrowth.</li><li>"Project" refers to the specific work agreed upon between ExpoGrowth and the Client.</li></ul>',
  },
  {
    title: 'Services',
    content: '<p>ExpoGrowth provides web development services including but not limited to: frontend development, Shopify development, website customization, landing page development, website redesign, performance optimization, and maintenance services.</p><p>The specific scope of services will be defined in a separate proposal or agreement for each project.</p>',
  },
  {
    title: 'Project Engagement',
    content: '<h3>Proposals</h3><p>All project proposals are valid for 30 days from the date of issue unless otherwise stated.</p><h3>Acceptance</h3><p>A project is considered accepted when the Client signs the proposal or makes the initial payment.</p><h3>Changes</h3><p>Any changes to the agreed scope may require additional time and cost, which will be communicated in writing.</p>',
  },
  {
    title: 'Payments',
    content: '<p>Payment terms will be specified in the project proposal. Unless otherwise agreed:</p><ul><li>A deposit of 40% is required before work begins</li><li>40% is due upon completion of agreed milestones</li><li>The remaining 20% is due upon project delivery</li><li>All payments are non-refundable once work has commenced</li></ul><p>Late payments may result in project delays or suspension of services.</p>',
  },
  {
    title: 'Intellectual Property',
    content: '<p>Upon full payment, the Client receives ownership of the custom code and designs created specifically for their project.</p><p>ExpoGrowth retains the right to use general methodologies, techniques, and knowledge gained during the project.</p><p>Third-party assets (fonts, images, plugins) are subject to their respective licenses.</p>',
  },
  {
    title: 'Confidentiality',
    content: '<p>Both parties agree to keep confidential any proprietary information shared during the project engagement.</p><p>This obligation survives the termination of the agreement for a period of 2 years.</p>',
  },
  {
    title: 'Limitation of Liability',
    content: '<p>ExpoGrowth\'s liability is limited to the total amount paid by the Client for the specific project.</p><p>We are not liable for indirect, incidental, or consequential damages.</p><p>We do not guarantee specific business results (sales, traffic, rankings) from our services.</p>',
  },
  {
    title: 'Project Timeline',
    content: '<p>Timelines provided are estimates based on the agreed scope. Delays caused by Client (late feedback, content delays, scope changes) may extend the timeline.</p><p>ExpoGrowth will communicate any anticipated delays promptly.</p>',
  },
  {
    title: 'Termination',
    content: '<p>Either party may terminate the engagement with 15 days written notice.</p><p>Upon termination, the Client pays for all work completed up to the termination date.</p><p>ExpoGrowth will deliver all completed work and materials upon receiving payment.</p>',
  },
  {
    title: 'Warranty',
    content: '<p>We provide a 30-day warranty period after project delivery to fix any bugs or issues at no additional cost.</p><p>This warranty does not cover issues caused by third-party modifications, hosting problems, or changes made by the Client.</p>',
  },
  {
    title: 'Governing Law',
    content: '<p>These Terms shall be governed by and construed in accordance with the laws of India.</p><p>Any disputes shall be subject to the exclusive jurisdiction of the courts in Almora, Uttarakhand.</p>',
  },
  {
    title: 'Changes to Terms',
    content: '<p>We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting.</p><p>Continued use of our services after changes constitutes acceptance of the updated Terms.</p>',
  },
  {
    title: 'Contact Us',
    content: '<p>If you have any questions about these Terms, please contact us:</p><p>Email: info@expogrowth.in</p><p>Phone: +91 97735 82494</p><p>Address: Golana Karadiya, Near Awas Vikas Colony, Almora 263601, Uttarakhand</p>',
  },
]

import SEO from '@/components/SEO'

export default function TermsPage() {
  return (
    <div id="terms-page" className="terms-page-main">
      <SEO title="Terms & Conditions" description="Read our terms and conditions before engaging with ExpoGrowth's web development and CRO services." />
      <section id="terms-hero" className="terms-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
        <div className="terms-hero-container container-main text-center">
          <p className="terms-hero-label section-label">LEGAL</p>
          <h1 className="terms-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Terms & Conditions</h1>
          <p className="terms-hero-date mt-4 text-text-muted text-sm">Last updated: January 1, 2025</p>
          <p className="terms-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="terms-hero-home-link text-brand hover:underline">Home</Link> / Terms & Conditions</p>
        </div>
      </section>

      <section id="terms-content" className="terms-content-wrapper bg-white py-16">
        <div className="terms-content-container container-main max-w-3xl">
          <div className="terms-content-list space-y-12">
            {sections.map(({ title, content }) => (
              <div key={title} className="terms-content-section">
                <h2 className="terms-section-title font-heading font-bold text-2xl text-navy mb-4">{title}</h2>
                <div
                  className="terms-section-content text-text-secondary leading-[1.8] [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-navy [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:space-y-2 [&_li]:text-text-secondary [&_p]:mb-3 [&_p:last-child]:mb-0"
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
