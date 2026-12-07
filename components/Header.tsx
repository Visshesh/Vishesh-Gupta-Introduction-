'use client'

import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '@/lib/content'
import { TechIcon } from './TechIcon'

const LINKS = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' }
]

function NavLinks({ active, onPick }: { active: string; onPick?: () => void }) {
  return (
    <ul className='nav-list'>
      {LINKS.map(link => (
        <li key={link.href}>
          <a
            href={link.href}
            className='nav-link'
            aria-current={active === link.href ? 'location' : undefined}
            onClick={onPick}
          >
            {/* The label rolls up on hover to reveal a fresh copy of itself from below */}
            <span className='roll'>
              <span>{link.label}</span>
              <span aria-hidden>{link.label}</span>
            </span>
          </a>
        </li>
      ))}
      <li>
        <a href={PROFILE.github} className='nav-link nav-gh' target='_blank' rel='noreferrer' onClick={onPick}>
          <TechIcon name='GitHub' icon='github' size={16} />
          <span className='roll'>
            <span>GitHub</span>
            <span aria-hidden>GitHub</span>
          </span>
        </a>
      </li>
    </ul>
  )
}

export default function Header() {
  const [active, setActive] = useState('')
  const menuRef = useRef<HTMLDetailsElement>(null)

  // Marks the section currently in view, so the menu shows where the reader is
  useEffect(() => {
    const sections = LINKS.map(link => document.querySelector(link.href)).filter(Boolean) as Element[]
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    sections.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  // The mobile menu closes on Escape and when anything outside it is tapped
  useEffect(() => {
    const menu = menuRef.current

    if (!menu) return

    const close = (event: Event) => {
      if (!menu.open) return
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return
      if (event.type === 'pointerdown' && menu.contains(event.target as Node)) return

      menu.open = false
      if (event instanceof KeyboardEvent) menu.querySelector('summary')?.focus()
    }

    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)

    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [])

  // Closes after the link has done its jump: hiding the link first can cancel the scroll in some browsers
  const closeMenu = () => {
    window.setTimeout(() => {
      if (menuRef.current) menuRef.current.open = false
    }, 0)
  }

  return (
    <header className='site-header'>
      <div className='wrap header-row'>
        <a href='#top' className='brand' aria-label='Vishesh Gupta, back to top'>
          <span className='brand-mark' aria-hidden>
            VG
          </span>
          <span className='brand-name'>Vishesh Gupta</span>
        </a>

        <nav aria-label='Main' className='nav-desktop'>
          <NavLinks active={active} />
        </nav>

        {/* A native disclosure, so the menu opens even before (or without) JavaScript */}
        <details ref={menuRef} className='nav-mobile'>
          <summary>
            <span className='menu-label'>Menu</span>
            <span aria-hidden className='menu-icon'>
              <span />
              <span />
            </span>
          </summary>
          <nav aria-label='Main' className='nav-mobile-panel'>
            <NavLinks active={active} onPick={closeMenu} />
          </nav>
        </details>
      </div>
    </header>
  )
}
