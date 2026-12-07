import { PROFILE } from '@/lib/content'
import HeroFx from './HeroFx'
import HudClock from './HudClock'
import { InkButton } from './InkButton'

const PORTRAIT = {
  src: '/portrait.webp',
  alt: 'Vishesh Gupta smiling, wearing glasses, a navy two-piece suit, light blue shirt and a brown checked tie.',
  width: 945,
  height: 1204
}

/** The ink filters used by the hero: an organic edge for the ink pool, and the mint duotone for the spotlight. */
function HeroFilters() {
  return (
    <svg width='0' height='0' aria-hidden focusable='false' className='svg-defs'>
      <filter id='vg-duo' colorInterpolationFilters='sRGB'>
        <feColorMatrix
          type='matrix'
          values='0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0'
        />
        <feComponentTransfer>
          <feFuncR type='table' tableValues='0 0 0.48 0.9' />
          <feFuncG type='table' tableValues='0.12 0.49 0.94 0.99' />
          <feFuncB type='table' tableValues='0.18 0.65 1 1' />
        </feComponentTransfer>
      </filter>

      {/* Keeps only a thin band inside each letter's silhouette, so overlapping contours never draw lines */}
      <filter id='vg-outline'>
        <feMorphology in='SourceAlpha' operator='erode' radius='1.5' result='inside' />
        <feComposite in='SourceGraphic' in2='inside' operator='out' />
      </filter>
    </svg>
  )
}

/** A pool of ink with a ragged, turbulent edge. It spreads from its centre during the intro. */
function InkPool() {
  return (
    <svg className='hero-ink' viewBox='0 0 400 400' aria-hidden focusable='false'>
      <defs>
        <filter id='vg-ink-edge' x='-20%' y='-20%' width='140%' height='140%'>
          <feTurbulence type='fractalNoise' baseFrequency='0.014' numOctaves='3' seed='7' />
          <feDisplacementMap in='SourceGraphic' scale='70' />
        </filter>
        <radialGradient id='vg-ink-fill' cx='50%' cy='46%' r='55%'>
          <stop offset='0%' stopColor='#003a56' />
          <stop offset='55%' stopColor='#00283b' />
          <stop offset='100%' stopColor='#001d2b' />
        </radialGradient>
      </defs>
      <g filter='url(#vg-ink-edge)'>
        <circle cx='200' cy='200' r='150' fill='url(#vg-ink-fill)' />
        <circle cx='332' cy='92' r='14' fill='#002a3e' />
        <circle cx='70' cy='300' r='9' fill='#002a3e' />
        <circle cx='350' cy='300' r='6' fill='#002a3e' />
      </g>
      <circle cx='200' cy='200' r='150' fill='none' stroke='rgba(0,194,255,0.14)' strokeWidth='0.8' filter='url(#vg-ink-edge)' />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id='top' className='hero' aria-labelledby='hero-name'>
      <HeroFilters />

      <div className='hero-stage'>
        <div className='hero-meta'>
          <p>
            <span className='dot' aria-hidden /> Portfolio <span className='slash'>{'//'}</span> 2026
          </p>
          <p className='hero-meta-mid'>12.97° N · 77.59° E</p>
          <p>
            {PROFILE.location}
            <span className='hero-meta-time'>
              {' '}
              <span className='slash'>·</span> <HudClock />
            </span>
          </p>
        </div>

        <InkPool />

        <h1 id='hero-name' className='hero-name'>
          <span className='sr-only'>Vishesh Gupta</span>
          <span aria-hidden className='hero-word hero-first'>
            <span>{PROFILE.first}</span>
          </span>
          <span aria-hidden className='hero-word hero-last'>
            <span>{PROFILE.last}</span>
          </span>
        </h1>

        <figure className='hero-figure'>
          <img
            className='hero-portrait'
            src={PORTRAIT.src}
            alt={PORTRAIT.alt}
            width={PORTRAIT.width}
            height={PORTRAIT.height}
            fetchPriority='high'
            decoding='async'
          />
        </figure>

        <div className='hero-intro'>
          <p className='hero-roles'>
            {PROFILE.roles.map((role, index) => (
              <span key={role}>
                {index > 0 && (
                  <span aria-hidden className='hero-sep'>
                    ·
                  </span>
                )}
                {role}
              </span>
            ))}
          </p>
          <p className='hero-summary'>{PROFILE.summary}</p>
          <div className='hero-actions'>
            <InkButton href='#projects' label='Explore projects' icon='down' variant='solid' />
            <InkButton href={PROFILE.resume} label='Download resume' icon='download' download='Vishesh-Gupta-Resume.pdf' />
          </div>
        </div>

        <a href='#profile' className='hero-scroll' aria-label='Scroll to profile'>
          <span>Scroll</span>
          <span aria-hidden className='hero-scroll-line' />
        </a>

        <HeroFx portrait={PORTRAIT} first={PROFILE.first} last={PROFILE.last} />
      </div>
    </section>
  )
}
