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

const defaultBtsImages = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3Nq6cgjjhXoz5RQ8pa5phFPzCJgPX_I_yA3URPetsme11JWkDkB9m7xUx_MYx2arEN_t8A6KCu9gWl46thYpjk_foI2AATHdMCGbiq_FwrNsjScAShUbdOI3MzxS_gKnztjFGiyktnM0h4VfArGyoWRaPtUeC3yLnUGw5tqWvUA29EUdDjVpHGAuSvzld1R1V6QjtQx7NLU6Ejuv8c__XFpNUO_KIRn_sckDKzXRGRJYS9EJHzcQI8z3tFWUsj6GO6TGwx9nRdA',
    caption: 'On Set — The Silent Loom',
    tag: 'BEHIND THE SCENES',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhnXkIRhgnCEJ9yGc80bXYMmRN4Te0ZTnKSQR7DJ6QHYC1XT0_XrdvyDKiEj6ERb-OjgW1wXI0F1iqk8ilKmwGJuVxoOatHpYbJAU9IqUPemaCi-bsgwWoABJCJ7O4sc8DMqf25FmnLSfU9CC1ozYIEFRdxtUMb4tP48nNZxh6lv45aicSNXLNjJvJ_s22IdbFmfpZQbTPHMA8IJ1YV8x4Z5nSNEzcRQSQoW9AcWXToDSRbO-Zq4DuIIoFykc_nCaqgbmM-ZJa5A',
    caption: 'Sacred Moments — Spiritual Journey',
    tag: 'SPIRITUALITY',
  },
]

