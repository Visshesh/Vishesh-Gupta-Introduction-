'use client'

import { useEffect } from 'react'

/**
 * Adds .is-in to each .reveal element once its top edge has come within the viewport, including anything
 * jumped past by a menu link or a fast scroll. The hidden starting state only applies when scripts run and
 * the visitor allows motion (see globals.css), so content is never stranded invisible.
 */
export default function Reveal() {
  useEffect(() => {
    let pending = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    let frame = 0

    const check = () => {
      frame = 0
      const limit = window.innerHeight * 0.94
      // At the very bottom nothing can scroll further into view, so everything left is shown
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4

      pending = pending.filter(item => {
        if (atEnd || item.getBoundingClientRect().top < limit) {
          item.classList.add('is-in')

          return false
        }

        return true
      })

      if (pending.length === 0) stop()
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check)
    }

    const stop = () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    check()

    return () => {
      stop()
      window.cancelAnimationFrame(frame)
    }
  }, [])

  return null
}
