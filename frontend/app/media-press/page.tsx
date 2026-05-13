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

const defaultInterviews = [
  { publication: 'Vogue India', date: 'September 2023', headline: 'The New Aesthetic: Redefining the Indian Muse', excerpt: 'An intimate conversation on the evolving language of beauty, tradition, and what it means to occupy space in a world hungry for authenticity.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIyeFSw32Vf3P9-LekrHnvC9ZHooO6jVTbiQfzxduwwWsWNwMuXAx2PS18qY0RZ2769TwiRSuqZzefd-4rva6XmRXkMRkrcDUEVwog1NLW6IuufEAURwbS53wQdy22kGvEaeBV78eIHoJOEnmoq0pNWE6Jf9zMPqXasGJza2FolGFEt_9wUvLGFOR6iW-4EBoQuS74gXqhg62d7ccNSbbwnTyWS0VuqT0Kqh-KRemPlH6MQp4Vh1oINAgnACvglEzC6y_O8gCnaQ' },
  { publication: 'Filmfare', date: 'June 2023', headline: 'Beyond the Frame: A Journey of Intent', excerpt: 'Chitra Shukla speaks candidly about roles that demand vulnerability, the discipline of craft, and the quiet revolution happening off-screen.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXFydQ4-WMqHCzODVw96PbuO8NUmSaKWSSrCtp361vVpjzdxWfPpOR5qUssAwkssBP1XTxOSTWm70DFgh0UFdFhouk05bsTZz_BQELtZnAiu-JWyAEaYg3YtNn7kr57YzPQPhgP0ClnwPPkWu-S2hVAbjv4b_1V8FR3616Ie0JSdHEZwPxq2-fjYbs7tEFgjRapO-6DIRr923SU1n4nhu6Nqerfwg5ZGW2SBDRpXSfERthKGK2ASxHXQEK9QKV0V05e3lhKyFdMA' },
]

