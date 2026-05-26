'use client'
import { motion } from 'framer-motion'

const wordVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function HeroHeadline({ eyebrow }: { eyebrow: string }) {
  const parts = eyebrow.split('. ')

  return (
    <>
      <motion.h1
        className="font-display-xl text-ivory-white mb-6 drop-shadow-2xl text-5xl md:text-[72px] leading-tight md:leading-[84px] tracking-[-0.02em]"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
        }}
      >
        {parts.map((part, i) => (
          <motion.span key={i} variants={wordVariant} className="inline-block">
            {i < parts.length - 1
              ? `${part}. `
              : <span className="italic text-champagne-gold">{part}</span>
            }
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        className="font-label-caps text-ivory-white/80 tracking-[0.4em] text-[12px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
      >
        AN ODYSSEY OF ARTISTRY
      </motion.p>
    </>
  )
}
