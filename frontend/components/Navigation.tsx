'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion'

const navLinks = [
  { label: 'Cinema', href: '/cinema' },
  { label: 'Journey', href: '/my-journey' },
  { label: 'Philanthropy', href: '/service-spirituality' },
  { label: 'Connect', href: '/connect' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lastScrollY = useRef(0)
  const scrolledUpPx = useRef(0)
  const isHidden = useRef(false)
  const y = useMotionValue(-24)
  const opacity = useMotionValue(0)

  // Fade in on page load
  useEffect(() => {
    const yAnim = animate(y, 0, { duration: 0.4, ease: 'easeOut' })
    const opAnim = animate(opacity, 1, { duration: 0.4, ease: 'easeOut' })
    return () => { yAnim.stop(); opAnim.stop() }
  }, [])

  // Smooth fade hide/show on scroll — bypasses React render cycle
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      setScrolled(current > 40)
      if (current > lastScrollY.current) {
        // scrolling down — smooth fade out, reset upward counter
        scrolledUpPx.current = 0
        if (current > 80 && !isHidden.current) {
          isHidden.current = true
          animate(y, -100, { duration: 0.35, ease: 'easeIn' })
          animate(opacity, 0, { duration: 0.25, ease: 'easeIn' })
        }
      } else {
        // scrolling up — only show after 80px of upward scroll
        scrolledUpPx.current += lastScrollY.current - current
        if (scrolledUpPx.current > 80 && isHidden.current) {
          isHidden.current = false
          animate(y, 0, { duration: 0.4, ease: 'easeOut' })
          animate(opacity, 1, { duration: 0.35, ease: 'easeOut' })
        }
      }
      lastScrollY.current = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [y, opacity])

  return (
    <>
      <motion.nav
        style={{ y, opacity }}
        className={`fixed top-0 left-0 w-full z-40 flex justify-between items-center px-6 md:px-16 py-6 transition-colors duration-300 ${
          scrolled ? 'bg-matte-black/30 backdrop-blur-2xl' : 'bg-transparent'
        }`}
      >
        <Link
          href="/"
          className="font-headline-md text-xl md:text-2xl tracking-tighter text-matte-black"
        >
          CHITRA SHUKLA
        </Link>

        <div className="hidden md:flex gap-10 font-label-caps text-[11px] tracking-widest text-on-surface-variant">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hover:text-champagne-gold transition-colors duration-300"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden text-matte-black"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="material-symbols-outlined text-3xl">menu</span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-matte-black flex flex-col justify-center items-center gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <button
              className="absolute top-6 right-6 text-ivory-white"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            {navLinks.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Link
                  href={l.href}
                  className="font-headline-lg text-ivory-white text-4xl hover:text-champagne-gold transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
