import Image from 'next/image'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import VCCineForm from './VCCineForm'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultPortfolio = [
  { title: 'Story Development', body: 'Crafting narratives that resonate across cultures — from intimate character studies to sweeping epics rooted in Indian mythology and contemporary reality.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDK7AD3kr4pkmJ3WuFAzfLHZ3miZnL70xij0pqScJDXOJ_hjeYyXkeMUHpgqHla6duCLMH6PPt8UNhv0GD_YrapFuPmzJa9Q0e6to76LaJpT_0-bEVF8mUrivSatsbo9SZ-BuTZKMmIO4g29z0ZRMC69LqzHHDLdSXYZba8N9xLkAi88Apv7_OatL-8bsogUfFVfOmwuTPMRMsb79MB-8785LQ0SzJsF6yAa0HIM8_dWMyIktubBcfDsw6lvSsl2UGO2l-DAyMPAQ' },
  { title: 'Visual Storytelling', body: 'Cinema is paint on time\'s canvas. VC Cine Creations collaborates with visionary directors and cinematographers to produce imagery that lingers long after the credits roll.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDsvKuNCCj7DHh39suz9PmZJaCy-TIrqmwMYO_E5SzsauuCMUwKFCe9UV0Y2gMJnUCfYPSfRlLbVAmbISiHjFNjrSiswlm3eUiNOHXaExl8zkw2FE894vNfKF_WMcdpb9cMHJXvaITGPpUvphfu5BoQU8l7vkvhbz479gCINydydRTpj2PKfo7O_AXXjm_nCkR8lQNqjFCVlHfnWzJ7_PxvfMhWNX_z5cLy5sjuIHPbHyR7KPCx2pEI0Qo7pC7IEOA' },
  { title: 'Independent Cinema', body: 'Championing films that exist outside the formulaic mainstream — stories that dare to whisper when the world demands a shout.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5iMaXtN3LKeVOqJdyCT_eJZhmzKfXEjs2mzhGgphcO1sQYDGL13OBr6cIYDnqhWIvSwKJZoBC6K1AymppY2Fs3frDDs9-6f11oHcejpod6JlIWuV4uUMKavC5jpQeWBC7JJG2Q5QFTJ6KRYelO4r9skVzikaoATtsWMwRiNPLEFUME79DPSE0oUbbzRv2HnZ-YQ1w9WeL9faM6YFC57XcjpFDqtE5cmM0icVJU2XpEAJeOChwH7TgZWtyi27E3YjV3mnORZNyWg' },
  { title: 'Cultural Narratives', body: "India's stories deserve the world stage. We produce content that bridges classical heritage with contemporary sensibility.", image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChQhXq207ma_8xO4OTNfNubtSn-eu8_lPaPHlRoum36I6fUNWHR9Bmx-Txo9fqXoDxTEy9t7dpJcDQUWkqNCGvvlBWKh_acrdyT_f9p6Tij3lWnwjRN4nL1TE_pnatHOTkkU1dpGGviaPcGnNP5CsG_WinN2xyt8DRYkk7Ch_2UV1bwlHGSyZJzHIjGYkyzMtm1DsHs-GHY5Mv-YUX3t2GUB-NPNVh8pVT_oiIwh5_J_mdxDSAJKp0eZPSdAAm5d3OsqSUiEK5XA' },
]

const defaultSteps = [
  { num: '01', title: 'Inception', body: 'Every great film begins as a feeling — an image, a question, a wound seeking language. Submit your concept and our creative team will meet it with full attention.' },
  { num: '02', title: 'Alchemy', body: 'We transform raw narrative clay into structured story. Through development sessions, script refinement, and collaborative vision-casting, your idea becomes a blueprint.' },
  { num: '03', title: 'Projection', body: 'From principal photography to final grade, we shepherd each project with an unwavering commitment to the original vision.' },
]

export default async function VCCineCreationsPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "vcCineCreations"][0]`)

  const heroBg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu1qff_F168j1GIDQ6NTsTBgiyE_1d7Qqc1Bw4vcWIZza4WRT1tMXIJGzZqdKzg5KD-hxLC2WmA7J3o_yaOBOUHKT3QLNhvGpY3bC4NVk5ilp9VRmxmj45P5I3gVnka60cuLiAOZI71XB54KASm5bYVI3TzSmr1jjGBgamEPZ3fYraDqTltCAuRwCscA6Hw3t_Zl0jHQWAyTpOPG28JFr8CAGp_oM3_MyYa9KiJlcRgBKyUYUWtnPuH5XHyxiwSP8B0NDgz3p_tQ')
  const heroEyebrow = data?.hero?.eyebrow ?? 'THE PRODUCTION HOUSE'

  const philosophyHeadline = data?.philosophy?.headline ?? 'The Soul of the Story'
  const philosophyBody = data?.philosophy?.body ?? 'Cinema, at its finest, is a sanctuary — a space where the profane becomes sacred, where ordinary human experience is transformed by the light passing through a lens.'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const portfolio = data?.portfolio?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.portfolio.map((p: any, i: number) => ({
        title: p.title ?? '',
        body: p.description ?? '',
        image: img(p.image, defaultPortfolio[i % defaultPortfolio.length].image),
      }))
    : defaultPortfolio

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const steps = data?.process?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.process.map((s: any, i: number) => ({
        num: s.step ?? `0${i + 1}`,
        title: s.title ?? '',
        body: s.description ?? '',
      }))
    : defaultSteps

  const submissionEmail = data?.submissionCTA?.email

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#111111', color: '#f7f3ed' }}>
      <PageHeader title="VC Cine Creations" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80 z-10" />
          <Image src={heroBg} alt="VC Cine Creations" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <FadeIn delay={0.1}><span className="font-label-caps text-champagne-gold text-[11px] tracking-[0.5em] mb-6 block">{heroEyebrow}</span></FadeIn>
          <FadeIn delay={0.2}><h1 className="font-display-xl text-ivory-white text-[52px] md:text-[80px] tracking-tight leading-none mb-4">VC CINE CREATIONS</h1></FadeIn>
          <FadeIn delay={0.35}><p className="font-headline-md italic text-champagne-gold text-[22px] md:text-[28px] mb-12">Chitra Shukla</p></FadeIn>
          <FadeIn delay={0.5}>
            <a href="#explore" className="inline-block border border-champagne-gold text-champagne-gold font-label-caps text-[11px] tracking-[0.3em] px-12 py-4 hover:bg-champagne-gold hover:text-matte-black transition-all duration-500">
              BEGIN EXPLORATION
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Philosophy */}
      <section id="explore" style={{ backgroundColor: '#1a1a1a' }} className="py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn><span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-8 block">OUR VISION</span></FadeIn>
          <FadeIn delay={0.15}><h2 className="font-headline-lg text-ivory-white text-[36px] md:text-[52px] leading-tight mb-10">{philosophyHeadline}</h2></FadeIn>
          <FadeIn delay={0.25}><p className="font-body-lg text-[18px] leading-[1.9]" style={{ color: 'rgba(247,243,237,0.65)' }}>{philosophyBody}</p></FadeIn>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-matte-black py-24 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-4 block">PORTFOLIO</span>
            <h2 className="font-headline-md text-ivory-white text-[32px]">Our Creative Focus</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {portfolio.map((item: typeof defaultPortfolio[0]) => (
              <StaggerItem key={item.title}>
                <div className="group relative flex flex-col overflow-hidden hover:-translate-y-2 transition-transform duration-700" style={{ border: '1px solid rgba(214,179,106,0.15)' }}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={item.image} alt={item.title} fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-1000" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                      <h3 className="font-headline-md text-ivory-white text-lg leading-tight mb-2">{item.title}</h3>
                      <p className="font-body-md text-[13px] leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ color: 'rgba(247,243,237,0.7)' }}>{item.body}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Process Steps */}
      <section style={{ backgroundColor: '#1a1a1a' }} className="py-32 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="text-center mb-20">
            <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-6 block">THE PROCESS</span>
            <h2 className="font-headline-lg text-ivory-white text-[36px] md:text-[48px] leading-tight">From Idea to Screen</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step: typeof defaultSteps[0]) => (
              <StaggerItem key={step.num}>
                <div className="flex flex-col">
                  <span className="font-display-xl text-[64px] leading-none mb-6 font-bold" style={{ color: 'rgba(214,179,106,0.25)' }}>{step.num}</span>
                  <h3 className="font-headline-md text-champagne-gold text-[22px] mb-4">{step.title}</h3>
                  <p className="font-body-md text-[16px] leading-relaxed" style={{ color: 'rgba(247,243,237,0.65)' }}>{step.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Submission Form (Client Component) */}
      <VCCineForm email={submissionEmail} />

      {/* Dark Footer */}
      <footer style={{ backgroundColor: '#0a0a0a', borderTop: '1px solid rgba(214,179,106,0.15)' }} className="py-20 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <h2 className="font-headline-lg text-ivory-white text-2xl mb-4 tracking-widest">VC CINE CREATIONS</h2>
            <p className="font-body-md text-[14px]" style={{ color: 'rgba(247,243,237,0.4)' }}>A Chitra Shukla Production Company</p>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-label-caps text-[10px] tracking-widest" style={{ color: 'rgba(214,179,106,0.8)' }}>NAVIGATE</span>
            {[{ label: 'Cinema', href: '/cinema' }, { label: 'My Journey', href: '/my-journey' }, { label: 'Connect', href: '/connect' }].map((l) => (
              <Link key={l.href} href={l.href} className="font-body-md text-[14px] hover:text-champagne-gold transition-colors" style={{ color: 'rgba(247,243,237,0.6)' }}>{l.label}</Link>
            ))}
          </div>
          <p className="font-label-caps text-[9px] tracking-widest" style={{ color: 'rgba(247,243,237,0.3)' }}>© 2024 VC CINE CREATIONS. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </main>
  )
}
