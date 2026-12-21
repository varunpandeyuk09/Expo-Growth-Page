import { useState, useEffect } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'

const buttonClass = 'p-3 rounded-full bg-brand text-white shadow-lg hover:bg-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2'

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [isBottomVisible, setIsBottomVisible] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollTop = window.scrollY
      const viewportHeight = window.innerHeight
      const remainingBelow = document.documentElement.scrollHeight - scrollTop - viewportHeight

      setIsVisible(scrollTop > 300)
      setIsBottomVisible(remainingBelow > 400)
    }

    toggleVisibility()
    window.addEventListener('scroll', toggleVisibility, { passive: true })
    window.addEventListener('resize', toggleVisibility)

    return () => {
      window.removeEventListener('scroll', toggleVisibility)
      window.removeEventListener('resize', toggleVisibility)
    }
  }, [pathname])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth'
    })
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      <AnimatePresence>
        {isBottomVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -10 }}
            onClick={scrollToBottom}
            className={buttonClass}
            aria-label="Back to bottom"
            title="Back to bottom"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className={buttonClass}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
