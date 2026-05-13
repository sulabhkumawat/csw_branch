import Image from 'next/image'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Footer from '@/components/Footer'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultVentures = [
  { name: 'LIFELUXURIES', tagline: 'Luxury Lifestyle Brand', description: 'A curated universe of elevated living — merging ancient Indian aesthetics with contemporary luxury for the modern connoisseur.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMekkujgrtBpC_G1hb2vSmoogbLzzGj8ETF9tPuj3_0a5Co5mK3FDsO2u7HZq4X51KzLcTYqmqLCDqgJrNTSewtoNkDIibUDgD_P_EvQM7Hppz9QOfMw-gl87vCAR7IDf6BCFVuklN2njmdzP_3N0u2XlESIeWvUwzrLvDaGnNeH--qi4gLcKf7uiWS_meP4hlf7NrRQFG4uQGBDeu-SS7PSNJmc6GIJsIONrh1xrIH7lau-R2sHApyfYTmr5_zQZsVPURoebpXg', href: '#' },
  { name: 'PETSSUP', tagline: 'Animal Welfare Initiative', description: 'Dedicated to the welfare of animals across India — providing shelter, medical care, and advocacy for our voiceless companions.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD-1YdM6IH35qIL3OTKNw2rM18DMjkiuiNI3EvTCDhz9R9XDc46vm6EXlH6eR4QmSciA5roc8vam0TLYHmW4TTlMfQ1hYRl-BsfeeO8uw2HFihssVMSQfqDsEla4eUdUWj7HFmRufjEQH8n_0Tst683leKj4vj738VdF7pNxH0NNoOOzs6dSEbwt1OfUxh-4HZOL2AAbuZflg440TPHtI6r_C_-WPTY6GCc4VZbYOChhyMppxUeH5-m-gGOUkHk3e_m9Wprlp6Pvg', href: '#' },
  { name: 'Lakshmi Venkateswara Devasthanam', tagline: 'Temple Restoration & Heritage', description: 'A sacred mission to restore and preserve ancient temples, reviving spiritual heritage for future generations and local communities.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3uFmR2VJlgaT4zsojZ3tua3p0G7pBY7WEJ-mQJFM93I3n99LVYFtfdi2wU9ZjtAm4PnedCzKGH7dRbr-_12-MVRGzCNbOVqlTgOJNvYyA4FZcgk3L-tN9QejMWNABFeZm0CI59m_QtBy3yVLC2dpXA2-o2MvhWqltXXhI28f47OW12kekwi79iK5Yfdsgl_Pi0mjJux1GCpVM7HavVwwu2oD0zGZXaE_WH02LEUOV4bb68kykn20eVR8gJV6Mr33Iedwhs7DaAQ', href: '#' },
  { name: 'VC CINE CREATIONS', tagline: 'Independent Film Studio', description: 'An independent production house committed to authentic storytelling — producing films that challenge, move, and endure.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWroIzB-rcQubfelJEi8SjfeMoTNiiBYIvXBC7TBqASABCPrCx507wD28UeodTKncLdnWBQ8_9pb_8cB4RgnCcClr763IXlSLD-7hs4MTCY1aHU7faDxS2wVD9HoLtuSEFQOhfv-ouZG-4kUMWZc2Z2hLLzj7IXA2UE7f-BxbKBKmnKWunfBrRPpGw76aNDXTBI-5IF-3ha-UjrzTuFKsHYkzxXdoFQou_EDyc38ssi32RHbw1YGuseWqIYhyTeaKxpd885vm01Q', href: '/vc-cine-creations' },
]

