'use client'

import { useState } from 'react'
import FadeIn from '@/components/FadeIn'

export default function VCCineForm({ email }: { email?: string }) {
  const [form, setForm] = useState({ name: '', email: '', conceptTitle: '', brief: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-matte-black py-32 px-6 md:px-16">
      <div className="max-w-2xl mx-auto">
        <FadeIn className="text-center mb-16">
          <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-6 block">
            PITCH YOUR STORY
          </span>
          <h2 className="font-headline-lg text-ivory-white text-[32px] md:text-[42px] leading-tight">
            Submit Your Concept
          </h2>
          {email && (
            <p className="font-body-md text-[15px] mt-4" style={{ color: 'rgba(247,243,237,0.5)' }}>
              Or email us directly at <a href={`mailto:${email}`} className="text-champagne-gold hover:underline">{email}</a>
            </p>
          )}
        </FadeIn>
        <FadeIn delay={0.2}>
          {submitted ? (
            <div className="text-center py-16 border" style={{ borderColor: 'rgba(214,179,106,0.3)' }}>
              <span className="material-symbols-outlined text-champagne-gold text-5xl mb-6 block">check_circle</span>
              <p className="font-headline-md text-ivory-white text-xl mb-3">Concept Received</p>
              <p className="font-body-md text-[15px]" style={{ color: 'rgba(247,243,237,0.6)' }}>
                We will review your submission and be in touch within 14 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="vc-name" className="font-label-caps text-[10px] tracking-widest block mb-2" style={{ color: 'rgba(214,179,106,0.8)' }}>
                    FULL NAME
                  </label>
                  <input
                    id="vc-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border px-4 py-3 font-body-md text-[15px] text-ivory-white focus:outline-none transition-colors"
                    style={{ borderColor: 'rgba(214,179,106,0.3)' }}
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="vc-email" className="font-label-caps text-[10px] tracking-widest block mb-2" style={{ color: 'rgba(214,179,106,0.8)' }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    id="vc-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border px-4 py-3 font-body-md text-[15px] text-ivory-white focus:outline-none transition-colors"
                    style={{ borderColor: 'rgba(214,179,106,0.3)' }}
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="vc-conceptTitle" className="font-label-caps text-[10px] tracking-widest block mb-2" style={{ color: 'rgba(214,179,106,0.8)' }}>
                  CONCEPT TITLE
                </label>
                <input
                  id="vc-conceptTitle"
                  name="conceptTitle"
                  type="text"
                  required
                  value={form.conceptTitle}
                  onChange={handleChange}
                  className="w-full bg-transparent border px-4 py-3 font-body-md text-[15px] text-ivory-white focus:outline-none transition-colors"
                  style={{ borderColor: 'rgba(214,179,106,0.3)' }}
                  placeholder="Working title of your concept"
                />
              </div>
              <div>
                <label htmlFor="vc-brief" className="font-label-caps text-[10px] tracking-widest block mb-2" style={{ color: 'rgba(214,179,106,0.8)' }}>
                  BRIEF IDEA
                </label>
                <textarea
                  id="vc-brief"
                  name="brief"
                  rows={5}
                  required
                  value={form.brief}
                  onChange={handleChange}
                  className="w-full bg-transparent border px-4 py-3 font-body-md text-[15px] text-ivory-white focus:outline-none transition-colors resize-none"
                  style={{ borderColor: 'rgba(214,179,106,0.3)' }}
                  placeholder="Describe your story concept in 200 words or less..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-champagne-gold text-matte-black font-label-caps text-[11px] tracking-[0.3em] py-4 hover:bg-ivory-white transition-colors duration-300"
              >
                SUBMIT CONCEPT
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  )
}