const defaultCovers = [
  { publication: "Harper's Bazaar", year: '2022', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD76ZW4DhQVd2kSJIwKl7kgTOHc1J6WazNJ0l6rihRz2DlEWlx6DuqovrVx4qpSoXBiaIuYq89gVYcknKGOhkm6sAZu-waLDJWKNuOTQYTKOAihSndaDQG3Gmgl1XCcS6RwFndhN1t3WWeSDyl_npwczx-TwjxgjH4hJpZCSRr5ky2voD7QjZs1UmD26iWjlqNmL6X6KyQfewSY9PBahmoYDGqS7AmjIgC2gTfKLqXaP7JWjwtGnCrI3dBX8xawcRLZ62rE7IzrHA' },
  { publication: 'Elle Magazine', year: '2023', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF4lzhkA6PHMuOlgBhyYvJXKoAh1-R6MmAjAePWQ6UsSwyw-SqBaM-atFFFg9OFT2wynuRpdjS1VqP6tewB-dvU1abQMVZ5-C68yVxRZLbA76vzgzQMCER41ZJBF60Dq64a_Xk4jtHrqk0QFDUX_lVgz8WVuJymrZTq87iFEhTQiLR8mudpJhrnruCuIjgniXkJZIieSDdbvsxsYKwrZwSfnNtdPr3suF5Dg6uLskwfw6uuRZuPz_ZaTMDgPcBZeYv1rMNk3M9MA' },
  { publication: 'Grazia', year: '2021', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjMfG46vPSlEsUYBl7oZR-dSICrL6yQOMUIidYvGD4tF0vnCtiuTO892zvMGD0Ffxl-OGBoLMJPybvPQGJxabYSoxpF_Qu2z-0hBcncj8CaXVvuu5x8Oaokkdyk-njCkvpgAz-jtQg-RBxGGNbAV8TdKtVxuPjoCFBC9vxLP8MJxO6iS1aBICGsHMr8mXdzdPIx1x_bFKPPowM4FJcyRtSpinIzRvnhJzBDsW4FwmM7dP3gJLb438Tn7p-unX4oZ81oeZziZvbpw' },
]

const defaultMentions = [
  { outlet: 'The Economic Times', date: 'November 2023', title: 'The New Face of Purpose-Driven Celebrity', tag: 'FEATURE' },
  { outlet: 'Pinkvilla', date: 'October 2023', title: 'Chitra Shukla: Where Tradition Meets the Contemporary', tag: 'INTERVIEW' },
  { outlet: 'Mid-Day', date: 'August 2023', title: 'On Screen & Off: A Story of Conviction', tag: 'PROFILE' },
]

const defaultPressKit: { title: string; subtitle: string; size: string; icon: string; fileUrl?: string }[] = [
  { title: 'Official Bio', subtitle: 'PDF Document', size: '2.4 MB', icon: 'description' },
  { title: 'Hi-Res Stills', subtitle: 'Image Archive', size: '145 MB', icon: 'photo_library' },
  { title: 'Reel & Clips', subtitle: 'Video Package', size: '88 MB', icon: 'movie' },
]

export default async function MediaPressPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "mediaAndPress"][0]`)

  const heroBg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCv7b4VHUHHa1TynThL-G-0KYjvJ3UzFb81h9eMQZ2Wxg4-X4mCgi9xqgqjazZf4reRtjTd1pn-DJIiSgrygMPN5s5ggBgR0qs92Wb3GeFyRfSi_elhn8ngbs9UZAHdrloS2VwQqtnF8Z6UzITcgl_JGiVcVfUKgOh5tzYogtXsdOHPCLfqx-MepqHDzf7oTMVIchrdt9RNlhfQ6YsLnXdgWLE5K-nUD-e-BJX0LPJECNb3f0knT6ODkZXkqpIABikUwHnfwuifig'
  const heroEyebrow = data?.hero?.eyebrow ?? 'EDITORIAL & MEDIA'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const interviews = data?.featuredInterviews?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.featuredInterviews.map((iv: any, i: number) => ({
        publication: iv.publication ?? '',
        date: iv.date ? new Date(iv.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '',
        headline: iv.headline ?? '',
        excerpt: iv.excerpt ?? '',
        image: img(iv.image, defaultInterviews[i % defaultInterviews.length].image),
      }))
    : defaultInterviews

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const covers = data?.magazineCovers?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.magazineCovers.map((c: any, i: number) => ({
        publication: c.publication ?? '',
        year: c.year ?? '',
        image: img(c.cover, defaultCovers[i % defaultCovers.length].image),
      }))
    : defaultCovers

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mentions = data?.recentMentions?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.recentMentions.map((m: any) => ({
        outlet: m.publication ?? '',
        date: m.date ? new Date(m.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '',
        title: m.headline ?? '',
        tag: 'MENTION',
      }))
    : defaultMentions

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pressKit = data?.pressKit?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.pressKit.map((p: any, i: number) => ({
        title: p.label ?? '',
        subtitle: p.description ?? '',
        size: '',
        icon: defaultPressKit[i % defaultPressKit.length].icon,
        fileUrl: p.file?.asset?.url,
      }))
    : defaultPressKit

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="Media & Press" />

      {/* Hero */}
      <section className="relative h-[90vh] w-full flex flex-col justify-end overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/30 to-transparent z-10" />
          <Image src={heroBg} alt="Media press hero" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 px-6 md:px-16 pb-24 max-w-[1280px] mx-auto w-full">
          <FadeIn delay={0.1}><span className="font-label-caps text-[11px] text-champagne-gold tracking-[0.45em] block mb-5">{heroEyebrow}</span></FadeIn>
          <FadeIn delay={0.25}><h1 className="font-display-xl text-ivory-white text-5xl md:text-[72px] leading-tight">In the <em>Spotlight</em></h1></FadeIn>
        </div>
      </section>

      {/* Featured Interviews */}
      <section className="py-24 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">FEATURED</span>
            <h2 className="font-headline-lg text-matte-black text-4xl md:text-[48px]">Featured Interviews</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {interviews.map((interview: typeof defaultInterviews[0]) => (
              <StaggerItem key={interview.publication}>
                <div className="group cursor-pointer editorial-shadow overflow-hidden bg-surface-container-lowest border border-outline-variant/20 hover:-translate-y-1 transition-transform duration-500">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={interview.image} alt={interview.headline} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black/50 to-transparent" />
                    <div className="absolute top-4 left-4 bg-matte-black/80 luxury-blur px-3 py-1.5">
                      <span className="font-label-caps text-[9px] text-champagne-gold tracking-widest">{interview.publication.toUpperCase()}</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-3">{interview.date}</p>
                    <h3 className="font-headline-md text-xl text-matte-black mb-4 group-hover:text-secondary transition-colors leading-snug">{interview.headline}</h3>
                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed line-clamp-3">{interview.excerpt}</p>
                    <div className="mt-6 flex items-center gap-2 font-label-caps text-[9px] text-champagne-gold tracking-widest group-hover:gap-3 transition-all">
                      READ FULL INTERVIEW <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Magazine Covers */}
      <section className="py-24 bg-matte-black overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-[10px] text-champagne-gold tracking-widest block mb-4">THE COVERS</span>
            <h2 className="font-headline-lg text-ivory-white text-4xl md:text-[48px]">Magazine Covers</h2>
          </FadeIn>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
            {covers.map((cover: typeof defaultCovers[0], i: number) => (
              <FadeIn key={cover.publication} delay={i * 0.12} direction="left">
                <div className="group flex-shrink-0 w-[260px] md:w-[300px] cursor-pointer">
                  <div className="relative aspect-[2/3] overflow-hidden editorial-shadow mb-4">
                    <Image src={cover.image} alt={cover.publication} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-matte-black/20 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  <p className="font-headline-md text-ivory-white text-lg">{cover.publication}</p>
                  <p className="font-label-caps text-[9px] text-ivory-white/40 tracking-widest mt-1">{cover.year}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Mentions */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">IN THE NEWS</span>
            <h2 className="font-headline-md text-matte-black text-3xl">Recent Mentions</h2>
          </FadeIn>
          <div className="space-y-0">
            {mentions.map((mention: typeof defaultMentions[0], i: number) => (
              <FadeIn key={mention.outlet + i} delay={i * 0.1}>
                <div className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-outline-variant/30 gap-4 cursor-pointer hover:pl-4 transition-all duration-300">
                  <div className="flex items-center gap-6">
                    <span className="font-label-caps text-[8px] px-2.5 py-1 bg-surface-container text-on-surface-variant tracking-widest">{mention.tag}</span>
                    <div>
                      <h3 className="font-body-md font-semibold text-matte-black text-base group-hover:text-secondary transition-colors">{mention.title}</h3>
                      <p className="font-body-md text-sm text-on-surface-variant mt-1">{mention.outlet}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest">{mention.date}</p>
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary transition-colors text-lg">arrow_outward</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit */}
      <section className="py-24 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16 text-center">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">RESOURCES</span>
            <h2 className="font-headline-lg text-matte-black text-4xl mb-4">Press Kit</h2>
            <p className="font-body-md text-on-surface-variant max-w-md mx-auto">Official materials for media professionals. All assets are high-resolution and ready for publication.</p>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pressKit.map((item: typeof defaultPressKit[0]) => (
              <StaggerItem key={item.title}>
                <div className="group relative overflow-hidden border border-outline-variant/30 bg-surface-container-lowest p-8 hover:border-[#B76E79]/50 hover:-translate-y-1 transition-all duration-400 cursor-pointer editorial-shadow">
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#B76E79]/0 via-[#B76E79] to-[#B76E79]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                  <div className="w-12 h-12 flex items-center justify-center mb-6 rounded-full" style={{ background: 'rgba(183,110,121,0.12)', color: '#B76E79' }}>
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <h3 className="font-headline-md text-xl text-matte-black mb-1 group-hover:text-[#B76E79] transition-colors">{item.title}</h3>
                  <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-2">{item.subtitle}</p>
                  {'size' in item && item.size && <p className="font-body-md text-sm text-on-surface-variant mb-8">{item.size}</p>}
                  <a
                    href={'fileUrl' in item && item.fileUrl ? item.fileUrl : '#'}
                    className="inline-flex items-center gap-2 font-label-caps text-[10px] tracking-widest px-5 py-3 border text-matte-black group-hover:border-[#B76E79] group-hover:text-[#B76E79] transition-all duration-300"
                    style={{ borderColor: 'rgba(183,110,121,0.4)' }}
                  >
                    DOWNLOAD <span className="material-symbols-outlined text-sm">download</span>
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <Footer />
    </main>
  )
}
