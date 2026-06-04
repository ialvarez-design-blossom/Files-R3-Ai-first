import { useState, useRef, useCallback } from 'react'
import { Children } from 'react'

interface BannerCarouselProps {
  children: React.ReactNode | React.ReactNode[]
}

export default function BannerCarousel({ children }: BannerCarouselProps) {
  const [current, setCurrent] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)
  // Filter out falsy children (false, null, undefined from conditionals)
  const items = Children.toArray(children).filter(Boolean)
  const count = items.length

  // Don't render if no banners
  if (count === 0) return null

  const scrollTo = useCallback((index: number) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' })
    setCurrent(index)
  }, [])

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const idx = Math.round(el.scrollLeft / el.clientWidth)
    setCurrent(idx)
  }, [])

  // Single banner — render directly, no chrome needed
  if (count === 1) {
    return <div className="flex-shrink-0 h-14">{items[0]}</div>
  }

  return (
    <div className="relative flex-shrink-0 h-14">
      {/* Scroll track */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex h-full overflow-x-auto snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {items.map((child, i) => (
          <div key={i} className="min-w-full h-full snap-start flex-shrink-0">
            {child}
          </div>
        ))}
      </div>

      {/* Dot indicators — centered horizontally, overlaid at the bottom edge */}
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`rounded-full transition-all duration-200 ${
              i === current
                ? 'w-4 h-1.5 bg-blue-600'
                : 'w-1.5 h-1.5 bg-blue-300 hover:bg-blue-400'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
