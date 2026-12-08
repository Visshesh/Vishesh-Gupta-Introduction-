'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { LOADED_EVENT } from './Loader'
import type { Portrait } from './HeroSpotlight'

type Props = {
  portrait: Portrait
  first: string
  last: string
}

// The pointer effects run only with a mouse or trackpad, on the wide composition, without reduced motion
const QUERY = '(hover: hover) and (pointer: fine) and (min-width: 1024px) and (min-aspect-ratio: 5/4)'
const REDUCED = '(prefers-reduced-motion: reduce)'

// The spotlight opens once the hero's intro has settled (about 2.3s after it starts playing)
const READY_AT_MS = 2400

// The spotlight and its animation library are a separate download that only desktops ever fetch
const loadSpotlight = () => import('./HeroSpotlight')
const HeroSpotlight = dynamic(loadSpotlight, { ssr: false })

/**
 * Starts the hero's intro once the loading screen has lifted and the hero is in view, then (on a desktop with a mouse)
 * switches on the pointer spotlight after the intro has played.
 */
export default function HeroFx({ portrait, first, last }: Props) {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const [stage, setStage] = useState<HTMLElement | null>(null)
  const [enabled, setEnabled] = useState(false)

  // The hero's intro timeline is paused in CSS until the loading screen has lifted and the hero is in view
  const [liveAt, setLiveAt] = useState<number | null>(null)

  useEffect(() => {
    setStage(anchorRef.current?.parentElement ?? null)

    const section = anchorRef.current?.closest('.hero')

    if (!section) return

    let visible = false
    let started = false

    const start = () => {
      if (started || !visible || document.documentElement.classList.contains('is-loading')) return
      started = true
      section.classList.add('is-live')
      setLiveAt(performance.now())
      observer.disconnect()
      window.removeEventListener(LOADED_EVENT, start)
    }

    const observer = new IntersectionObserver(
      entries => {
        visible = entries.some(entry => entry.isIntersecting)
        start()
      },
      { threshold: 0.2 }
    )

    observer.observe(section)
    window.addEventListener(LOADED_EVENT, start)

    return () => {
      observer.disconnect()
      window.removeEventListener(LOADED_EVENT, start)
    }
  }, [])

  // Turns the effects on once that intro has played, and off again if the device or the motion setting changes
  useEffect(() => {
    if (liveAt === null) return

    const fine = window.matchMedia(QUERY)
    const reduced = window.matchMedia(REDUCED)
    let timer = 0

    const update = () => {
      window.clearTimeout(timer)

      if (!fine.matches || reduced.matches) {
        setEnabled(false)

        return
      }

      // Fetched while the intro plays, so it is ready by the time it opens
      void loadSpotlight()
      timer = window.setTimeout(() => setEnabled(true), Math.max(0, liveAt + READY_AT_MS - performance.now()))
    }

    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)

    return () => {
      window.clearTimeout(timer)
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [liveAt])

  return (
    <>
      <span ref={anchorRef} hidden />
      {enabled && stage && <HeroSpotlight stage={stage} portrait={portrait} first={first} last={last} />}
    </>
  )
}
