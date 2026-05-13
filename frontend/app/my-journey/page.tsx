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

const defaultMilestones = [
  { period: '1990 – 2004', title: 'Beginnings', body: "Born into a family where classical music and devotional practice were as natural as breathing, Chitra's earliest years were spent absorbing the cadences of Bharatanatyam, the stories of the Ramayana, and the warm textures of South Indian domestic life.", quote: '"I did not choose acting. It chose me, the way a river chooses its course — inevitably, irresistibly."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3gLHRT2TI9S7V4EyLuJXEJkdtYhZk23e1wr6vIWgCiRerAOwZujtJmuyv0qjNSiNbOvdvUOOdyn_TRj6MAMLnY_iA59vODtGnemc9LAjLzDGzmxUjmyZNZ8K7bK3eT-bV6bgRTl5iJC5iVxMPJeEXaDwpyLSRueiAf411ShyOREP3QrR36Qhn0ZYYn-OFDX3eDFm02JPl7aOSxM1T6cZb1I7DYDnEKLhLfd_Jf0XnJlVxg3NYFiml1Ox7Poxp5scNOD6XgcV3JA', side: 'left' },
  { period: '2005 – 2011', title: 'The Years of Struggle', body: 'The path to the screen was not linear. Years of auditions, rejections, and the quiet erosion of certainty tested the young actress in ways that no performance could prepare her for.', quote: '"Every closed door was a classroom. I learned patience, I learned humility, I learned that the art must outlast the ego."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLArYNYlkkV8RxUXzuuc-lmlJBi5YWayZZ-RuNPS0_prMRVYJf2GqXR78_SWiNnAEdZp2VzVXBR3YM3EhYZ4pO7UPqOoTpAVVnDz4Zvs5TxO9g3atdFdnRBTMpvhkbNvTZSqABay-XNQwKha9IYWNoOkVO3GMHLWYeHPWSJ8umcj1FAkU9U2VG0CeUS4vlN-oPcDVYL_QbfDQzsNthmj6vKS7SY7vSSaWsg', side: 'right' },
  { period: '2012 – 2017', title: 'Breakthroughs', body: 'A series of critically acclaimed roles announced Chitra to a wider audience, each performance more nuanced and fearless than the last.', quote: '"Recognition matters less than resonance. I wanted audiences to feel, not just watch."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASSZgIXuOWAcUcig-CLhQYamjFoBispqN-KSG4Nlgmgi8uW5koEGI6GmkXEWnh5l8OrzqjLn6TVEolQJvhyhxZhzfrwZ7r4iwF5Zao060w8cG329zPTT4R4cgkuFRVnGwI1T5hF1D4YMLehZKy4WPabWwU_nS58ciacqartwgqYEDADAVfJkZPaFo-HvJYthVxxoJF4G-fJs0tkDDNKm5dEhHbM0LIDTgMpqsAL_eChBBWYGC6LBNstau_mwq8z9y2EhEJtWS20Q', side: 'left' },
  { period: '2018 – 2021', title: 'Transformation', body: 'The founding of VC Cine Creations marked a new chapter: Chitra stepped behind the camera to champion the stories she most wanted to see told.', quote: '"The screen and the village — they are not different stages. They are both places where I try to tell the truth."', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBUUCPtj2v-pN8EFgo7GGN_YqRaoOCBv-bTjEqOMd2frWlXJwGCGJSeB2k29DVBH6xPLHESxGKfGs42qgXpQDfAHwiPxyeASbvkveJsaIFEuwsjvZhFJz7jqQ2r0yvneLjmSBuiaXViGKsryGbp_9B3FhWC08Oe7gICzW2QSNtN--k8HnCnPMNbf5P7TNiTe4tokTuX-5hn5fcudtgOAJrUzj2td59EHm3uPco4K-woOk4Ayncacnz-65gunEAOBAKDjyWidzLfMA', side: 'right' },
]

export default async function MyJourneyPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "myJourney"][0]`)

  const heroImg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd55xj0CKiUjBpyuOX_yTgcqIf_RDhIK01LqTywrR7PGlk0zui1-IORDcuPFrF1SDshxYElmsXzW3wC5JZYnxktVz3hH-WHO2foI6l1B0GyAsQJIkNSs60T5f4ezTrS1I5-3SHF5Yr_Xh08DSIWaMlwlfbvtBM9woGE5P8rRcgsBJW1Srb53sR5nQgsrbUDsPxxQQS7voGV-e2EnZ4T63YLLLNNvrI0vA1gPzLjLohAK2xXtdT0TY45XW0Antm9tiloeCXKqRzRA')
  const introHeadline = data?.intro?.headline ?? '"Every life is a screenplay written by the choices we dare to make."'
  const introBody = data?.intro?.body ?? "From the jasmine-scented mornings of a traditional South Indian childhood to the golden light of international screens, Chitra Shukla's story is one of disciplined becoming."

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const milestones = data?.milestones?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.milestones.map((m: any, i: number) => ({
        period: m.year ?? '',
        title: m.headline ?? '',
        body: m.body ?? '',
        quote: '',
        image: img(m.image, defaultMilestones[i % defaultMilestones.length].image),
        side: i % 2 === 0 ? 'left' : 'right',
      }))
    : defaultMilestones

  const closingQuote = data?.closingQuote?.quote ?? '"My legacy is not found in the awards I hold, but in the lives I have touched, the stories I have told, and the hope I have dared to keep alive — in art, in service, in love."'

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="My Journey" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <Image src={heroImg} alt="My Journey — Chitra Shukla" fill className="object-cover grayscale" priority />
        </div>
        <div className="relative z-10 text-center px-6">
          <FadeIn delay={0.2}>
            <h1 className="font-display-xl italic text-ivory-white text-[52px] md:text-[80px] leading-tight tracking-tight">My Journey</h1>
          </FadeIn>
          <FadeIn delay={0.4}><div className="w-16 h-px bg-champagne-gold mx-auto mt-8" /></FadeIn>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4 text-ivory-white/60">
          <p className="font-label-caps text-[10px] tracking-[0.2em]">SCROLL TO EXPLORE</p>
          <div className="w-px h-16 bg-gradient-to-b from-champagne-gold to-transparent" />
        </div>
      </section>

      {/* Sacred Arc Intro */}
      <section className="bg-background py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn><span className="font-label-caps text-secondary text-[11px] tracking-widest mb-8 block">THE SACRED ARC</span></FadeIn>
          <FadeIn delay={0.15}>
            <h2 className="font-headline-lg text-matte-black text-[32px] md:text-[44px] leading-tight italic mb-10">
              &ldquo;{introHeadline.replace(/^"|"$/g, '')}&rdquo;
            </h2>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="font-body-lg text-[18px] leading-[1.9] text-on-surface-variant">{introBody}</p>
          </FadeIn>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-surface-container-low py-16 px-6 md:px-16">
        <div className="max-w-[1280px] mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-champagne-gold/20 -translate-x-1/2" />
            <div className="flex flex-col gap-24">
              {milestones.map((m: typeof defaultMilestones[0], i: number) => (
                <div key={i} className="relative">
                  <div className="hidden md:block absolute left-1/2 top-10 w-3 h-3 rounded-full bg-champagne-gold -translate-x-1/2 z-10" />
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${m.side === 'right' ? 'md:[direction:rtl]' : ''}`}>
                    <FadeIn direction={m.side === 'left' ? 'right' : 'left'} delay={0.1}>
                      <div className={m.side === 'right' ? 'md:[direction:ltr]' : ''}>
                        <span className="font-label-caps text-champagne-gold text-[11px] tracking-widest mb-3 block">{m.period}</span>
                        <h3 className="font-headline-lg text-matte-black text-[28px] md:text-[36px] leading-tight mb-6">{m.title}</h3>
                        <p className="font-body-lg text-[16px] leading-[1.9] text-on-surface-variant mb-6">{m.body}</p>
                        {m.quote && (
                          <blockquote className="font-headline-md italic text-secondary text-[17px] leading-relaxed pl-5 border-l-2 border-champagne-gold">
                            {m.quote}
                          </blockquote>
                        )}
                      </div>
                    </FadeIn>
                    <FadeIn direction={m.side === 'left' ? 'left' : 'right'} delay={0.2}>
                      <div className={`relative aspect-[4/3] overflow-hidden editorial-shadow ${m.side === 'right' ? 'md:[direction:ltr]' : ''}`}>
                        <Image src={m.image} alt={m.title} fill className="object-cover hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute top-4 left-4 bg-matte-black/80 luxury-blur px-3 py-1">
                          <span className="font-label-caps text-champagne-gold text-[10px] tracking-widest">{m.period}</span>
                        </div>
                      </div>
                    </FadeIn>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gratitude Quote */}
      <section className="bg-matte-black py-32 px-6 md:px-16">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn><span className="material-symbols-outlined text-champagne-gold text-5xl mb-10 block">format_quote</span></FadeIn>
          <FadeIn delay={0.15}>
            <blockquote className="font-headline-lg italic text-ivory-white text-[26px] md:text-[38px] leading-[1.6] mb-12">&ldquo;{closingQuote.replace(/^"|"$/g, '')}&rdquo;</blockquote>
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
