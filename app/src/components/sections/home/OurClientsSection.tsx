import AnimatedSection from '@/components/animations/AnimatedSection'

const ALL_BRANDS = [
  'Altium', 'AirDoctor', 'Audi', 'Aston University', 'AWG-Mode', 'Britbox', 'Betashare', 
  'Bella and Duke', 'Benisouk', 'Crocs', 'Catholic Company', 'Eliot Furniture', 'Equifix', 
  'Fiji Airways', 'FabuLove', 'Federation University', 'Fortinet', 'Gear Elevation', 
  'HW part store', 'HSBC', 'Hyper Optic', 'Juvia', 'KeithPowrse', 'Larp Fashion', 'Lawline', 
  'Lush Banners', 'Monash University', 'Mobile tyre shop', 'MotosLimitties', 'New Balance', 
  'Newsweek', 'Njord Gear', 'Nominal', 'Norma', 'Ooredoo', 'OctoPart', 'PC liquidations', 
  'Precision', 'PrintingCenterUSA', 'SonnysBBQ', 'Swinburne University', 'WesternSydney University', 
  'Yankee candle', 'Zattoo'
]

// Split brands into two halves for the two rows
const topRowBrands = ALL_BRANDS.slice(0, 22)
const bottomRowBrands = ALL_BRANDS.slice(22)

export default function OurClientsSection() {
  return (
    <section id="our-clients-section" className="bg-white section-padding border-b border-border/50 overflow-hidden our-clients-section">
      <div className="container-main mb-12 our-clients-container">
        <AnimatedSection className="text-center our-clients-header">
          <span className="section-label our-clients-label">Our Clients</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 our-clients-title">Trusted By Global Leaders</h2>
        </AnimatedSection>
      </div>

      <div className="relative flex flex-col gap-8 our-clients-marquee-wrapper">
        {/* Top Row - Scrolls Left */}
        <div className="flex animate-marquee marquee-track gap-16 items-center w-max our-clients-marquee-top">
          {[...topRowBrands, ...topRowBrands].map((brand, i) => (
            <span
              key={`top-${i}`}
              className="text-text-muted text-xl md:text-2xl font-heading font-bold whitespace-nowrap opacity-40 hover:opacity-100 hover:text-brand transition-all duration-300 flex-shrink-0 our-clients-brand-item"
            >
              {brand}
            </span>
          ))}
        </div>

        {/* Bottom Row - Scrolls Right */}
        <div className="flex animate-marquee-reverse marquee-track gap-16 items-center w-max ml-[-50%] our-clients-marquee-bottom">
          {[...bottomRowBrands, ...bottomRowBrands].map((brand, i) => (
            <span
              key={`bottom-${i}`}
              className="text-text-muted text-xl md:text-2xl font-heading font-bold whitespace-nowrap opacity-40 hover:opacity-100 hover:text-brand transition-all duration-300 flex-shrink-0 our-clients-brand-item"
            >
              {brand}
            </span>
          ))}
        </div>

        {/* Gradient Fades for the edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none our-clients-fade-left" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none our-clients-fade-right" />
      </div>
    </section>
  )
}
