import Image from 'next/image'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Footer from '@/components/Footer'
import FadeIn, { StaggerContainer, StaggerItem } from '@/components/FadeIn'
import ConnectForm from './ConnectForm'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultCategories = [
  {
    icon: 'movie',
    title: 'Film & Creative',
    description: 'Collaboration inquiries for film, web series, short films, and creative projects.',
    email: 'creative@chitrashukla.com',
  },
  {
    icon: 'newspaper',
    title: 'Media & Press',
    description: 'Interview requests, feature articles, and press kit requirements.',
    email: 'press@chitrashukla.com',
  },
  {
    icon: 'handshake',
    title: 'Brand Partners',
    description: 'Brand endorsements, campaigns, and commercial collaboration opportunities.',
    email: 'brands@chitrashukla.com',
  },
  {
    icon: 'manage_accounts',
    title: 'Management',
    description: 'Official representation and management inquiries for engagements and appearances.',
    email: 'management@chitrashukla.com',
  },
]

const dockLinks = [
  { icon: 'home', href: '/', label: 'Home' },
  { icon: 'movie', href: '/cinema', label: 'Cinema' },
  { icon: 'person', href: '/my-journey', label: 'Journey' },
  { icon: 'mail', href: '/connect', label: 'Connect' },
]

export default async function ConnectPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "connectPage"][0]`)

  const heroImg = img(data?.hero?.image, 'https://lh3.googleusercontent.com/aida-public/AB6AXuADhv6hN0H0ems-j4ia8jpq-t8cBgQdyTRmsdS4XhYbdHugLoQpXKB9_bFtEy-5Gc7C95UO4Ghb3rmhqo1JIjcDeQfZ3QZsG-0fTQyNNfYv1vEbCMmdTiUUwSDx2lF6Vg0T8V0nUb9Suam_iiz8-O9edUoxAZDOxKXJ0cbWPUGmtvbHi8PPzZD9fzWa48pqVwdsUzj8EF1uwYit4DxrBfyos8aFMj8wCm1ihYgCvQf8ZXAgZZRs3iahC0k8hNLBPxo5YiM_lcYgrg')
  const parallaxImg = img(data?.parallaxImage, 'https://lh3.googleusercontent.com/aida-public/AB6AXuADhv6hN0H0ems-j4ia8jpq-t8cBgQdyTRmsdS4XhYbdHugLoQpXKB9_bFtEy-5Gc7C95UO4Ghb3rmhqo1JIjcDeQfZ3QZsG-0fTQyNNfYv1vEbCMmdTiUUwSDx2lF6Vg0T8V0nUb9Suam_iiz8-O9edUoxAZDOxKXJ0cbWPUGmtvbHi8PPzZD9fzWa48pqVwdsUzj8EF1uwYit4DxrBfyos8aFMj8wCm1ihYgCvQf8ZXAgZZRs3iahC0k8hNLBPxo5YiM_lcYgrg')
  const formHeadline = data?.formHeadline ?? 'Begin the\nConversation'
  const formSubheadline = data?.formSubheadline ?? 'Every meaningful venture begins with a single, honest conversation. Whether you seek to create, collaborate, or simply connect — the door is open.'
  const contactEmail = data?.contactEmail ?? 'connect@chitrashukla.com'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const categories = data?.contactCategories?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.contactCategories.map((c: any) => ({
        icon: c.icon ?? 'mail',
        title: c.title ?? '',
        description: c.description ?? '',
        email: c.email ?? contactEmail,
      }))
    : defaultCategories

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="Connect" />

      {/* Hero */}
      <section className="relative h-[85vh] w-full flex flex-col justify-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-matte-black/80 via-matte-black/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent z-10" />
          <Image
            src={heroImg}
            alt="Connect hero"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 px-6 md:px-16 max-w-3xl">
          <FadeIn delay={0.1}>
            <span className="font-label-caps text-[11px] text-champagne-gold tracking-[0.45em] block mb-6">
              CONTACT
            </span>
          </FadeIn>
          <FadeIn delay={0.25}>
            <h1 className="font-display-xl text-ivory-white text-5xl md:text-[68px] leading-tight mb-6">
              Collaborations
            </h1>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p className="font-body-md text-ivory-white/60 text-lg italic leading-relaxed max-w-xl">
              {formSubheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          <FadeIn className="mb-16 text-center">
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-4">HOW CAN WE HELP</span>
            <h2 className="font-headline-md text-matte-black text-3xl">Areas of Collaboration</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat: typeof defaultCategories[0]) => (
              <StaggerItem key={cat.title}>
                <div className="group p-8 bg-surface-container-lowest border border-outline-variant/30 hover:border-champagne-gold/50 hover:-translate-y-1 transition-all duration-400 editorial-shadow cursor-pointer">
                  <div className="w-12 h-12 flex items-center justify-center bg-champagne-gold/10 rounded-full mb-6">
                    <span className="material-symbols-outlined text-champagne-gold">{cat.icon}</span>
                  </div>
                  <h3 className="font-headline-md text-lg text-matte-black mb-3 group-hover:text-champagne-gold transition-colors">
                    {cat.title}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed mb-6">
                    {cat.description}
                  </p>
                  <a
                    href={`mailto:${cat.email}`}
                    className="font-label-caps text-[9px] text-champagne-gold tracking-widest hover:underline inline-flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-sm">mail</span>
                    {cat.email}
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <FadeIn>
              <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-6">REACH OUT</span>
              <h2 className="font-headline-lg text-matte-black text-4xl md:text-[48px] leading-tight mb-10">
                {formHeadline.split('\n').map((line: string, i: number) => (
                  <span key={i}>{line}{i < formHeadline.split('\n').length - 1 && <br />}</span>
                ))}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-champagne-gold/10 rounded-full flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-champagne-gold text-sm">location_on</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-1">LOCATION</p>
                    <p className="font-body-md text-matte-black">Mumbai, Maharashtra, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-champagne-gold/10 rounded-full flex-shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-champagne-gold text-sm">mail</span>
                  </div>
                  <div>
                    <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-1">OFFICIAL EMAIL</p>
                    <a href={`mailto:${contactEmail}`} className="font-body-md text-matte-black hover:text-champagne-gold transition-colors">
                      {contactEmail}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-10 border-t border-outline-variant/30">
                <p className="font-label-caps text-[9px] text-on-surface-variant tracking-widest mb-4">RESPONSE TIME</p>
                <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                  All inquiries are reviewed personally and receive a thoughtful response within 3–5 business days.
                </p>
              </div>
            </FadeIn>

            {/* Right — Form (client component) */}
            <FadeIn delay={0.2}>
              <ConnectForm contactEmail={contactEmail} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Parallax Image Break */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-matte-black/60 z-10" />
          <Image
            src={parallaxImg}
            alt="Timeless vision"
            fill
            className="object-cover"
          />
        </div>
        <FadeIn>
          <p className="relative z-10 font-display-xl text-ivory-white text-4xl md:text-6xl italic text-center px-6 drop-shadow-2xl">
            Timeless Vision.
          </p>
        </FadeIn>
      </section>

      {/* Footer with Floating Dock */}
      <div className="relative">
        <Footer />
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
          <div className="flex items-center gap-2 bg-matte-black/90 luxury-blur border border-white/10 px-4 py-3 rounded-full editorial-shadow">
            {dockLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-label={link.label}
                className="group w-10 h-10 flex items-center justify-center rounded-full hover:bg-champagne-gold/20 transition-all duration-300"
              >
                <span className="material-symbols-outlined text-ivory-white/60 group-hover:text-champagne-gold transition-colors text-xl">
                  {link.icon}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