export default async function VideoExperiencePage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "videoExperience"][0]`)

  const heroBg = img(data?.hero?.backgroundImage, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCgxN0mO3GZlR-nqQ2cRNIE_TJzU9A_p-YRG4DWrrYeOi3VSiB2X2CKNmerDwBWJ0oozVb91w1NDmz4Edvrkn4K7e2911zIlkNEYckFGzMZkSXix8qwYhmnARZ6ctYHBievgw1g531h50l2MNMHv6u5Qz7vb_nXM0peIEkwoqXoa0f5tnCMuKr6-8o8j4vSmMZRsZ7ACAcw89xrLjtaoPtaOabFPcDaioUziadNOwW63DPGI_m_8OIDX5Bo96uOI8X9uPi8VZCUw')
  const heroEyebrow = data?.hero?.eyebrow ?? 'FEATURED PREMIERE'
  const heroHeadline = data?.hero?.headline ?? 'A Cinematic Journey Unfolds'

  const featTitle = data?.featuredVideo?.title ?? 'The Silent Loom — Official Clip'
  const featMeta = data?.featuredVideo?.duration ? `${data.featuredVideo.duration} MIN` : '2:58'
  const featDesc = [data?.featuredVideo?.genre, data?.featuredVideo?.year].filter(Boolean).join(' · ') || '2024 · DRAMA · CINEMA'
  const featThumb = img(data?.featuredVideo?.thumbnail, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzaaae3YVJBBABP-1Y95zZLOSfvXZuL9Q8O84lwauyVSbzPSKxrXRxv5rLfRQ7jDtA9Okpch2gUEkmXDMobqzK0Adlj3u-J8QQI9z_zukKYUsMtplxQaEiKMa1Y87n1g4J2UhDPohoptyAc6zFOandCm4prRe1SYUhJoG9I-qVTeFD8xAh2JeOkR8wEcMheZ5le4mWQ_gNjosOuuQo-71pFNsLMP44j0VL_VjJvFBlWPTyQMpGqTTSQLhL4YF5g11ohfDIycGKdQ')
  const featYoutubeUrl: string | null = data?.featuredVideo?.youtubeUrl ?? null

  const campaignImg = img(data?.campaigns?.[0]?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHfGrVkMNaq4n3sWkR0Ad9HRXJ4-TunP-cgBa-nhE117nAxbwsoVwFdK0_Xhnfn-rTNgyEyUS_DXTB4bj9uvVDCsyje9LnpMjjkXlrEDuE-scHH-2NQV75fcSiWN2FeuVE_Tz8n-nL9B-iEJ7Wqt7UmGasQaQtjha_ff4khyPG46J9TCfr7V--BT6Ymw1NBLnltlyv-k52zKR0Hmi7XSGgv3tttaoiURmHATtmIbsqeEVcbwhB7PGR5jx3pf7e4FWEpO0wyMCOlw')
  const campaignTitle = data?.campaigns?.[0]?.title ?? 'Silk & Stone'
  const campaignSeason = data?.campaigns?.[0]?.season ?? "Spring '24"
  const campaignDesc = data?.campaigns?.[0]?.description ?? 'A campaign that speaks to the intersection of heritage and modernity — draped in silk, grounded in stone, and alive with the quiet power of intention.'
  const campaignUrl: string | null = data?.campaigns?.[0]?.videoUrl ?? null

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const btsImages = data?.btsImages?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.btsImages.map((b: any, i: number) => ({
        src: img(b.image, defaultBtsImages[i % defaultBtsImages.length].src),
        caption: b.caption ?? defaultBtsImages[i % defaultBtsImages.length].caption,
        tag: b.tag ?? defaultBtsImages[i % defaultBtsImages.length].tag,
      }))
    : defaultBtsImages

  const interviewThumb = img(data?.interviewHighlight?.thumbnail, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwQg93XSuLqzqXJV_OMvqZJIwfpoLZIv2wQNGQ0ySM_3zzvrSCps4SVwbUEWpuyUlbUSunoENquKTVR72lUeySG4FyRb7mItWOAgIB-0ZWwaDHEHb8qNQwOseMH8RrAfr4jp5-9U7p0gVbeeJfpmZnh1qqY9HwSPX-50r0eOTQLGC_T31zNdAsfMzLJUoHv1cYB1IdgGeNRsZH_EmUFFH6XI6errVGIlqRNfnVyPXY4x1y4Mo9tA')
  const interviewTitle = data?.interviewHighlight?.title ?? 'On Cinematic Truth'
  const interviewSource = data?.interviewHighlight?.source ?? 'LONDON ARCHIVE · 2024'
  const interviewDesc = data?.interviewHighlight?.description ?? 'An extended conversation on the philosophy of performance, the weight of authenticity, and what it means to inhabit a character fully — recorded live at the London Archive, 2024.'
  const interviewDuration = data?.interviewHighlight?.duration ?? '42:17 MIN'
  const interviewUrl: string | null = data?.interviewHighlight?.youtubeUrl ?? null

  return (
    <main className="min-h-screen bg-matte-black">
      <PageHeader title="Video Experience" />

      {/* Featured Premiere — Fullscreen Dark Hero */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-matte-black/90 z-10" />
          <Image
            src={heroBg}
            alt="Featured premiere"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-6">
          <FadeIn delay={0.1}>
            <span className="font-label-caps text-[11px] text-champagne-gold tracking-[0.45em] block mb-6">
              {heroEyebrow}
            </span>
          </FadeIn>
          <FadeIn delay={0.25}>
            <h1 className="font-display-xl text-ivory-white text-4xl md:text-[64px] leading-tight mb-8 max-w-2xl mx-auto">
              {heroHeadline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.45}>
            <a
              href={featYoutubeUrl ?? '#'}
              target={featYoutubeUrl ? '_blank' : undefined}
              rel={featYoutubeUrl ? 'noopener noreferrer' : undefined}
              className="group relative w-20 h-20 mx-auto flex items-center justify-center rounded-full border-2 border-champagne-gold/70 hover:border-champagne-gold hover:bg-champagne-gold/10 transition-all duration-400"
              aria-label="Play featured video"
            >
              <span className="material-symbols-outlined text-champagne-gold text-4xl group-hover:scale-110 transition-transform" style={{ fontVariationSettings: '"FILL" 1' }}>
                play_arrow
              </span>
              <span className="absolute inset-0 rounded-full border border-champagne-gold/30 animate-ping" />
            </a>
          </FadeIn>
          <FadeIn delay={0.6}>
            <p className="font-label-caps text-[9px] text-ivory-white/40 tracking-widest mt-6">
              PLAY SHOWREEL — {featMeta}
            </p>
          </FadeIn>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-ivory-white/30">
          <div className="w-px h-14 bg-gradient-to-b from-champagne-gold/50 to-transparent" />
        </div>
      </section>

      {/* Film Clips — Luxury Video Player Mockup */}
      <section className="py-24 px-6 md:px-16 bg-matte-black">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-14">
            <span className="font-label-caps text-[10px] text-champagne-gold tracking-widest block mb-4">THE CRAFT</span>
            <h2 className="font-headline-lg text-ivory-white text-4xl md:text-[48px]">Film Clips</h2>
          </FadeIn>
          <FadeIn>
            <div className="relative w-full bg-black border border-white/10 editorial-shadow overflow-hidden group cursor-pointer">
              <div className="relative aspect-video">
                <Image
                  src={featThumb}
                  alt={featTitle}
                  fill
                  className="object-cover group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href={featYoutubeUrl ?? '#'}
                    target={featYoutubeUrl ? '_blank' : undefined}
                    rel={featYoutubeUrl ? 'noopener noreferrer' : undefined}
                    className="w-16 h-16 flex items-center justify-center rounded-full bg-champagne-gold/20 luxury-blur border border-champagne-gold/50 group-hover:bg-champagne-gold/30 transition-all duration-300"
                  >
                    <span className="material-symbols-outlined text-champagne-gold text-3xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                      play_arrow
                    </span>
                  </a>
                </div>
              </div>
              <div className="px-6 py-4 bg-black/90">
                <div className="flex items-center gap-4 mb-3">
                  <button className="text-champagne-gold hover:text-ivory-white transition-colors">
                    <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>play_arrow</span>
                  </button>
                  <button className="text-ivory-white/50 hover:text-ivory-white transition-colors">
                    <span className="material-symbols-outlined text-xl">skip_next</span>
                  </button>
                  <span className="font-label-caps text-[9px] text-champagne-gold tracking-widest">1:14</span>
                  <div className="flex-1 relative h-1 bg-white/20 rounded-full cursor-pointer">
                    <div className="absolute left-0 top-0 bottom-0 w-2/5 bg-champagne-gold rounded-full" />
                    <div className="absolute top-1/2 -translate-y-1/2 left-[40%] w-3 h-3 rounded-full bg-ivory-white shadow" />
                  </div>
                  <span className="font-label-caps text-[9px] text-ivory-white/40 tracking-widest">{featMeta}</span>
                  <button className="text-ivory-white/50 hover:text-ivory-white transition-colors">
                    <span className="material-symbols-outlined text-xl">volume_up</span>
                  </button>
                  <button className="text-ivory-white/50 hover:text-ivory-white transition-colors">
                    <span className="material-symbols-outlined text-xl">fullscreen</span>
                  </button>
                </div>
                <p className="font-headline-md text-ivory-white text-sm">{featTitle}</p>
                <p className="font-label-caps text-[9px] text-ivory-white/40 tracking-widest mt-1">{featDesc}</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Campaigns — Light Section */}
      <section className="py-24 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-14">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">BRAND CAMPAIGNS</span>
            <h2 className="font-headline-lg text-matte-black text-4xl md:text-[48px]">Campaigns</h2>
          </FadeIn>
          <FadeIn>
            <div className="group relative overflow-hidden editorial-shadow cursor-pointer bg-surface-container-lowest border border-outline-variant/20 hover:-translate-y-1 transition-transform duration-500">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[380px] overflow-hidden">
                  <Image
                    src={campaignImg}
                    alt={campaignTitle}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex flex-col justify-center p-10 md:p-14">
                  <span className="font-label-caps text-[9px] text-secondary tracking-widest block mb-4">SPRING CAMPAIGN</span>
                  <h3 className="font-headline-lg text-matte-black text-3xl md:text-4xl mb-4 leading-snug">
                    {campaignTitle}
                  </h3>
                  <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-6">{campaignSeason}</p>
                  <p className="font-body-md text-on-surface-variant text-sm leading-relaxed mb-8">
                    {campaignDesc}
                  </p>
                  <a
                    href={campaignUrl ?? '#'}
                    target={campaignUrl ? '_blank' : undefined}
                    rel={campaignUrl ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3 font-label-caps text-[10px] text-champagne-gold tracking-widest cursor-pointer group-hover:gap-5 transition-all"
                  >
                    WATCH CAMPAIGN FILM
                    <span className="material-symbols-outlined text-base">play_circle</span>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* BTS & Spirituality — Dark Section */}
      <section className="py-24 px-6 md:px-16 bg-matte-black">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-14">
            <span className="font-label-caps text-[10px] text-champagne-gold tracking-widest block mb-4">BEHIND THE LENS</span>
            <h2 className="font-headline-lg text-ivory-white text-4xl md:text-[48px]">
              BTS &amp; <em>Spirituality</em>
            </h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {btsImages.map((item: typeof defaultBtsImages[0]) => (
              <StaggerItem key={item.caption}>
                <div className="group relative overflow-hidden cursor-pointer">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute top-4 left-4 bg-matte-black/70 luxury-blur px-3 py-1.5">
                      <span className="font-label-caps text-[8px] text-champagne-gold tracking-widest">{item.tag}</span>
                    </div>
                  </div>
                  <div className="pt-4">
                    <p className="font-body-md text-ivory-white/70 text-sm group-hover:text-ivory-white transition-colors">{item.caption}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Featured Interview Card — Dark */}
      <section className="py-24 px-6 md:px-16 bg-matte-black border-t border-white/10">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-14">
            <span className="font-label-caps text-[10px] text-champagne-gold tracking-widest block mb-4">CONVERSATION</span>
            <h2 className="font-headline-md text-ivory-white text-3xl">Featured Interview</h2>
          </FadeIn>
          <FadeIn>
            <a
              href={interviewUrl ?? '#'}
              target={interviewUrl ? '_blank' : undefined}
              rel={interviewUrl ? 'noopener noreferrer' : undefined}
              className="group relative bg-white/5 border border-white/10 hover:border-champagne-gold/30 transition-all duration-500 p-8 md:p-12 editorial-shadow cursor-pointer overflow-hidden block"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-champagne-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col md:flex-row gap-10 items-start">
                <div className="flex-shrink-0">
                  <div className="w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-champagne-gold/40 cinematic-shadow">
                    <Image
                      src={interviewThumb}
                      alt={interviewTitle}
                      width={144}
                      height={144}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <span className="font-label-caps text-[9px] text-champagne-gold tracking-widest block mb-4">{interviewSource}</span>
                  <h3 className="font-headline-lg text-ivory-white text-3xl md:text-4xl mb-4 group-hover:text-champagne-gold transition-colors leading-snug">
                    {interviewTitle}
                  </h3>
                  <p className="font-body-md text-ivory-white/50 text-sm leading-relaxed mb-8 max-w-xl">
                    {interviewDesc}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full border border-champagne-gold/50 group-hover:bg-champagne-gold/10 transition-all duration-300">
                      <span className="material-symbols-outlined text-champagne-gold" style={{ fontVariationSettings: '"FILL" 1' }}>play_arrow</span>
                    </div>
                    <div>
                      <p className="font-label-caps text-[9px] text-champagne-gold tracking-widest">WATCH FULL INTERVIEW</p>
                      <p className="font-label-caps text-[8px] text-ivory-white/30 tracking-widest mt-0.5">{interviewDuration}</p>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
