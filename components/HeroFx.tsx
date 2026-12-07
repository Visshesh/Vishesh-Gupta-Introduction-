'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useSpring } from 'motion/react'
import { LOADED_EVENT } from './Loader'

type Props = {
  portrait: { src: string; width: number; height: number }
  first: string
  last: string
}

// The pointer effects run only with a mouse or trackpad, on the wide composition, without reduced motion
const QUERY = '(hover: hover) and (pointer: fine) and (min-width: 1024px) and (min-aspect-ratio: 5/4)'
const REDUCED = '(prefers-reduced-motion: reduce)'

// The spotlight opens once the hero's intro has settled (about 2.3s after it starts playing)
const READY_AT_MS = 2400
const RADIUS = 150

// Quick but soft, so the light glides with the pointer; the depth layers trail slowly behind it
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }

/**
 * The hero's pointer layer, modelled on an ink spotlight: inside a circle that follows the pointer the
 * outlined name is printed solid in mint and the portrait turns to an ink-and-mint duotone. The name and
 * portrait also drift apart a little for depth. The site-wide Cursor draws the pointer itself.
 */
export default function HeroFx({ portrait, first, last }: Props) {
  const anchorRef = useRef<HTMLSpanElement>(null)
  const [enabled, setEnabled] = useState(false)
  const openRef = useRef(false)

  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const radius = useMotionValue(0)
  const centreX = useSpring(spotX, SPOT_SPRING)
  const centreY = useSpring(spotY, SPOT_SPRING)
  const depthX = useSpring(0, DEPTH_SPRING)
  const depthY = useSpring(0, DEPTH_SPRING)

  // The hero's intro timeline is paused in CSS until the loading screen has lifted and the hero is in view
  const [liveAt, setLiveAt] = useState<number | null>(null)

  useEffect(() => {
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

  // Writes the springs into CSS variables on the stage; the layers read them without re-rendering
  useEffect(() => {
    const stage = anchorRef.current?.parentElement

    if (!stage) return

    const write = (name: string, unit: string) => (value: number) => stage.style.setProperty(name, `${value}${unit}`)
    const stops = [
      centreX.on('change', write('--sx', 'px')),
      centreY.on('change', write('--sy', 'px')),
      radius.on('change', write('--sr', 'px')),
      depthX.on('change', write('--px', '')),
      depthY.on('change', write('--py', ''))
    ]

    return () => stops.forEach(stop => stop())
  }, [centreX, centreY, radius, depthX, depthY])

  useEffect(() => {
    const stage = anchorRef.current?.parentElement

    if (!stage || !enabled) return

    stage.classList.add('has-fx')

    const handleMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top

      depthX.set((x / rect.width) * 2 - 1)
      depthY.set((y / rect.height) * 2 - 1)

      if (!openRef.current) {
        openRef.current = true

        // Fully closed, it is placed under the pointer first so it opens there instead of gliding over
        if (radius.get() < 1) {
          centreX.jump(x)
          centreY.jump(y)
        }

        animate(radius, RADIUS, { duration: 0.6, ease: [0.16, 1, 0.3, 1] })
      }

      spotX.set(x)
      spotY.set(y)
    }

    const handleLeave = () => {
      openRef.current = false
      depthX.set(0)
      depthY.set(0)
      animate(radius, 0, { duration: 0.45, ease: [0.16, 1, 0.3, 1] })
    }

    stage.addEventListener('pointermove', handleMove, { passive: true })
    stage.addEventListener('pointerleave', handleLeave)

    return () => {
      stage.classList.remove('has-fx')
      stage.removeEventListener('pointermove', handleMove)
      stage.removeEventListener('pointerleave', handleLeave)
      radius.jump(0)
      depthX.jump(0)
      depthY.jump(0)
      openRef.current = false
    }
  }, [enabled, centreX, centreY, depthX, depthY, radius, spotX, spotY])

  return (
    <>
      <span ref={anchorRef} hidden />
      {enabled && (
        <>
          <div aria-hidden className='hero-glow' />

          <div aria-hidden className='hero-layer hero-layer--name'>
            <p className='hero-name is-twin'>
              <span className='hero-word hero-first'>
                <span>{first}</span>
              </span>
              <span className='hero-word hero-last'>
                <span>{last}</span>
              </span>
            </p>
          </div>

          <div aria-hidden className='hero-layer hero-layer--portrait'>
            <div className='hero-figure is-twin'>
              <img
                className='hero-portrait'
                src={portrait.src}
                alt=''
                width={portrait.width}
                height={portrait.height}
                decoding='async'
              />
            </div>
          </div>
        </>
      )}
    </>
  )
}
