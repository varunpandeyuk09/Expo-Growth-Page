import { useEffect, useRef } from 'react'

interface AutoScrollImageProps {
  src: string
  alt: string
}

export default function AutoScrollImage({ src, alt }: AutoScrollImageProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let animationId: number
    let scrollPos = container.scrollTop
    let direction = 1
    let pauseCounter = 60 // Initial pause before scrolling
    let isUserScrolling = false
    let scrollTimeout: ReturnType<typeof setTimeout>

    const handleUserInteraction = () => {
      isUserScrolling = true
      clearTimeout(scrollTimeout)
      
      // Update scrollPos to whatever the current scroll position is during user interaction
      scrollPos = container.scrollTop

      // Resume auto-scroll after 1.5 seconds of no user interaction
      scrollTimeout = setTimeout(() => {
        isUserScrolling = false
        scrollPos = container.scrollTop // Sync one last time before resuming
      }, 1500)
    }

    container.addEventListener('wheel', handleUserInteraction, { passive: true })
    container.addEventListener('touchmove', handleUserInteraction, { passive: true })

    const scroll = () => {
      if (!isUserScrolling) {
        const maxScroll = container.scrollHeight - container.clientHeight
        
        // Only scroll if there is overflow
        if (maxScroll > 1) {
          if (pauseCounter > 0) {
            pauseCounter--
          } else {
            scrollPos += 0.8 * direction // speed
            
            if (scrollPos >= maxScroll) {
              direction = -1
              scrollPos = maxScroll
              pauseCounter = 60 // pause at bottom
            } else if (scrollPos <= 0) {
              direction = 1
              scrollPos = 0
              pauseCounter = 60 // pause at top
            }
            container.scrollTop = scrollPos
          }
        }
      }
      animationId = requestAnimationFrame(scroll)
    }

    animationId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationId)
      clearTimeout(scrollTimeout)
      container.removeEventListener('wheel', handleUserInteraction)
      container.removeEventListener('touchmove', handleUserInteraction)
    }
  }, [])

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 w-full h-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <img 
        src={src} 
        alt={alt} 
        className="w-full min-h-full h-auto object-cover object-top block" 
      />
    </div>
  )
}

