import { Link } from 'react-router-dom'

const sections = [
  {
    title: 'Introduction',
    content: '<p>ExpoGrowth Private Limited ("we", "our", "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p><p>By accessing or using our services, you agree to the collection and use of information in accordance with this policy.</p>',
  },
  {
    title: 'Information We Collect',
    content: '<p>We collect several types of information for various purposes to provide and improve our services to you.</p><h3>Personal Data</h3><p>Name, email address, phone number, company name, and billing information that you voluntarily provide when contacting us or using our services.</p><h3>Usage Data</h3><p>Information about how you access and use our website, including your IP address, browser type, pages visited, time spent, and other diagnostic data.</p><h3>Cookies</h3><p>We use cookies and similar tracking technologies to track activity on our website and hold certain information.</p>',
  },
  {
    title: 'How We Use Your Information',
    content: '<p>We use the collected data for various purposes:</p><ul><li>To provide and maintain our services</li><li>To notify you about changes to our services</li><li>To provide customer support</li><li>To gather analysis and improve our services</li><li>To monitor usage patterns</li><li>To detect and address technical issues</li><li>To send promotional communications (with your consent)</li></ul>',
  },
  {
    title: 'Data Sharing and Disclosure',
    content: '<p>We do not sell or rent your personal information to third parties. We may share your information with:</p><ul><li>Service providers who assist us in operating our business</li><li>Legal authorities when required by law</li><li>Business partners with your explicit consent</li></ul>',
  },
  {
    title: 'Data Security',
    content: '<p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>',
  },
  {
    title: 'Your Data Rights',
    content: '<p>Depending on your location, you may have the following rights:</p><ul><li>The right to access your personal data</li><li>The right to rectify inaccurate data</li><li>The right to erasure of your data</li><li>The right to restrict processing</li><li>The right to data portability</li><li>The right to object to processing</li></ul><p>To exercise these rights, please contact us at hello@expogrowth.in.</p>',
  },
  {
    title: 'Third-Party Links',
    content: '<p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.</p>',
  },
  {
    title: "Children's Privacy",
    content: '<p>Our services are not intended for individuals under the age of 13. We do not knowingly collect personal information from children under 13.</p>',
  },
  {
    title: 'Changes to This Policy',
    content: '<p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>',
  },
  {
    title: 'Contact Us',
    content: '<p>If you have any questions about this Privacy Policy, please contact us:</p><p>Email: info@expogrowth.in</p><p>Phone: +91 97735 82494</p><p>Address: Golana Karadiya, Near Awas Vikas Colony, Almora 263601, Uttarakhand</p>',
  },
]

import SEO from '@/components/SEO'

export default function PrivacyPage() {
  return (
    <div id="privacy-page" className="privacy-page-main">
      <SEO title="Privacy Policy" description="Read the privacy policy of ExpoGrowth to understand how we protect and manage your data." />
      <section id="privacy-hero" className="privacy-hero-wrapper bg-gradient-to-br from-surface to-white pt-16 pb-4">
        <div className="privacy-hero-container container-main text-center">
          <p className="privacy-hero-label section-label">LEGAL</p>
          <h1 className="privacy-hero-title font-heading font-bold text-3xl md:text-5xl text-navy mt-4">Privacy Policy</h1>
          <p className="privacy-hero-date mt-4 text-text-muted text-sm">Last updated: January 1, 2025</p>
          <p className="privacy-hero-breadcrumb mt-6 text-text-muted text-sm"><Link to="/" className="privacy-hero-home-link text-brand hover:underline">Home</Link> / Privacy Policy</p>
        </div>
      </section>

      <section id="privacy-content" className="privacy-content-wrapper bg-white py-16">
        <div className="privacy-content-container container-main max-w-3xl">
          <div className="privacy-content-list space-y-12">
            {sections.map(({ title, content }) => (
              <div key={title} className="privacy-content-section">
                <h2 className="privacy-section-title font-heading font-bold text-2xl text-navy mb-4">{title}</h2>
                <div
                  className="privacy-section-content text-text-secondary leading-[1.8] prose prose-lg max-w-none [&_h3]:font-heading [&_h3]:font-semibold [&_h3]:text-navy [&_h3]:text-lg [&_h3]:mt-6 [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:ml-5 [&_ul]:space-y-2 [&_li]:text-text-secondary [&_p]:mb-3 [&_p:last-child]:mb-0"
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
