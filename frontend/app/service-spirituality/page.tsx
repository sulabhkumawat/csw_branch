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

const defaultPillars = [
  { tag: 'RESTORE', title: 'Temple Restoration', body: 'Breathing life back into crumbling sanctuaries, Chitra leads efforts to preserve the architectural and spiritual heritage of ancient temples across India.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1t5iGMvFLsJKeF6lxvsig0UwO0A1T7ltVe0ksQfthu0ji8FiRVc6O-1sEKDkjrlRkDJ-hgQozAJdM9C1Un7UKBPNVtkfN7NIrXVVAkIqnSjJysrqqDxOxNYo3zLr_2FgWxHpdH-7YcnjJwIFlvuws2d1wBJEJ4airpHGuS3b0LOqus54wXuOsNKrMHIxIF0HIL_Jxz9ZMp4IFZfvykVaGQbRPN8OUiEv-mZRfzL7-rB4C7T-wmdXgPL9omxcmC9chUKpzFWMlqA' },
  { tag: 'HONOR', title: 'Sacred Heritage', body: 'From reviving classical dance traditions to supporting artisans who craft offerings for temples, Chitra champions the living culture that surrounds spiritual practice.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQzRjND6VpolVq7vPh-DuC3tqM5xYsl7mcEoWn1jala4j-VQkIFtC00FVMmsIpQWC_G-E7h63PSOxt0a90J4oxaXfWAhSnR-MdCgd_mR5tmEMZJKIjZ0BA-hkvFYlVKRNzfTEKxWMcay1OLIibUhaweQqDNlYql85o8dbKweclaNrWaWJ7FSI0DoAYGLoVATVXhJP-MJ_ICYHckDotVkpzg2NX8QDbBLXXAmQS7Dbc0yFPS-32DUD1dRG7dal2PRnIVVvuZSTd0Q' },
  { tag: 'SERVE', title: 'Humanitarian Work', body: 'Service is not charity — it is dharma. Chitra\'s humanitarian initiatives reach across borders to provide nourishment, healthcare, and dignity to those who need it most.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA14LYwlcgnalao34BLjkcbhDelW4D8DcrrjSc1-zyQB-Bt39xv5_AA9EWhIgKFqTLoian9lpixo97cGWQQJHeVj97E1DxjhsWQwBCJkvUckOwnyJ6hyyt4cRSPpIFfItrfctOQTuNzOiYfmK5yKtanlXLh-8hdzCoCXbC-Ni1TZfaBwV-IWNtw8i2G1X-xkQayc5Z8tsROWtbHf6nO9ydzrTyRBf0UTmp1Ul8Jp3-leIzxNRRYeAa-NfII97a6DiiGOkuGQmoGQg' },
]

const defaultPrograms = [
  { title: 'Feeding Programs', body: 'Daily meals and nutritional support for underprivileged communities, with a focus on children and the elderly across rural regions.' },
  { title: 'Healthcare Support', body: 'Mobile medical camps and telemedicine access, partnering with medical professionals to bring primary healthcare to remote villages.' },
]

