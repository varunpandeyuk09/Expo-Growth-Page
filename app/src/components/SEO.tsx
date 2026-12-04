import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
}

export default function SEO({ 
  title = 'ExpoGrowth - High-Performance Web Solutions & CRO',
  description = 'ExpoGrowth specializes in A/B testing, CRO, custom website development, and high-converting digital solutions to scale your business.',
  keywords = 'ExpoGrowth, web development, CRO, A/B testing, Shopify development, landing pages, digital agency',
  image = 'https://www.expogrowth.in/images/logo.png', // Fallback image
  url = 'https://www.expogrowth.in'
}: SEOProps) {
  // If a custom title is provided, append the brand name, otherwise just use the default
  const formattedTitle = title === 'ExpoGrowth - High-Performance Web Solutions & CRO' 
    ? title 
    : `${title} | ExpoGrowth`;

  return (
    <Helmet>
      {/* Basic HTML Meta Tags */}
      <title>{formattedTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={formattedTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={formattedTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}
