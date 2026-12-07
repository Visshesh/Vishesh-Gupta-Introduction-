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
  src: [
    { path: './fonts/playfair-display-latin.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/playfair-display-italic-latin.woff2', weight: '400 900', style: 'italic' }
  ],
  variable: '--font-display',
  display: 'swap'
})

export const metadata: Metadata = {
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

const LOADER_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('is-loading');setTimeout(function(){d.classList.remove('is-loading')},4500)})()`

export const viewport: Viewport = { themeColor: '#0b1426', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' className={`${inter.variable} ${mono.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks that scripts run, so reveals only hide content when they can also show it. It also turns on
            the loading screen, except under reduced motion or for a link to a section, and always lifts it
            within 4.5s even if the rest of the page's scripts never arrive. */}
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
