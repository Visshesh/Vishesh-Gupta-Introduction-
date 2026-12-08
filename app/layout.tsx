import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// The fonts are stored in app/fonts (latin subset, variable weights from Google Fonts, SIL Open Font
// License), so a build never depends on reaching Google
const inter = localFont({
  src: './fonts/inter-latin.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap'
})
const mono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '100 800',
  variable: '--font-mono',
  display: 'swap'
})
const display = localFont({
  src: './fonts/playfair-display-latin.woff2',
  weight: '400 900',
  variable: '--font-display',
  display: 'swap'
})
// The italic only appears below the first screen, so it is not preloaded: it loads when that text is first drawn
const displayItalic = localFont({
  src: './fonts/playfair-display-italic-latin.woff2',
  weight: '400 900',
  style: 'italic',
  variable: '--font-display-italic',
  display: 'swap',
  preload: false
})

export const metadata: Metadata = {
  // The site's public address, used to build full links for social previews
  metadataBase: new URL('https://vishesh-gupta-dev.vercel.app'),
  title: 'Vishesh Gupta — Applied AI, Full-stack Development, Cybersecurity',
  description:
    'Portfolio of Vishesh Gupta, Computer Science (Cyber Security) engineer at MS Ramaiah Institute of Technology: agentic AI systems, full-stack applications and security tooling.',
  authors: [{ name: 'Vishesh Gupta' }],
  openGraph: {
    title: 'Vishesh Gupta — Portfolio',
    description: 'Applied AI · Full-stack Development · Cybersecurity',
    images: ['/portrait-640.webp'],
    type: 'website'
  }
}

// Runs before the first paint. A reload always starts at the top of the page (the browser would otherwise restore the
// old scroll position or jump back to the section in the address bar), so it also replays the loading screen. A fresh
// link to a section still opens at that section.
const LOADER_SCRIPT = `(function(){var d=document.documentElement,h=history,l=location,p=performance;d.classList.add('js');try{if('scrollRestoration' in h)h.scrollRestoration='manual';var n=p.getEntriesByType&&p.getEntriesByType('navigation')[0];var re=n?n.type==='reload':p.navigation&&p.navigation.type===1;if(re&&l.hash)h.replaceState(h.state,'',l.pathname+l.search)}catch(e){}if(!l.hash)scrollTo(0,0);if(l.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('is-loading');var off=function(){d.classList.remove('is-loading')};setTimeout(off,9000);requestAnimationFrame(function(){window.__vgPaint=p.now();setTimeout(off,4500)})})()`

export const viewport: Viewport = { themeColor: '#0b1426', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' className={`${inter.variable} ${mono.variable} ${display.variable} ${displayItalic.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so reveals only hide content when they can also show it. It also turns on
            the loading screen, except under reduced motion or for a link to a section, and always lifts it
            within 4.5s of the first paint even if the rest of the page's scripts never arrive. */}
        <script dangerouslySetInnerHTML={{ __html: LOADER_SCRIPT }} />
      </head>
      <body>
        <a href='#main' className='skip-link'>
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
