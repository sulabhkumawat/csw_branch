'use client'

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="font-label-caps text-[9px] text-ivory-white/30 hover:text-champagne-gold transition-colors duration-300 tracking-widest uppercase"
    >
      ↑ Back to Top
    </button>
  )
}
