import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-matte-black text-ivory-white py-24 px-6 md:px-16">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
          <div className="max-w-xs">
            <h2 className="font-headline-md text-3xl mb-8">Chitra Shukla</h2>
            <p className="font-body-md text-ivory-white/40 text-sm leading-relaxed">
              Redefining cinematic presence through the lens of purpose and humanitarian excellence.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <div>
              <span className="font-label-caps text-[10px] text-champagne-gold block mb-6 tracking-widest">
                EXPLORE
              </span>
              <ul className="space-y-3 font-body-md text-sm text-ivory-white/60">
                <li><Link className="hover:text-ivory-white transition-colors" href="/cinema">Filmography</Link></li>
                <li><Link className="hover:text-ivory-white transition-colors" href="/service-spirituality">Spirituality</Link></li>
                <li><Link className="hover:text-ivory-white transition-colors" href="/media-press">Press Kit</Link></li>
                <li><Link className="hover:text-ivory-white transition-colors" href="/gallery">Gallery</Link></li>
              </ul>
            </div>
            <div>
              <span className="font-label-caps text-[10px] text-champagne-gold block mb-6 tracking-widest">
                OFFICE
              </span>
              <ul className="space-y-3 font-body-md text-sm text-ivory-white/60">
                <li><Link className="hover:text-ivory-white transition-colors" href="/connect">Management</Link></li>
                <li><Link className="hover:text-ivory-white transition-colors" href="/connect">Media Inquiries</Link></li>
                <li><Link className="hover:text-ivory-white transition-colors" href="/connect">Philanthropy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-label-caps text-[9px] text-ivory-white/30 tracking-widest uppercase">
            © 2024 Chitra Shukla. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="font-label-caps text-[9px] text-ivory-white/40 hover:text-champagne-gold transition-colors tracking-widest">INSTAGRAM</a>
            <a href="#" className="font-label-caps text-[9px] text-ivory-white/40 hover:text-champagne-gold transition-colors tracking-widest">YOUTUBE</a>
            <a href="#" className="font-label-caps text-[9px] text-ivory-white/40 hover:text-champagne-gold transition-colors tracking-widest">IMDB</a>
          </div>
          <p className="font-label-caps text-[9px] text-ivory-white/30 tracking-widest uppercase">
            Designed for Excellence
          </p>
        </div>
      </div>
    </footer>
  )
}