export default async function ServiceSpiritualityPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "serviceAndSpirituality"][0]`)

  const heroImg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9KWH7MkD29WFRBb2ddgq_an2086djWm6YARI5q7tPwN9rugy3wdzlphPbYuFatWW5_pCsvn379Z9MnkGUtEmQ9oS8xNHBPrO1RxsBnzXo3_O65M_33C7tSAmMi7gRKq9y4iHO169pjbMKV41HUFKpNDIv6Un0yJ3bSnGnVHNE6bMiZglPAy_PLOngK2nza0rrUlJ0gIWb2v_rqGOuaJ6fRn3htF0K4aezzEN0yJEfjOk7MC4jrsw0zxTKemtHdnBj2YY1JgJKPg')
  const heroEyebrow = data?.hero?.eyebrow ?? 'The Sacred Path'
  const heroHeadline = data?.hero?.headline ?? 'Spirituality & Graceful Service'

  const philosophyHeadline = data?.philosophy?.headline ?? 'The Philosophy of Grace'
  const philosophyBody = data?.philosophy?.body ?? 'For Chitra, spirituality is not a destination but a current — an ever-present force that shapes every interaction, every performance, every act of service.'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pillars = data?.pillars?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.pillars.map((p: any, i: number) => ({
        tag: p.number ?? `0${i + 1}`,
        title: p.title ?? '',
        body: p.description ?? '',
        image: img(p.image, defaultPillars[i % defaultPillars.length].image),
      }))
    : defaultPillars

  const compassionImg = img(data?.compassion?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuA14LYwlcgnalao34BLjkcbhDelW4D8DcrrjSc1-zyQB-Bt39xv5_AA9EWhIgKFqTLoian9lpixo97cGWQQJHeVj97E1DxjhsWQwBCJkvUckOwnyJ6hyyt4cRSPpIFfItrfctOQTuNzOiYfmK5yKtanlXLh-8hdzCoCXbC-Ni1TZfaBwV-IWNtw8i2G1X-xkQayc5Z8tsROWtbHf6nO9ydzrTyRBf0UTmp1Ul8Jp3-leIzxNRRYeAa-NfII97a6DiiGOkuGQmoGQg')

  const ctaHeadline = data?.cta?.headline ?? 'Walk the path of service alongside us'
  const ctaBody = data?.cta?.body ?? 'Every act of kindness is a prayer made visible. Together we can restore temples, nourish communities, and honor the sacred in all of life.'
  const ctaLabel = data?.cta?.ctaLabel ?? 'GET INVOLVED'
  const ctaHref = data?.cta?.ctaHref ?? '/connect'

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="Service &amp; Spirituality" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/85 via-matte-black/25 to-transparent z-10" />
          <Image src={heroImg} alt="Service and Spirituality" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 px-8 md:px-20 pb-24 max-w-[1280px] mx-auto w-full">
          <FadeIn delay={0.1}>
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-[0.35em] mb-5 block">{heroEyebrow}</span>
          </FadeIn>
          <FadeIn delay={0.25}>
            <h1 className="font-display-xl text-ivory-white text-[40px] md:text-[64px] leading-tight max-w-2xl">{heroHeadline}</h1>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-background py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn><span className="font-label-caps text-secondary text-[11px] tracking-widest mb-8 block">THE PHILOSOPHY</span></FadeIn>
          <FadeIn delay={0.15}><h2 className="font-headline-lg text-matte-black text-[36px] md:text-[48px] leading-tight mb-10">{philosophyHeadline}</h2></FadeIn>
          <FadeIn delay={0.25}><p className="font-body-lg text-[18px] leading-[1.9] text-on-surface-variant">{philosophyBody}</p></FadeIn>
          <FadeIn delay={0.35}><div className="w-24 h-px bg-champagne-gold mx-auto mt-16" /></FadeIn>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="bg-surface-container-low py-24 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-4 block">SERVICE PILLARS</span>
            <h2 className="font-headline-md text-matte-black text-[32px]">Three Pillars of Purpose</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((p: typeof defaultPillars[0]) => (
              <StaggerItem key={p.title}>
                <div className="group flex flex-col bg-background editorial-shadow overflow-hidden hover:-translate-y-2 transition-transform duration-700">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute top-4 left-4 bg-matte-black/80 luxury-blur px-3 py-1">
                      <span className="font-label-caps text-champagne-gold text-[10px] tracking-widest">{p.tag}</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="font-headline-md text-matte-black text-xl mb-4">{p.title}</h3>
                    <p className="font-body-md text-[15px] leading-relaxed text-on-surface-variant">{p.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Compassion in Action */}
      <section className="bg-background py-32 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <FadeIn direction="right">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={compassionImg} alt="Animal Welfare" fill className="object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-champagne-gold p-6 max-w-[220px] cinematic-shadow">
                <p className="font-label-caps text-matte-black text-[10px] tracking-widest mb-2">INITIATIVE</p>
                <p className="font-headline-md text-matte-black text-lg leading-tight">Animal Welfare &amp; Care</p>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.2}>
            <div className="md:pt-8">
              <span className="font-label-caps text-secondary text-[11px] tracking-widest mb-6 block">COMPASSION IN ACTION</span>
              <h2 className="font-headline-lg text-matte-black text-[32px] md:text-[40px] leading-tight mb-8">Grace in Every Act of Giving</h2>
              <div className="space-y-8">
                {defaultPrograms.map((prog) => (
                  <div key={prog.title} className="border-l-2 border-champagne-gold pl-6">
                    <h4 className="font-headline-md text-matte-black text-[18px] mb-2">{prog.title}</h4>
                    <p className="font-body-md text-[15px] leading-relaxed text-on-surface-variant">{prog.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-matte-black py-32 px-6 md:px-16">
        <div className="max-w-2xl mx-auto text-center">
          <FadeIn><span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-8 block">JOIN THE JOURNEY</span></FadeIn>
          <FadeIn delay={0.15}><h2 className="font-headline-lg text-ivory-white text-[32px] md:text-[42px] leading-tight mb-6">{ctaHeadline}</h2></FadeIn>
          <FadeIn delay={0.3}><p className="font-body-lg text-ivory-white/60 text-[17px] leading-relaxed mb-12">{ctaBody}</p></FadeIn>
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={ctaHref} className="inline-block bg-champagne-gold text-matte-black font-label-caps text-[11px] tracking-[0.25em] px-10 py-4 hover:bg-ivory-white transition-colors">
                {ctaLabel}
              </Link>
              <Link href="/service-spirituality" className="inline-block border border-ivory-white/40 text-ivory-white font-label-caps text-[11px] tracking-[0.25em] px-10 py-4 hover:border-champagne-gold hover:text-champagne-gold transition-colors">
                LEARN MORE
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
