'use client'

import { useEffect, useRef } from 'react'
import { animate, useMotionValue, useSpring } from 'motion/react'

export type Portrait = { src: string; srcSet: string; sizes: string; width: number; height: number }

type Props = {
  stage: HTMLElement
  portrait: Portrait
  first: string
  last: string
}

const RADIUS = 150

// Quick but soft, so the light glides with the pointer; the depth layers trail slowly behind it
const SPOT_SPRING = { stiffness: 380, damping: 36, mass: 0.6 }
const DEPTH_SPRING = { stiffness: 50, damping: 18, mass: 0.9 }

const VARS = ['--sx', '--sy', '--sr', '--px', '--py']

/**
 * The hero's pointer layer, modelled on an ink spotlight: inside a circle that follows the pointer the
 * outlined name is printed solid in aurora green and the portrait turns to an ink-and-green duotone. The name and
 * portrait also drift apart a little for depth. The site-wide Cursor draws the pointer itself.
 *
 * It is loaded on its own, only on desktops that can use it, so phones never download the animation library.
 */
export default function HeroSpotlight({ stage, portrait, first, last }: Props) {
  const openRef = useRef(false)

  const spotX = useMotionValue(0)
  const spotY = useMotionValue(0)
  const radius = useMotionValue(0)
  const centreX = useSpring(spotX, SPOT_SPRING)
  const centreY = useSpring(spotY, SPOT_SPRING)
  const depthX = useSpring(0, DEPTH_SPRING)
  const depthY = useSpring(0, DEPTH_SPRING)

  // Writes the springs into CSS variables on the stage; the layers read them without re-rendering
  useEffect(() => {
    const write = (name: string, unit: string) => (value: number) => stage.style.setProperty(name, `${value}${unit}`)
    const stops = [
      centreX.on('change', write('--sx', 'px')),
      centreY.on('change', write('--sy', 'px')),
      radius.on('change', write('--sr', 'px')),
      depthX.on('change', write('--px', '')),
      depthY.on('change', write('--py', ''))
    ]

    return () => {
      stops.forEach(stop => stop())
      VARS.forEach(name => stage.style.removeProperty(name))
    }
  }, [stage, centreX, centreY, radius, depthX, depthY])

  useEffect(() => {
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
  }, [stage, centreX, centreY, depthX, depthY, radius, spotX, spotY])

  return (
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
            srcSet={portrait.srcSet}
            sizes={portrait.sizes}
            alt=''
            width={portrait.width}
            height={portrait.height}
            decoding='async'
          />
        </div>
      </div>
    </>
  )
}
