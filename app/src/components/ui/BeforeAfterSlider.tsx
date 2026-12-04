import { useState, useRef, useEffect, useCallback } from 'react'


interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  fit?: 'cover' | 'contain'
}

export default function BeforeAfterSlider({ beforeImage, afterImage, fit = 'cover' }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPos(percentage)
  }, [])

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return
    handleMove(e.clientX)
  }, [isDragging, handleMove])

  const onTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return
    handleMove(e.touches[0].clientX)
  }, [isDragging, handleMove])

  const stopDragging = useCallback(() => {
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('touchmove', onTouchMove)
      window.addEventListener('mouseup', stopDragging)
      window.addEventListener('touchend', stopDragging)
    } else {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('touchend', stopDragging)
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('mouseup', stopDragging)
      window.removeEventListener('touchend', stopDragging)
    }
  }, [isDragging, onMouseMove, onTouchMove, stopDragging])

  const imageFitClass = fit === 'contain'
    ? 'absolute inset-0 w-full h-full object-contain pointer-events-none'
    : 'absolute inset-0 w-full h-full object-cover object-top pointer-events-none'

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full overflow-hidden select-none group cursor-ew-resize bg-surface"
      onMouseDown={(e) => {
        setIsDragging(true)
        handleMove(e.clientX)
      }}
      onTouchStart={(e) => {
        setIsDragging(true)
        handleMove(e.touches[0].clientX)
      }}
    >
      {/* Before Image (Base) */}
      <img 
        src={beforeImage} 
        alt="Before Design" 
        className={imageFitClass} 
        draggable={false} 
      />
      
      {/* After Image (Overlaid, clipped from the right) */}
      <img 
        src={afterImage} 
        alt="After Design" 
        className={imageFitClass} 
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }} 
      />

      {/* Invisible Range Input for accessibility & easy dragging */}
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        aria-label="Before/After Slider"
      />

      {/* Slider Line & Thumb */}
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_5px_rgba(0,0,0,0.5)] z-10 pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center transition-transform group-hover:scale-110 group-active:scale-95">
          <svg className="w-5 h-5 text-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l4-4 4 4m0 6l-4 4-4-4" transform="rotate(90 12 12)" />
          </svg>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute top-4 right-4 bg-brand/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full pointer-events-none transition-opacity opacity-100 z-10 shadow-lg tracking-wider">
        BEFORE
      </div>
      <div className="absolute top-4 left-4 bg-navy/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full pointer-events-none transition-opacity opacity-100 z-10 shadow-lg tracking-wider">
        AFTER
      </div>
    </div>
  )
}
