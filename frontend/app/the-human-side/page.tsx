import Image from 'next/image'
import PageHeader from '@/components/PageHeader'
import Footer from '@/components/Footer'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultRituals = [
  { label: 'Spirituality', sublabel: 'The Inner Silence', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC11zLS3kL7P2Tr5ZhxSBLcpcYeC-Gw8msBQRlHkCr5Qrl2u1QxhkFi8OiDcd4RUBTLnGDEs2toKAiu_2z8M5Fd63urIlooXDjDkU4jVrevQkMohKIhLsbwKBuV2Q_3BXKDi6Ko9Sy1tG08LU2B459IMSf83TF7U3Ic4T0-tEngB0xovE3z2CcHEMKf7tVkQAyFsrRr_HFaJeVJlClkjHw3_q8p14CSARknbTdOsZBxwonRh0WWcXz9W-usZf3Ruh40MAbMa6dVfg' },
  { label: 'Wellness', sublabel: 'Body & Mind', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDzh5LEkdppBG6SYwbeqy1yth4GE4s8C9lyBjisIvQQhkbGxtQOKuYYgHC7-zSiydQSpO69AjZwgO5v6hpHp-OxFyPSZXVFTSVz97lhYDbxvPmVmyFCBU-_2GJ-J_Ngl0p6K5pQr4cZXsmtka_QQmlpkai3aB-BB8EgD7MImkj0zIH-5F9AN-y_ex8-bfT3YCKirNxgM_zv9FzAAIp0mX0nD9nU4J9ptHDrdQlLECg4BnNIv0kwZfwgaJdduYDC-YQWhsDkm9ycnw' },
  { label: 'Advocacy', sublabel: 'Purpose in Action', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXazjhBNJGxxfbeJyu9lACc1_Q6_cXTJ19S_c_bSvLqK8pMEPhUhBDMdewoP3w3PWNFRblJpSIaNTZB3bBcRXdc2Y8oA0WFJr3LaCWHrm6fd-fYhMnJyHlyGGuTYRgF368eiPkz3YgOogizfbFxIp2_JpRPVRHIi0E63lHMoq_ORuGgxswKojogmq9EI_xYNmbGmH8oG7ybW7qIW5OU3DoBoSicRMZLQxNsVwEUEZGUnE2qOibh6mgfJOXXWkvOI4j__WEqJD6Zg' },
  { label: 'Wanderlust', sublabel: 'Ancient Paths', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDA_iqcPbXg4vn0XK37pgaLd2Xd464oiEjQx7F2toOzhMOeDAg6IaC9r5IhmaJyIuGUN05N3b7nLUjPiUQmRfY8C7Jn_mgU6yggrlRkWcrhj327fbEcllXf5RqPzAos9HFwmaUi9uBy5WBzK7IhG_LlQfcFRwoXboVRf9jNfqhX-B9j_rpiJoYZodFUIz9ZAnKTKpIBuBXgvMMzKaaexINe20Z-mX5pWNWWbqtkiKJGamMOfOWXN7HrNqrYC6ZRQdcbjDYz9fQ0dg' },
]

export default async function TheHumanSidePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "theHumanSide"][0]`)

  const heroImg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuANJ4VWgHhI0C5oJNt0H_mYVsLmPtYyQcQJgSvn5E77gCI8ePRBitIFSdVc2zpSkEaVqm1lVKAPdCc38Hgx8vyRuy9TxcR5jLZRwPWs9I38pGQcWBhDAbhlxWqAXWoaJVzcycznQvo6TJ4JF4nov1MjBSnCuVBQmyemwGlQvVsGk320xEgNEpCHIWUkjFL2ie8_bDzd6K27iBakzbWuLUYQ5hauKXGIPI0tyRDR78LV666CuZU7m2jGyvcPXzAxDtvF6_78T0yNVg')
  const heroEyebrow = data?.hero?.eyebrow ?? 'THE HUMAN SIDE'
  const heroHeadline = data?.hero?.headline ?? 'An Essence Rooted in Culture.'

  const bioHeadline = data?.bio?.headline ?? 'A Soulful Seeker'
  const bioBody = data?.bio?.body ?? "Beyond the silver screen and the glare of studio lights, Chitra Shukla is a woman deeply tethered to her heritage, her convictions, and a lifelong quest for meaning. She is a soulful seeker who finds as much beauty in the silence between temple bells as in the crescendo of a dramatic scene. Woven from threads of classical tradition, contemporary creativity, and boundless compassion, her identity is a living tapestry — vibrant, purposeful, and perpetually evolving."

  const rootsImg = img(data?.roots?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVdS_bh_lXYVqyOaVRrcLPVUcflCbOJmkzxzrck1ax4_qUdX7b5Zd_FmvvyrRndQE3PMqJT1fRV2u9hvJsTrRwHM_qvb1E-VQvPwdnI-5bRtuiZ1Qtk_l0u2qRUx85hxvP7LapXvoPDxDbz-EI_WqIHhzbzB5lUE1NAjRUne7J7R4K7pCS4mDZlX2l78qEefsVu_wqKFztN0Qbj4Us7s_AxZqCqRcxp9SL_qTq4cQCUMOsti-xEJl8aXDtGcaMPZQt87fHxoEKig')
  const rootsHeadline = data?.roots?.headline ?? 'Where It All Began'
  const rootsBody = data?.roots?.body ?? "Chitra's story begins in a home where the aroma of jasmine mingled with the fragrance of incense, and the sound of classical music flowed as naturally as conversation."

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const rituals = data?.rituals?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.rituals.map((r: any) => ({
        label: r.label ?? '',
        sublabel: r.description ?? '',
        image: img(undefined, defaultRituals[0].image),
      }))
    : defaultRituals

  const closingQuote = data?.closingQuote?.quote ?? '"Acting is my craft, but my soul is nurtured by the quiet moments — the morning prayers, the scent of earth after rain, the warmth of a kindness freely given."'

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="The Human Side" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/85 via-matte-black/30 to-transparent z-10" />
          <Image src={heroImg} alt="Chitra Shukla — The Human Side" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 px-8 md:px-20 pb-24 max-w-[1280px] mx-auto w-full">
          <FadeIn delay={0.1}>
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-[0.35em] mb-5 block">{heroEyebrow}</span>
          </FadeIn>
          <FadeIn delay={0.25}>
            <h1 className="font-display-xl text-ivory-white text-[40px] md:text-[64px] leading-tight max-w-2xl italic">{heroHeadline}</h1>
          </FadeIn>
        </div>
      </section>

      {/* Who Is Chitra */}
      <section className="bg-background py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="font-label-caps text-secondary text-[11px] tracking-widest mb-8 block">WHO IS CHITRA</span>
          </FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="font-headline-lg text-matte-black text-[36px] md:text-[48px] leading-tight mb-10">{bioHeadline}</h2>
          </FadeIn>
          <FadeIn delay={0.25}>
            <p className="font-body-lg text-[18px] leading-[1.9] text-on-surface-variant">{bioBody}</p>
          </FadeIn>
          <FadeIn delay={0.35}>
            <div className="w-24 h-px bg-champagne-gold mx-auto mt-16" />
          </FadeIn>
        </div>
      </section>

      {/* Roots & Beginnings */}
      <section className="bg-surface-container-low py-24 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right">
            <div>
              <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-6 block">ROOTS &amp; BEGINNINGS</span>
              <h2 className="font-headline-lg text-matte-black text-[36px] md:text-[42px] leading-tight mb-8">{rootsHeadline}</h2>
              <p className="font-body-lg text-[17px] leading-[1.9] text-on-surface-variant">{rootsBody}</p>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={0.15}>
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image src={rootsImg} alt="Chitra Shukla — Roots and Beginnings" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Rituals & Respite */}
      <section className="bg-background py-32 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="text-center mb-16">
            <span className="font-label-caps text-secondary text-[11px] tracking-widest mb-6 block">RITUALS &amp; RESPITE</span>
            <h2 className="font-headline-lg text-matte-black text-[36px] md:text-[48px] leading-tight">The Textures of Her World</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rituals.map((r: typeof defaultRituals[0]) => (
              <StaggerItem key={r.label}>
                <div className="group relative aspect-[3/4] overflow-hidden bg-matte-black editorial-shadow">
                  <Image src={r.image} alt={r.label} fill className="object-cover opacity-75 group-hover:opacity-90 group-hover:scale-110 transition-all duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-label-caps text-champagne-gold text-[10px] tracking-widest mb-1">{r.sublabel}</p>
                    <p className="font-headline-md text-ivory-white text-xl">{r.label}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-matte-black py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <span className="material-symbols-outlined text-champagne-gold text-5xl mb-10 block">format_quote</span>
          </FadeIn>
          <FadeIn delay={0.15}>
            <blockquote className="font-headline-lg italic text-ivory-white text-[26px] md:text-[36px] leading-[1.6] mb-12">
              {closingQuote}
            </blockquote>
          </FadeIn>
          <FadeIn delay={0.3}>
            <cite className="font-label-caps text-champagne-gold text-[11px] tracking-[0.35em] not-italic">— CHITRA SHUKLA</cite>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
