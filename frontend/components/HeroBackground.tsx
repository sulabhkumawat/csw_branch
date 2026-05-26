'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function HeroBackground({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-matte-black/90 z-10" />
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          priority
        />
      </motion.div>
    </div>
  )
}
