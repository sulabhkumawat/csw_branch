import Image from 'next/image'
import PageHeader from '@/components/PageHeader'
import Footer from '@/components/Footer'
import FadeIn from '@/components/FadeIn'
import { client, urlFor } from '@/lib/sanity'

export const revalidate = 60

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function img(source: any, fallback: string): string {
  return source?.asset?._ref ? urlFor(source).url() : fallback
}

const defaultCategories = ['ALL WORKS', 'CINEMA', 'TRADITIONAL', 'EDITORIAL', 'SPIRITUAL', 'PERSONAL', 'TRAVEL']

const defaultGallery = [
  { title: 'The Silent Loom', category: 'CINEMA & NARRATIVE', col: 'col-span-12 md:col-span-7', aspect: 'aspect-[3/4]', mt: '', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVsPUalpAfAx1RwNaLF6APDU7baSN1fE-R4NEia7-nIAepMnsUrIOS0P7r_PK8o2L5Of0AKqf5CiJvaBj3eJn63YzNk4XIipbZzUGq6nyQdCoSOn9IGBV_KR8VURpVB-FOZY35sJWhURzTXlOm09FnOB10V4tC4oDCD81xQDY9TOSPPQReeQ8nYSPlbOPKHzyYcWYuVXMZy-Nkxvg3Lj_M3DwG5EgMXVlCJqovWjrilm6o7uhN2OG6ASTMsCqROifItZHFRFXMIQ' },
  { title: 'Divinity in Dust', category: 'SPIRITUAL SERIES', col: 'col-span-12 md:col-span-5', aspect: 'aspect-[3/4]', mt: 'md:mt-48', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrnwUOrwXlKKFo8QTySVV0LppzPMBpAweKaeR1sPA5bfqaIG760QgdgUVTqm_w3esdGug-EJysyQByjXJTPgMGAhEIkT9jugLu6o9JrSfMuL_iaJRmbZtVh2lFJbA6jL5ROpzYjtSwlhOm_SMIiAqLEYhFHJserCeVhDkvk8gzrh8TWdlHLcQ3ctPVNLBFh2Yqq8CvLwppz4fTH0rThXCuTZaJ1jYUC-hx8YQJWVy82DpZAKHNM2KujpJZnzb1am0dw2EuO1Keqg' },
  { title: 'Echoes of the Void', category: 'EDITORIAL TRAVEL', col: 'col-span-12', aspect: 'aspect-[21/9]', mt: '', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBaLY4lGbGrh0UFsJFJGV8V-j7Miz7TUe6kKUq0MVRHcEpGFMhZ50KcrPHC9-zImmdQrt1-skbAbCXTDh3ktQXfKkA0TPkvgNrIe5kNd78fgi-ny0Vyy1IRopHkfdqdPBFJsZli0-05_usCTsjG6-muf8DopFra_ucArYoCir2QB8V7iCsNYeYAtesM8wDAR4jQ8HKMNcs65x9PbNuB9o3aJDu4isGYGL2NvqzKdBD3aTu_mdsLCAvWGb8dF7d9_AGn95Qkl9QjUQ' },
  { title: 'Weightless Legacy', category: 'TRADITIONAL ROOTS', col: 'col-span-12 md:col-span-6', aspect: 'aspect-square', mt: '', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWTZmC1IGyLzqrjZMHgZRZrMsAAaJsgqdKN-_vWe_aSs4TfgT1n3FK7kHTP8W1yzWkTQ6ozAI9v9c-TcZAplhfFnMJQoohprn5Dc8TSBractLQiOquNj_8xGRkQWCFgWeeyMjcbOwKdoQjW3WmA9fbB1GI380dtnTReX5M7kg73icbqcL-hEnbUtvJRMraWX-K8o4g57mT4Y86LOPC-C-GiOJVzouLMN23bIKJlYtVxU23UzYiI1L6RuFsHjZ_jWIShOknSv8YIw' },
  { title: 'The Craft of Memory', category: 'PERSONAL ARCHIVE', col: 'col-span-12 md:col-span-6', aspect: 'aspect-[3/4]', mt: '', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgFWD2lI98ooIiPLaDuSEkS2tpbfgr9EN6frD5iJC-Mo1sOm8rh3nldF-C4wIHOAR7gY-EWulfExo3pYLfUDQ3B6x8ZEuWL1vP-DqeciEvnp9huqaNe6biHTYp6bS8xXzCBeWZZ8BIF8J5iAVa9Ij5FJPU5Pvm45Pz9DtKv05TxGu_bJPRBKUcAWH73r9Nq_VFBDQdqUgF1OJucTN8QdWEO4aJczeoFcEFQBVCiDvFqxKYP65OGc2Vm5zej2DK7dZRdVu-pusGxA' },
]

type GalleryItem = { title: string; category: string; col: string; aspect: string; mt: string; image: string }

function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <div className={`${item.col} ${item.mt}`}>
      <FadeIn>
        <div className={`relative overflow-hidden group cursor-pointer ${item.aspect} bg-surface-container editorial-shadow`}>
          <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <p className="font-label-caps text-[10px] text-champagne-gold tracking-widest mb-2">{item.category}</p>
            <h3 className="font-headline-md text-ivory-white text-xl">{item.title}</h3>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}

export default async function GalleryPage() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = await client.fetch(`*[_type == "galleryPage"][0]`)

  const categories: string[] = data?.categories?.length > 0 ? data.categories : defaultCategories

  const heroEyebrow = data?.hero?.eyebrow ?? 'A CURATED CHRONICLE'
  const heroHeadline = data?.hero?.headline ?? 'Visual Narrative'

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sanityImages: GalleryItem[] = data?.images?.length > 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ? data.images.map((item: any, i: number) => {
        const sizes: Record<string, string> = {
          small: 'col-span-12 md:col-span-4',
          medium: 'col-span-12 md:col-span-6',
          large: 'col-span-12 md:col-span-8',
          wide: 'col-span-12',
          tall: 'col-span-12 md:col-span-5',
        }
        const aspects: Record<string, string> = {
          small: 'aspect-square',
          medium: 'aspect-[4/3]',
          large: 'aspect-[16/9]',
          wide: 'aspect-[21/9]',
          tall: 'aspect-[3/4]',
        }
        const size = item.size ?? 'medium'
        return {
          title: item.alt ?? item.caption ?? `Image ${i + 1}`,
          category: item.category ?? '',
          col: sizes[size] ?? sizes.medium,
          aspect: aspects[size] ?? aspects.medium,
          mt: '',
          image: img(item.image, defaultGallery[i % defaultGallery.length].image),
        }
      })
    : defaultGallery

  const row1 = sanityImages.slice(0, 2)
  const row2 = sanityImages.slice(2, 3)
  const row3 = sanityImages.slice(3, 5)

  return (
    <main className="bg-background min-h-screen">
      <PageHeader title="Gallery" />

      {/* Hero */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-matte-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-matte-black/90 z-10" />
          <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDG89HQCb-bSegv2Qc6ru3qwfRaH2yEAQcxTH4hSJlMzb8vlGkZEZOHlMJwAB-RxcGz9kdDFBpTDxlDKxEH3_MmRnCmBuBUjfi-jvAm7CbKPxWlj5nnkh9nYhF0gPAWorGgzFkSBTs8Oanvb7ANqmrX27Dh7yBz9YBF0X0G5LlMlo30Eo2Ab_gUgyy80TuiDhIzeZfQVug9d0BfuG4EVucIFlJWl6bglm-0TzFzdcho9sFES_svC8dgMt1MpiUzRYiub1_tVkl5Q" alt="Gallery hero" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl">
          <FadeIn delay={0.1}><span className="font-label-caps text-[11px] text-champagne-gold tracking-[0.45em] block mb-6">{heroEyebrow}</span></FadeIn>
          <FadeIn delay={0.25}><h1 className="font-display-xl text-ivory-white text-5xl md:text-[72px] leading-tight mb-8">{heroHeadline}</h1></FadeIn>
          <FadeIn delay={0.55}>
            <a href="#gallery" className="inline-block font-label-caps text-[11px] tracking-widest px-8 py-4 border border-champagne-gold text-champagne-gold hover:bg-champagne-gold hover:text-matte-black transition-all duration-300">
              BEGIN THE JOURNEY
            </a>
          </FadeIn>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-ivory-white/40">
          <p className="font-label-caps text-[9px] tracking-[0.25em]">SCROLL</p>
          <div className="w-px h-14 bg-gradient-to-b from-champagne-gold/60 to-transparent" />
        </div>
      </section>

      {/* Category Filter */}
      <div id="gallery" className="sticky top-[57px] z-30 bg-background/90 luxury-blur border-b border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="flex gap-0 overflow-x-auto no-scrollbar">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`font-label-caps text-[10px] tracking-widest whitespace-nowrap px-5 py-5 border-b-2 transition-all duration-300 ${
                  i === 0 ? 'border-champagne-gold text-champagne-gold' : 'border-transparent text-on-surface-variant hover:text-on-surface hover:border-outline-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-16 px-6 md:px-16 bg-background">
        <div className="max-w-[1280px] mx-auto">
          {row1.length > 0 && (
            <div className="grid grid-cols-12 gap-4 mb-4">
              {row1.map((item) => <GalleryCard key={item.title} item={item} />)}
            </div>
          )}
          {row2.length > 0 && (
            <div className="grid grid-cols-12 gap-4 mb-4">
              {row2.map((item) => <GalleryCard key={item.title} item={item} />)}
            </div>
          )}
          {row3.length > 0 && (
            <div className="grid grid-cols-12 gap-4">
              {row3.map((item) => <GalleryCard key={item.title} item={item} />)}
            </div>
          )}
        </div>
      </section>

      {/* Explore Further */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low border-t border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto text-center">
          <FadeIn>
            <span className="font-label-caps text-[10px] text-secondary tracking-widest block mb-6">THE ARCHIVE</span>
            <h2 className="font-headline-md text-matte-black text-3xl mb-6">Explore Further</h2>
            <p className="font-body-md text-on-surface-variant max-w-lg mx-auto mb-12 leading-relaxed">There are more chapters yet to be unveiled. Each photograph holds a conversation waiting to be heard.</p>
            <button className="inline-flex items-center gap-3 font-label-caps text-[11px] tracking-widest px-8 py-4 bg-matte-black text-ivory-white hover:bg-champagne-gold hover:text-matte-black transition-all duration-400">
              LOAD MORE WORKS <span className="material-symbols-outlined text-base">add</span>
            </button>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </main>
  )
}
