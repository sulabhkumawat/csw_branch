'use client'
import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Cinema', href: '/cinema' },
  { label: 'Journey', href: '/my-journey' },
  { label: 'Philanthropy', href: '/service-spirituality' },
  { label: 'Connect', href: '/connect' },
]

/** Sticky header for interior pages */
export default function PageHeader({ title = 'Chitra Shukla' }: { title?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-outline-variant/30">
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
      </header>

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
