'use client'

import { useEffect, useState } from 'react'
import { PROFILE } from '@/lib/content'

// The name fills from outline to solid, then the screen lifts away to the landing page
const LEAVE_AT_MS = 2150
const EXIT_MS = 700

export const LOADED_EVENT = 'vg:loaded'

function Words() {
  return (
    <>
      <span className='loader-w1'>{PROFILE.first}</span>
      <span className='loader-w2'>{PROFILE.last}</span>
    </>
  )
}

/**
 * The loading screen. It only shows when the inline head script has marked the page with .is-loading
 * (scripts on, motion allowed, no link to a section). Any key, click, tap or scroll skips straight to the exit.
 */
export default function Loader() {
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'done'>('idle')

  useEffect(() => {
    const root = document.documentElement

    if (!root.classList.contains('is-loading')) {
      setPhase('done')
      window.dispatchEvent(new Event(LOADED_EVENT))

      return
    }

    let leaveTimer = 0
    let doneTimer = 0
    let left = false

    const finish = () => {
      root.classList.remove('is-loading')
      setPhase('done')
      window.dispatchEvent(new Event(LOADED_EVENT))
    }

    const leave = () => {
      if (left) return
      left = true
      window.clearTimeout(leaveTimer)
      setPhase('leaving')
      doneTimer = window.setTimeout(finish, EXIT_MS)
    }

    // Timed from the first paint (noted by the head script), so a slow phone still sees the whole animation
    const paintedAt = (window as Window & { __vgPaint?: number }).__vgPaint
    const elapsed = paintedAt === undefined ? 0 : performance.now() - paintedAt
    leaveTimer = window.setTimeout(leave, Math.max(0, LEAVE_AT_MS - elapsed))

    const skip = (event: Event) => {
      if (event instanceof KeyboardEvent && ['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return
      leave()
    }
    const events = ['keydown', 'pointerdown', 'wheel', 'touchstart'] as const

    events.forEach(type => window.addEventListener(type, skip, { passive: true }))

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      events.forEach(type => window.removeEventListener(type, skip))
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div aria-hidden className={`loader${phase === 'leaving' ? ' is-leaving' : ''}`}>
      <p className='loader-kicker label'>
        {PROFILE.roles.map((role, index) => (
          <span key={role}>
            {index > 0 && <span className='loader-slash'>{' / '}</span>}
            {role}
          </span>
        ))}
      </p>

      <div className='loader-stage'>
        <div className='loader-name'>
          <p className='loader-layer loader-outline'>
            <Words />
          </p>
          <p className='loader-layer loader-solid'>
            <Words />
          </p>
          <span className='loader-dot' />
        </div>
      </div>

      <div className='loader-foot label'>
        <span>Portfolio {'//'} 2026</span>
        <span className='loader-status'>Loading</span>
      </div>
    </div>
  )
}
