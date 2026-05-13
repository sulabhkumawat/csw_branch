import Image from 'next/image'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultWorldCards = [
  { tag: 'THE CRAFT', title: 'Cinema', href: '/cinema', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW9kAfZA7elbriL0FNZn3owCsDKqpwdL6m-UVRVaNp2UIxJTywxXmMygfCC2IA6gCJiAAXoM-amXOPIVZJGW0mfbGKHUQ8PImtb78H_NOttnv1km--T5VgzWWPFNGU4Ob67GfJAnfSbznz2lLldjsSgbO6XVWgmKv4bApTaet3sNRIEp7bQpAGeLfJ6FcpRB-haJgglf6VEfzrbGDmeiH7ctx6UolNjd_26bT_ufZR0NlGUBfKhgGW0UPxaAN0j8caMOj7aJoy2Q' },
  { tag: 'THE SOUL', title: 'Journey', href: '/my-journey', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0qx3UTgOPhqTvzpQas_bEX3vPuezatnhpJxf-m1Vw3BCXScUTE7KYtiNe89Z--pwIkNrk1ZSmYRnG-EtIwtYNqIcUd_GoSlr2kPM1u0Rkz14SAxqyHtBvS8x2fSf7TIbj68tX5zIxymP9YUifyGuRPP3cF1w8BqwGoaTSQ1_kuKvvj8q1MduMTZJegLPRrnC5YsFa_WOKfRFBYSBSSw3gHYO9Hiuq9_Jk-6tVSnLegdAKCZU0C2Wc0bZfgsRwBSdptRnZKa8t-A' },
  { tag: 'THE PURPOSE', title: 'Service', href: '/service-spirituality', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsN666paCkIH3_mT30sHfYnocKS7fp9_e_Qu_gSLstssrNaHGXXDwvZjK00smO52u_URJlDIqQR9jyR9I4rjI8fqUbi7TjOP388FuU2jaly187qn83Ta-fr2JFPo7h2qu4uYRBe3uhE-dxASZsLTMtcVPVe1fPrIKAYKC8XxV7sOw5a2sV-FZb8jjzJdDw6stcai-K3dN0yn0l3Wkju8zn9XmsN-9L427-R0Wn00OW_lN85GVcct4oWv_448C5BOK0Xv_BBuYeDg' },
  { tag: 'PERSONAL', title: 'World of Chitra', href: '/world-of-chitra', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCk6NV4N-GyyqvjkFzbToc5KXJqGm4w-Ual58RMmhN5ZkTus8R5ioAkLsxUyAMyLlwn3tFyqLwe4LH6oyNNszrwm0rw0geepLto51fN0QY7TR_eaNFVaTEyqTT4VqxiodU0t8WvcFbf4OzEi0mayVOBz6s28aWwCbfKzBP6MUHR9q8Ko-TEzTi7txbIHe3rliS8CM7v_jKw4tcDu8eleI8GKiUtZJ12aD2snLY_wtWOdOYDPcR-IsfQHxPIL4tqTi5Gj1jaGdYeUg' },
  { tag: 'THE PRODUCTION', title: 'VC Cine Creations', href: '/vc-cine-creations', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmrM3G4JAykXA-YA7Da1-maD-csHVdVJq7Liwkhq_FpwvnKuQjw7tGQIykFaHbBYDB6XQFu3UT47GtiGCmE_V_AuVRgrV-M26UHuNHN65eIWoJLrLRsPyOYDdLV5yNBwMSu6qMgbytkpqRzZeJDoz91-BV7nl_dPi5DIAbXJO55ajjoSUXzTH63CZU0q9GwiQeuzwkkT97_LT5vg1R1gLvFPbaDL0uxxgjxslO7ZcP74232k1Hphjs35BzKRmrOtehHIzSgYEx3g' },
  { tag: 'VISUALS', title: 'Gallery', href: '/gallery', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlHTER1cTbHN66gSFMZ1S9gUPgvrMpvgdmWte6Pziq6in6gTzbikLpqjy9BQcHdaK_Xb-PVIQXcq8JlJ7ErNtiQyC0ovDyXVkeLdnZZrxE04w5I9wS_7jFLC_cnyemFuZBBV5wjtFUWdiq4E_wp6-fx32REf8X1OfBG_kbITEx_rRtAOrDVtTe1btBRGFjX94Trzz-DfUA8M_F4EYkmQC4wq4PqJrN1xFf1lyo3QgONMJCOcIIjS-A_EhRHUjn7BXdE4xM7HShw' },
]

const defaultHighlights = [
  { tag: 'CINEMA', title: 'The Unseen Grace: Global Release', body: 'Exploring the depths of human emotion in her most acclaimed performance yet. Now streaming globally on premium platforms.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCu6Yr6SRXx2p7jrdB21qY0BY7fcosvWvHVQLIXhz3zqnB5SBhnNd-Mti-Hda_fATGCpE2GMaPv7aB72ib_woDSaLfIqg1dvlZOSeNdZcZXQMIRUZgGIM0eJbEAfcZYs5B5pzU7-zqG5yrn5jxdcuhl2EuNmosVePcnJuWZHLgn7hunetNiQSRjy3USDAXGOI4TVlyM-X7khaOyEtGG3d4xhaKjy-iH_Pt2EcDVNzHnUuw6heM3dG2s-B7DZ3pS0vdXHtyOKUfDOA' },
  { tag: 'PRESS', title: 'Vogue: Artistry & Authenticity', body: 'A candid conversation about the challenges of modern stardom and the search for spiritual balance.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlHTER1cTbHN66gSFMZ1S9gUPgvrMpvgdmWte6Pziq6in6gTzbikLpqjy9BQcHdaK_Xb-PVIQXcq8JlJ7ErNtiQyC0ovDyXVkeLdnZZrxE04w5I9wS_7jFLC_cnyemFuZBBV5wjtFUWdiq4E_wp6-fx32REf8X1OfBG_kbITEx_rRtAOrDVtTe1btBRGFjX94Trzz-DfUA8M_F4EYkmQC4wq4PqJrN1xFf1lyo3QgONMJCOcIIjS-A_EhRHUjn7BXdE4xM7HShw' },
  { tag: 'PHILANTHROPY', title: 'Reviving Ancient Sanctuaries', body: "Chitra's initiative to restore heritage sites and support temple communities enters its third phase.", image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0qx3UTgOPhqTvzpQas_bEX3vPuezatnhpJxf-m1Vw3BCXScUTE7KYtiNe89Z--pwIkNrk1ZSmYRnG-EtIwtYNqIcUd_GoSlr2kPM1u0Rkz14SAxqyHtBvS8x2fSf7TIbj68tX5zIxymP9YUifyGuRPP3cF1w8BqwGoaTSQ1_kuKvvj8q1MduMTZJegLPRrnC5YsFa_WOKfRFBYSBSSw3gHYO9Hiuq9_Jk-6tVSnLegdAKCZU0C2Wc0bZfgsRwBSdptRnZKa8t-A' },
]

const defaultSocialImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlHTER1cTbHN66gSFMZ1S9gUPgvrMpvgdmWte6Pziq6in6gTzbikLpqjy9BQcHdaK_Xb-PVIQXcq8JlJ7ErNtiQyC0ovDyXVkeLdnZZrxE04w5I9wS_7jFLC_cnyemFuZBBV5wjtFUWdiq4E_wp6-fx32REf8X1OfBG_kbITEx_rRtAOrDVtTe1btBRGFjX94Trzz-DfUA8M_F4EYkmQC4wq4PqJrN1xFf1lyo3QgONMJCOcIIjS-A_EhRHUjn7BXdE4xM7HShw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDmrM3G4JAykXA-YA7Da1-maD-csHVdVJq7Liwkhq_FpwvnKuQjw7tGQIykFaHbBYDB6XQFu3UT47GtiGCmE_V_AuVRgrV-M26UHuNHN65eIWoJLrLRsPyOYDdLV5yNBwMSu6qMgbytkpqRzZeJDoz91-BV7nl_dPi5DIAbXJO55ajjoSUXzTH63CZU0q9GwiQeuzwkkT97_LT5vg1R1gLvFPbaDL0uxxgjxslO7ZcP74232k1Hphjs35BzKRmrOtehHIzSgYEx3g',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCk6NV4N-GyyqvjkFzbToc5KXJqGm4w-Ual58RMmhN5ZkTus8R5ioAkLsxUyAMyLlwn3tFyqLwe4LH6oyNNszrwm0rw0geepLto51fN0QY7TR_eaNFVaTEyqTT4VqxiodU0t8WvcFbf4OzEi0mayVOBz6s28aWwCbfKzBP6MUHR9q8Ko-TEzTi7txbIHe3rliS8CM7v_jKw4tcDu8eleI8GKiUtZJ12aD2snLY_wtWOdOYDPcR-IsfQHxPIL4tqTi5Gj1jaGdYeUg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDwwekf8WiF5nsQb2jhAhLP_r2SZ6kHZ5OVskOPgvruE3Gy2Jhctnf94C44R2QH06YYKp7vNjXMqNWBp4Gv5dwzdhl4jZRTbFs5jRcuqjrT0c0WiLQpbVX7lXunKQRVRVi4HapITqKj4PbqCVQ5pwz4IFDOpKZGvH4OvXH3yjjfNtEgLJVqjlVXDM5qrh56D9ybnzd4Zjg-GuOK2RWXHpIdVwf3BULTh_V8NdP6GSyYl-tYSNjkNc30gUpIW3sJ6tB-TutmNcP3xg',
]

export default async function HomePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "homePage"][0]`)

  const heroBg = img(data?.hero?.backgroundImage, 'https://lh3.googleusercontent.com/aida-public/AB6AXuApHJb6jMqJIma0ry0nfqln4cCplji9bvaydNde0w1y5WaPDQVMu0ZuVfJRKxyoE1gz4svTDGyPEXsVh_RCVf6woctjqokbkEdKFmjB0c43zNXBWsnmxIgD4CjI7n9NDO0xUsh25LWuur1LbcjryMKUQ713cX4bTbcky9A-8xC-_orjoVvEIw5-peg8E-FQGyvRTtas1vyq9xSlhzq_YSpH9jPG8UrvaJc9Yd_hb9N_VNIwPh2n9cPi-mriHgrUCnOhsDvDaf3a0A')

  const heroEyebrow = data?.hero?.eyebrow ?? 'Cinema. Grace. Purpose.'
  const prologueQuote = data?.prologue?.quote ?? '"In the flickering dance between light and shadow, I found my truth."'
  const prologueBody = data?.prologue?.attribution ?? "A confluence of cinematic brilliance and a profound spiritual quest, Chitra Shukla's journey is a testament to the power of purposeful storytelling."

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const worldCards = (data?.worldCards?.length > 0 ? data.worldCards.map((c: any) => ({
    tag: c.label ?? '',
    title: c.title ?? '',
    href: c.href ?? '/',
    image: img(c.image, defaultWorldCards[0].image),
  })) : defaultWorldCards)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const highlights = (data?.highlights?.length > 0 ? data.highlights.map((h: any) => ({
    tag: h.category ?? '',
    title: h.title ?? '',
    body: h.excerpt ?? '',
    image: img(h.image, defaultHighlights[0].image),
  })) : defaultHighlights)

  const letterQuotes: string[] = data?.letterFromChitra?.quote
    ? [data.letterFromChitra.quote]
    : [
        'Art, for me, has never been just about the applause or the bright lights. It has always been a way to find a deeper connection with the world—a bridge between the stories we tell and the lives we can uplift.',
        'In every role I play, I seek a fragment of the universal truth. Whether on screen or in the villages I visit, the goal remains the same: to act with grace and live with purpose.',
      ]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const socialImages: string[] = (data?.galleryImages?.length > 0
    ? data.galleryImages.map((i: any) => img(i, defaultSocialImages[0]))
    : defaultSocialImages)

  return (
    <main className="bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-matte-black/90 z-10" />
          <Image
            src={heroBg}
            alt="Chitra Shukla cinematic portrait"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <FadeIn delay={0.2}>
            <h1 className="font-display-xl text-ivory-white mb-6 drop-shadow-2xl text-5xl md:text-[72px] leading-tight md:leading-[84px] tracking-[-0.02em]">
              {heroEyebrow.split('. ').map((part: string, i: number, arr: string[]) => (
                <span key={i}>
                  {i === arr.length - 1 ? <span className="italic text-champagne-gold">{part}</span> : `${part}. `}
                </span>
              ))}
            </h1>
          </FadeIn>
          <FadeIn delay={0.5}>
            <p className="font-label-caps text-ivory-white/80 tracking-[0.4em] text-[12px]">
              AN ODYSSEY OF ARTISTRY
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4 text-ivory-white/60">
          <p className="font-label-caps text-[10px] tracking-[0.2em]">SCROLL TO DISCOVER</p>
          <div className="w-px h-16 bg-gradient-to-b from-champagne-gold to-transparent" />
        </div>
      </section>

      {/* Prologue */}
      <section className="relative bg-background py-32 px-6 md:px-16">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn><span className="font-label-caps text-secondary mb-8 block text-[12px] tracking-widest">THE PROLOGUE</span></FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="font-headline-lg text-[36px] md:text-[48px] leading-tight text-matte-black mb-12">
              &ldquo;{prologueQuote.replace(/^"|"$/g, '')}&rdquo;
            </h2>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="font-body-lg text-[18px] leading-relaxed text-on-surface-variant">
              {prologueBody}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Enter Her World */}
      <section className="bg-surface-container-low py-24 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <FadeIn>
              <div>
                <span className="font-label-caps text-secondary mb-4 block text-[12px] tracking-widest">EXPLORE</span>
                <h3 className="font-headline-md text-matte-black text-[32px]">Enter Her World</h3>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="font-label-caps text-[10px] border-b border-outline pb-1 cursor-pointer hover:text-champagne-gold transition-all tracking-widest">VIEW ALL CHAPTERS</p>
            </FadeIn>
          </div>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {worldCards.map((card: typeof defaultWorldCards[0]) => (
              <StaggerItem key={card.href}>
                <Link href={card.href} className="group relative overflow-hidden bg-matte-black editorial-shadow flex flex-col block hover:-translate-y-2 transition-transform duration-700" style={{ aspectRatio: '4/5' }}>
                  <Image src={card.image} alt={card.title} fill className="object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8 text-ivory-white">
                    <p className="font-label-caps text-[10px] mb-2 text-champagne-gold tracking-widest">{card.tag}</p>
                    <h4 className="font-headline-md text-2xl mb-4">{card.title}</h4>
                    <span className="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">arrow_forward</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Highlights */}
      <section className="py-32 bg-background overflow-hidden px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-champagne-gold mb-4 block text-[12px] tracking-widest">LATEST UPDATES</span>
            <h2 className="font-headline-lg text-matte-black mb-6 text-[48px]">Featured Highlights</h2>
            <p className="font-body-md text-on-surface-variant leading-relaxed max-w-2xl">Dynamic snapshots of the current chapters in Chitra&apos;s odyssey—from the silver screen to her humanitarian endeavors.</p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {highlights.map((h: typeof defaultHighlights[0]) => (
              <StaggerItem key={h.title}>
                <div className="flex flex-col group cursor-pointer">
                  <div className="aspect-[16/10] overflow-hidden mb-6 bg-surface-container relative">
                    <Image src={h.image} alt={h.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 bg-matte-black/80 luxury-blur text-ivory-white px-3 py-1 font-label-caps text-[8px] tracking-widest">{h.tag}</div>
                  </div>
                  <h4 className="font-headline-md text-xl mb-3 group-hover:text-champagne-gold transition-colors">{h.title}</h4>
                  <p className="font-body-md text-sm text-on-surface-variant line-clamp-2">{h.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Letter from Chitra */}
      <section className="bg-surface-container-low py-32 border-y border-outline-variant/30">
        <div className="max-w-3xl mx-auto px-6 md:px-16">
          <FadeIn>
            <div className="relative p-12 md:p-24 bg-surface-container-lowest editorial-shadow border border-outline-variant/20 hover:rotate-1 transition-transform duration-1000">
              <span className="font-label-caps text-[10px] text-secondary mb-12 block tracking-widest">A PERSONAL NOTE</span>
              <div className="font-headline-md italic text-2xl text-on-surface-variant leading-relaxed space-y-8">
                {letterQuotes.map((q, i) => (
                  <p key={i}>&ldquo;{q}&rdquo;</p>
                ))}
              </div>
              <div className="mt-16 pt-8 border-t border-outline-variant flex justify-between items-end">
                <div>
                  <p className="font-headline-md text-3xl italic text-matte-black">Chitra Shukla</p>
                  <p className="font-label-caps text-[9px] text-on-surface-variant mt-2 tracking-widest">AUTUMN 2024</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Digital Gallery */}
      <section className="py-24 bg-background px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto text-center">
          <FadeIn><span className="font-label-caps text-secondary block mb-12 text-[12px] tracking-widest">THE DIGITAL GALLERY</span></FadeIn>
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {socialImages.slice(0, 4).map((src: string, i: number) => (
              <StaggerItem key={i}>
                <div className="aspect-square bg-surface-container overflow-hidden group">
                  <Image src={src} alt={`Gallery ${i + 1}`} width={400} height={400} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
          <FadeIn className="flex justify-center gap-10">
            {['INSTAGRAM', 'YOUTUBE', 'IMDB'].map((s) => (
              <a key={s} href="#" className="flex items-center gap-2 font-label-caps text-[10px] text-on-surface hover:text-champagne-gold transition-all tracking-widest">
                {s} <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            ))}
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