export default async function WorldOfChitraPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "worldOfChitra"][0]`)

  const heroImg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVD5BHO93Kb6fmKnAh1IXYlr_-AG8ihddcyXPCkjGGdBnrVUdL5DSgQ6qU6x9_6FMxZbbt8EvfU3yvU_2ib35JhA0gzpNvXe_HnqOGjvEpLO3NeRcKSoB4WFfmNukBy7IfA8VX5nOR5VEj1BSoV8m-EhVYLvcX6A_xNdJ5Ds2pL6iBgvzKkkhnA77RtTKHliBOihiQYf54eZlgKEIwwP_ZDhq4cCNnEOHcpyrWIzsO_oCooPUcosF-W6-NvAbxJAsdgrF2l3jszQ')
  const heroEyebrow = data?.hero?.eyebrow ?? 'THE VISIONARY HORIZON'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ventures = data?.ventures?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.ventures.map((v: any, i: number) => ({
        name: v.name ?? '',
        tagline: v.tagline ?? '',
        description: v.description ?? '',
        image: img(v.image, defaultVentures[i % defaultVentures.length].image),
        href: v.url ?? '#',
      }))
    : defaultVentures

  const closingQuote = data?.closingQuote?.quote ?? '"True luxury is found in the depth of our contributions — not in the accumulation of possessions, but in the lives we have the privilege to illuminate."'

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="World of Chitra" />

      {/* Hero — Rounded Card */}
      <section className="py-12 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl aspect-[16/8] md:aspect-[16/7] bg-matte-black">
              <div className="absolute inset-0 bg-gradient-to-r from-matte-black/80 via-matte-black/40 to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-matte-black/70 via-transparent to-transparent z-10" />
              <Image src={heroImg} alt="World of Chitra hero" fill className="object-cover" priority />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-10 md:p-16">
                <FadeIn delay={0.15}><span className="font-label-caps text-[11px] text-champagne-gold tracking-[0.45em] block mb-5">{heroEyebrow}</span></FadeIn>
                <FadeIn delay={0.3}><h1 className="font-display-xl text-ivory-white text-4xl md:text-[60px] leading-tight">The World of <em>Chitra</em></h1></FadeIn>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Ventures Header */}
      <section className="pt-16 pb-4 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">BEYOND THE SCREEN</span>
                <h2 className="font-headline-lg text-matte-black text-4xl md:text-[48px] leading-tight">Ventures &amp;<br />Initiatives</h2>
              </div>
              <p className="font-body-md text-on-surface-variant text-sm leading-relaxed max-w-sm">A portfolio of passions — each venture a reflection of the values that shape every chapter of Chitra&apos;s life.</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2x2 Grid */}
      <section className="pb-24 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ventures.map((venture: typeof defaultVentures[0]) => (
              <StaggerItem key={venture.name}>
                <div className="group relative overflow-hidden bg-surface-container-lowest editorial-shadow border border-outline-variant/20 hover:border-champagne-gold/30 hover:-translate-y-1 transition-all duration-500 cursor-pointer">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image src={venture.image} alt={venture.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-matte-black/20 to-transparent" />
                    <div className="absolute top-5 left-5 bg-matte-black/70 luxury-blur px-3 py-1.5">
                      <span className="font-label-caps text-[8px] text-champagne-gold tracking-widest">{venture.tagline.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="font-headline-md text-xl text-matte-black mb-3 group-hover:text-secondary transition-colors leading-snug">{venture.name}</h3>
                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6">{venture.description}</p>
                    <Link href={venture.href} className="inline-flex items-center gap-2 font-label-caps text-[10px] text-secondary tracking-widest hover:gap-4 transition-all duration-300">
                      EXPLORE <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Quote */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="material-symbols-outlined text-champagne-gold text-5xl mb-8 block" style={{ fontVariationSettings: '"FILL" 1' }}>format_quote</span>
            <blockquote className="font-headline-lg text-matte-black text-2xl md:text-3xl leading-relaxed italic mb-10">{closingQuote}</blockquote>
            <cite className="font-label-caps text-[10px] text-on-surface-variant tracking-widest not-italic">— CHITRA SHUKLA</cite>
          </FadeIn>
        </div>
      </section>

      {/* Dark Custom Footer */}
      <footer className="bg-matte-black text-ivory-white py-24 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <h2 className="font-headline-md text-3xl mb-6">Chitra Shukla</h2>
              <p className="font-body-md text-ivory-white/40 text-sm leading-relaxed">Redefining cinematic presence through the lens of purpose and humanitarian excellence.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <span className="font-label-caps text-[10px] text-champagne-gold block mb-6 tracking-widest">VENTURES</span>
                <ul className="space-y-3 font-body-md text-sm text-ivory-white/60">
                  {ventures.slice(0, 4).map((v: typeof defaultVentures[0]) => (
                    <li key={v.name}><Link href={v.href} className="hover:text-ivory-white transition-colors">{v.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="font-label-caps text-[10px] text-champagne-gold block mb-6 tracking-widest">EXPLORE</span>
                <ul className="space-y-3 font-body-md text-sm text-ivory-white/60">
                  <li><Link href="/cinema" className="hover:text-ivory-white transition-colors">Filmography</Link></li>
                  <li><Link href="/gallery" className="hover:text-ivory-white transition-colors">Gallery</Link></li>
                  <li><Link href="/media-press" className="hover:text-ivory-white transition-colors">Press Kit</Link></li>
                  <li><Link href="/connect" className="hover:text-ivory-white transition-colors">Connect</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-label-caps text-[9px] text-ivory-white/30 tracking-widest uppercase">© 2024 Chitra Shukla. All rights reserved.</p>
            <p className="font-label-caps text-[9px] text-ivory-white/30 tracking-widest uppercase">Designed for Excellence</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
