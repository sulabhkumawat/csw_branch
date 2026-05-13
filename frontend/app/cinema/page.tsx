import Image from 'next/image'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultFilms = [
  { title: 'The Wedding Gift', genre: 'Drama / Romance', year: '2022', role: 'Vidya', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZcHCwGwb7-S9rAh_012FIEOuiCO4dz1eRZHzQNKdGGlwHfk4Ppt82f-wRlc_yhmQj1lNmaZsaP0k7gYCwUK6jRic75unCCp0KuLRc0nZQab8OV_qD8xBHQSJFZqJGFvDWCXVKq7Sg4NVgq_hTeqOwPtmxWyqT7AMImezhiq7oCMhFQpL-iK0gAG-ml6vSevMfV4be_0QTyQ9_Fxt71KZUzkJOEYFsfMYn4nDhcR8kFpGgDcIp70opldpPKuUb1DTCbR--IbWWow' },
  { title: 'Unstoppable', genre: 'Action / Thriller', year: '2021', role: 'ACP Arjun', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDi4yRnX9SzOPqFzPlzwgCLEIPX8MXW-tCTThfmK1GvlAc2d9FghDV7zgeLnUMYZGK821aRPygvW9Q95n_ueYzipn-VpQ5lz6KtqB_Y11JcFZVzn0_o1wE-Sj-njjvB8b1iToExrknnmFbujrrvtSqh6eCaigYagWXTcSRnV5DigFKVvYSBSzWMxrJ3B-_qVYwLZvHvvwwpswtnT649RHrNzBKa2rU3l77FG1zzenUtbX64VZVazPhSPOn7bWX3PNJYHPfLEPZPRw' },
  { title: 'Maa Vintha Gaadha Vinuma', genre: 'Romantic Comedy', year: '2020', role: 'Vineetha', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKjUg_MTIrctLxvkZdqIWKU-MZbVH9ZHFji9LR_azmGpmXWoo8FZ1nf_l6n6EQ6IUiKLv2-MjqkRkNJPocH-bG6Fxeyw31IJEAIELBJC-vAaOzwLIpkgJWzc017IAdPZmzOke7tLEYmvhhEh3BDq1No8L-151u-YYo-hltrbJbZHSn2AhpkfFlc1g1hxlYoa0cT3ZrOFGhXpXEBuVlBzB6MjX40roQaCoHZ81HZ2Jipfbx8Ye1wb4ALxH6bEeVlIYRXYIemgR7wA' },
]

const defaultUpcoming = [
  { title: 'Whispers in the Wind', genre: 'Drama', status: 'IN PRODUCTION', desc: 'A meditative tale of a woman who retreats to a remote Himalayan village after a personal loss, only to discover an ancient secret.' },
  { title: 'The Infinite Canvas', genre: 'Period Drama', status: 'PRE-PRODUCTION', desc: 'Set in 17th-century Rajasthan, the story follows a court painter whose murals begin to predict the fate of the kingdom.' },
]

export default async function CinemaPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "cinemaPage"][0]`)

  const heroBg = img(data?.hero?.backgroundImage, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqn6R2HbQyKrT8jNAHpX7JgBAPa_SxsCIaVH5V2zPN5HFJ433LrHxgrNR2RwmsVsEjkmjWOHCNJ7p8rh1ou44DmP7mX9zvrGcL2Psklc_BHcEiYVJbGY-g-G57mYZMA7R_ejm8IfNky_WdDl0biXUKACxVOZSidsDYojrHTmeue5WFt0Ld1xLZcvEUKhc0AIVgFObzYdA7JbhN_xcwa5QKlRnUaArHNSqv-eeeGfIO54la56nwlb1zD8dq1on2Rvew2s2WDnzfIg')
  const heroEyebrow = data?.hero?.eyebrow ?? 'The Art of Storytelling'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const films = data?.films?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.films.filter((f: any) => f.status !== 'IN PRODUCTION' && f.status !== 'PRE-PRODUCTION').map((f: any, i: number) => ({
        title: f.title ?? '',
        genre: f.genre ?? '',
        year: f.year ?? '',
        role: f.role ?? '',
        image: img(f.poster, defaultFilms[i % defaultFilms.length].image),
      }))
    : defaultFilms

  const featImg = img(data?.featuredPerformance?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAO-7VTMeG4D3xbuqNaIWqTyJiMBhFHhnQFcblduEXLrc4ym1ggJI63KJN80Gmam2kQV5P0PKH-Egev-U95601-pqX_gT2_0WkmL0glfb2bpxNIiQovCecXR5AEXZ5XKFTYkida_qu0Dc1NyMGPveVv2TOy2xTADDcSE69Zn_QRlHFTND9gc0xu4rAI2K_i39qfzyNo5QzPtPJL1KW2abM6CjikQmgf06A_5wP2scG1KuuBRMppBBq8644MGD2OgfdAidBH7JCVsw')
  const featHeadline = data?.featuredPerformance?.headline ?? 'The Resilience of Vidya'
  const featBody = data?.featuredPerformance?.body ?? 'In The Wedding Gift, Chitra\'s portrayal of Vidya became an instant touchstone for authentic South Indian womanhood — a character of quiet strength, impossible choices, and ultimately, transcendent grace.'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const upcoming = data?.films?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.films.filter((f: any) => f.status === 'IN PRODUCTION' || f.status === 'PRE-PRODUCTION').map((f: any) => ({
        title: f.title ?? '',
        genre: f.genre ?? '',
        status: f.status ?? 'UPCOMING',
        desc: f.synopsis ?? '',
      }))
    : defaultUpcoming

  return (
    <main className="min-h-screen bg-matte-black text-ivory-white">
      <PageHeader title="Cinema" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/90 via-matte-black/30 to-black/50 z-10" />
          <Image src={heroBg} alt="Cinema — Chitra Shukla" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 px-8 md:px-20 pb-24 max-w-[1280px] mx-auto w-full">
          <FadeIn delay={0.1}><span className="font-label-caps text-champagne-gold text-[11px] tracking-[0.4em] mb-5 block">{heroEyebrow}</span></FadeIn>
          <FadeIn delay={0.25}><h1 className="font-display-xl text-ivory-white text-[56px] md:text-[80px] leading-none tracking-tight">Cinema</h1></FadeIn>
        </div>
      </section>

      {/* Filmography Grid */}
      <section style={{ backgroundColor: '#111111' }} className="py-32 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-4 block">FILMOGRAPHY</span>
            <h2 className="font-headline-md text-ivory-white text-[32px]">Selected Works</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {films.map((film: typeof defaultFilms[0]) => (
              <StaggerItem key={film.title}>
                <div className="group relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
                  <Image src={film.image} alt={film.title} fill className="object-cover opacity-70 group-hover:opacity-90 group-hover:scale-110 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  <div className="absolute inset-0 border border-transparent group-hover:border-champagne-gold/30 transition-all duration-700" />
                  <div className="absolute bottom-8 left-6 right-6">
                    <p className="font-label-caps text-champagne-gold text-[10px] tracking-widest mb-2">{film.genre} · {film.year}</p>
                    <h3 className="font-headline-md text-ivory-white text-xl leading-tight mb-2">{film.title}</h3>
                    <p style={{ color: 'rgba(247,243,237,0.6)' }} className="font-body-md text-[14px]">Role: {film.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Performance */}
      <section style={{ backgroundColor: '#1a1a1a' }} className="py-32 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-6 block">FEATURED PERFORMANCE</span>
              <h2 className="font-headline-lg text-ivory-white text-[36px] md:text-[48px] leading-tight mb-8">{featHeadline}</h2>
              <p className="font-body-lg text-[18px] leading-[1.9] mb-6" style={{ color: 'rgba(247,243,237,0.7)' }}>{featBody}</p>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.2}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src={featImg} alt="Featured Performance" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/40 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Upcoming Projects */}
      {upcoming.length > 0 && (
        <section className="bg-matte-black py-32 px-6 md:px-16">
          <div className="max-w-[1280px] mx-auto">
            <FadeIn className="mb-16">
              <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-4 block">ON THE HORIZON</span>
              <h2 className="font-headline-lg text-ivory-white text-[36px] md:text-[48px] leading-tight">Upcoming Projects</h2>
            </FadeIn>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {upcoming.map((project: typeof defaultUpcoming[0]) => (
                <StaggerItem key={project.title}>
                  <div className="p-10 flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-500" style={{ border: '1px solid rgba(214,179,106,0.2)', backgroundColor: 'rgba(255,255,255,0.03)' }}>
                    <div className="flex items-center gap-4 mb-2">
                      <span className="font-label-caps text-[10px] tracking-widest px-3 py-1" style={{ backgroundColor: 'rgba(214,179,106,0.15)', color: '#d6b36a' }}>{project.status}</span>
                      <span className="font-label-caps text-[10px] tracking-widest" style={{ color: 'rgba(247,243,237,0.4)' }}>{project.genre}</span>
                    </div>
                    <h3 className="font-headline-md text-ivory-white text-[24px] leading-tight">{project.title}</h3>
                    <p className="font-body-md text-[15px] leading-relaxed" style={{ color: 'rgba(247,243,237,0.6)' }}>{project.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Dark Footer */}
      <footer style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid rgba(214,179,106,0.15)' }} className="py-20 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <h2 className="font-headline-md text-ivory-white text-2xl mb-4">Chitra Shukla</h2>
            <p className="font-body-md text-[14px] leading-relaxed" style={{ color: 'rgba(247,243,237,0.4)' }}>Actress · Storyteller · Humanitarian</p>
          </div>
          <div className="flex gap-16">
            <div>
              <span className="font-label-caps text-[10px] tracking-widest block mb-5" style={{ color: 'rgba(214,179,106,0.8)' }}>EXPLORE</span>
              <ul className="space-y-3">
                {[{ label: 'My Journey', href: '/my-journey' }, { label: 'Service', href: '/service-spirituality' }, { label: 'VC Cine Creations', href: '/vc-cine-creations' }, { label: 'Connect', href: '/connect' }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="font-body-md text-[14px] hover:text-champagne-gold transition-colors" style={{ color: 'rgba(247,243,237,0.5)' }}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="font-label-caps text-[9px] tracking-widest" style={{ color: 'rgba(247,243,237,0.3)' }}>© 2024 CHITRA SHUKLA. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </main>
  )
}
