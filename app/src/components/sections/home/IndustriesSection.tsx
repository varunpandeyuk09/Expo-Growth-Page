import { ShoppingCart, Truck, HeartPulse, Landmark, GraduationCap, Building2, Shirt, Users, Cpu, Plane } from 'lucide-react'
import StaggerContainer, { StaggerItem } from '@/components/animations/StaggerContainer'
import AnimatedSection from '@/components/animations/AnimatedSection'
import { motion, useInView } from 'motion/react'
import { useRef, useState, useEffect } from 'react'

const industriesData = [
  { 
    name: 'E-commerce', 
    icon: ShoppingCart, 
    img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80', 
    animate: { x: [0, 4, 0] }, 
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Logistics', 
    icon: Truck, 
    img: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=600&q=80', 
    animate: { x: [-3, 3, -3] }, 
    transition: { duration: 2, repeat: Infinity, ease: 'linear' } 
  },
  { 
    name: 'Healthcare', 
    icon: HeartPulse, 
    img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80', 
    animate: { scale: [1, 1.15, 1] }, 
    transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Finance', 
    icon: Landmark, 
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80', 
    animate: { y: [0, -4, 0] }, 
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Education', 
    icon: GraduationCap, 
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80', 
    animate: { y: [0, -5, 0] }, 
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Real Estate', 
    icon: Building2, 
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80', 
    animate: { scaleY: [1, 1.08, 1] }, 
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Fashion', 
    icon: Shirt, 
    img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80', 
    animate: { rotate: [-5, 5, -5] }, 
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Agencies', 
    icon: Users, 
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80', 
    animate: { scale: [1, 1.05, 1] }, 
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Technology', 
    icon: Cpu, 
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80', 
    animate: { opacity: [1, 0.5, 1] }, 
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } 
  },
  { 
    name: 'Travel', 
    icon: Plane, 
    img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80', 
    animate: { x: [-3, 3, -3], y: [3, -3, 3] }, 
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } 
  },
]

function IndustryCard({ item }: { item: typeof industriesData[0] }) {
  const { name, icon: Icon, img, animate, transition } = item
  const ref = useRef(null)
  
  // Trigger active state when card enters the middle 40% of the viewport on mobile
  const isInView = useInView(ref, { margin: "-30% 0px -30% 0px" })
  
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const isActive = isMobile && isInView

  return (
    <StaggerItem key={name}>
      <div 
        ref={ref}
        data-active={isActive}
        className="group relative bg-white border border-border rounded-2xl p-8 text-center 
                   hover:border-transparent hover:shadow-xl hover:-translate-y-1 
                   data-[active=true]:border-transparent data-[active=true]:shadow-xl data-[active=true]:-translate-y-1
                   transition-all duration-500 overflow-hidden min-h-[160px] flex flex-col justify-center items-center industry-card"
      >
        
        {/* Hover Image Reveal */}
        <img 
          src={img} 
          alt={name} 
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-110 group-data-[active=true]:opacity-100 group-data-[active=true]:scale-110 transition-all duration-500 z-0 industry-card-img" 
        />
        {/* Dark Gradient overlay on hover so text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-navy/30 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-500 z-10 industry-card-overlay" />

        {/* Icon & Text */}
        <div className="relative z-20 flex flex-col items-center industry-card-content">
          <motion.div animate={animate} transition={{ ...transition, ease: transition.ease as any }} style={{ transformOrigin: 'bottom center' }} className="industry-card-icon-wrapper">
            <Icon className="w-10 h-10 text-brand group-hover:text-white group-data-[active=true]:text-white transition-colors duration-500 mb-3 industry-card-icon" />
          </motion.div>
          <h3 className="font-heading font-semibold text-navy text-[15px] group-hover:text-white group-data-[active=true]:text-white transition-colors duration-500 industry-card-title">{name}</h3>
        </div>
      </div>
    </StaggerItem>
  )
}

export default function IndustriesSection() {
  return (
    <section id="industries-section" className="bg-white section-padding industries-section">
      <div className="container-main industries-container">
        <AnimatedSection className="text-center max-w-xl mx-auto industries-header">
          <p className="section-label industries-label">INDUSTRIES</p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mt-4 industries-title">Industries We Serve</h2>
          <p className="mt-4 text-text-secondary industries-desc">We bring domain expertise across diverse industries, understanding unique challenges and delivering tailored solutions</p>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mt-16 industries-grid" staggerDelay={0.08}>
          {industriesData.map((item) => (
            <IndustryCard key={item.name} item={item} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
