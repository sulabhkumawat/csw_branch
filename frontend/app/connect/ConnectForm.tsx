'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import FadeIn from '@/components/FadeIn'

const inquiryTypes = [
  'Film & Creative',
  'Media & Press',
  'Brand Partnership',
  'Management',
  'Speaking Engagement',
  'Other',
]

export default function ConnectForm({ contactEmail }: { contactEmail?: string }) {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <FadeIn delay={0.2}>
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest border border-champagne-gold/30 p-12 text-center editorial-shadow"
        >
          <span className="material-symbols-outlined text-champagne-gold text-5xl mb-6 block">check_circle</span>
          <h3 className="font-headline-md text-2xl text-matte-black mb-4">Message Received</h3>
          <p className="font-body-md text-on-surface-variant text-sm">
            Thank you for reaching out. We will be in touch within 3–5 business days.
          </p>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 bg-surface-container-lowest p-8 md:p-12 editorial-shadow border border-outline-variant/20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="font-label-caps text-[9px] text-on-surface-variant tracking-widest block mb-2">
                FULL NAME
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
                className="w-full bg-transparent border border-outline-variant/50 px-4 py-3 font-body-md text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-champagne-gold transition-colors"
              />
            </div>
            <div>
              <label className="font-label-caps text-[9px] text-on-surface-variant tracking-widest block mb-2">
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full bg-transparent border border-outline-variant/50 px-4 py-3 font-body-md text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-champagne-gold transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="font-label-caps text-[9px] text-on-surface-variant tracking-widest block mb-2">
              INQUIRY TYPE
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              required
              className="w-full bg-transparent border border-outline-variant/50 px-4 py-3 font-body-md text-sm text-on-surface focus:outline-none focus:border-champagne-gold transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled>Select inquiry type</option>
              {inquiryTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="font-label-caps text-[9px] text-on-surface-variant tracking-widest block mb-2">
              MESSAGE
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Tell us about your project or inquiry..."
              className="w-full bg-transparent border border-outline-variant/50 px-4 py-3 font-body-md text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:border-champagne-gold transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-matte-black text-ivory-white font-label-caps text-[11px] tracking-widest py-4 hover:bg-champagne-gold hover:text-matte-black transition-all duration-300 flex items-center justify-center gap-3"
          >
            SEND MESSAGE
            <span className="material-symbols-outlined text-base">send</span>
          </button>
          {contactEmail && (
            <p className="font-body-md text-xs text-on-surface-variant text-center">
              Or email directly:{' '}
              <a href={`mailto:${contactEmail}`} className="text-champagne-gold hover:underline">
                {contactEmail}
              </a>
            </p>
          )}
        </form>
      )}
    </FadeIn>
  )
}
