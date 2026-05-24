'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useMotionValue } from 'framer-motion'

const navLinks = [
  { label: 'Cinema', href: '/cinema' },
  { label: 'Journey', href: '/my-journey' },
  { label: 'Philanthropy', href: '/service-spirituality' },
  { label: 'Connect', href: '/connect' },
]

export default function PageHeader({ title = 'Chitra Shukla' }: { title?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const lastScrollY = useRef(0)
  const y = useMotionValue(0)

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      if (current > lastScrollY.current && current > 80) {
        y.set(-100)
      } else {
        y.set(0)
      }
      lastScrollY.current = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [y])

  return (
    <>
      {/* Spacer so fixed header doesn't overlap page content */}
      <div className="h-[57px]" aria-hidden="true" />

      <motion.header
        style={{ y }}
        className="fixed top-0 left-0 w-full z-40 bg-background/80 backdrop-blur-xl border-b border-outline-variant/30"
      >
        <div className="flex items-center justify-between px-6 py-4 max-w-[1280px] mx-auto">
          <Link href="/" className="text-on-surface flex items-center">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <Link href="/" className="font-headline-md text-lg font-bold tracking-tight text-on-surface">
            {title}
          </Link>
          <button
            className="flex items-center justify-center text-on-surface"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-matte-black flex flex-col justify-center items-center gap-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute top-6 right-6 text-ivory-white"
              onClick={() => setMenuOpen(false)}
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
            {navLinks.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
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
