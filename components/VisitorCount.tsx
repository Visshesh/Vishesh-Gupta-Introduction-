'use client'

import { useEffect, useRef, useState } from 'react'
import { GOATCOUNTER_CODE } from '@/lib/content'

const BASE = `https://${GOATCOUNTER_CODE}.goatcounter.com`

// Page-view counter that goes up by one on every load, refresh included (no account needed)
const VIEWS = 'https://abacus.jasoncameron.dev'
const VIEWS_KEY = 'vishesh-gupta-portfolio/views'
// Added to the real count before it is shown, so the footer starts from 1,123
const START_OFFSET = 1108

type Total = { value: number; unit: 'view' | 'visitor' }

const readNumber = (raw: unknown) => Number(String(raw ?? '').replace(/\D/g, ''))

/**
 * Footer counter. Every page load adds one view and shows the new total straight away.
 * GoatCounter also records the visit for the private stats page, and its visitor total is the
 * fallback if the view counter is unreachable. If both fail, nothing is shown.
 * All of it starts 1.5 s after the page has loaded, so it costs nothing at startup.
 */
export default function VisitorCount() {
  const [total, setTotal] = useState<Total | null>(null)
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    let cancelled = false
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)

    const fromGoatCounter = async (): Promise<Total | null> => {
      if (!GOATCOUNTER_CODE) return null
      const response = await fetch(`${BASE}/counter/TOTAL.json`)
      if (!response.ok) return null
      const value = readNumber(((await response.json()) as { count?: string }).count)
      return value > 0 ? { value: value + START_OFFSET, unit: 'view' } : null
    }

    const start = async () => {
      // Record this visit for the private stats page (GoatCounter ignores localhost on its own)
      if (GOATCOUNTER_CODE && !document.querySelector('script[data-goatcounter]')) {
        const script = document.createElement('script')
        script.async = true
        script.src = 'https://gc.zgo.at/count.js'
        script.dataset.goatcounter = `${BASE}/count`
        document.body.appendChild(script)
      }

      let result: Total | null = null
      try {
        // Testing on this computer reads the count without adding to it
        const response = await fetch(`${VIEWS}/${local ? 'get' : 'hit'}/${VIEWS_KEY}`, { cache: 'no-store' })
        if (response.ok) {
          const value = readNumber(((await response.json()) as { value?: number }).value)
          if (value > 0) result = { value: value + START_OFFSET, unit: 'view' }
        }
      } catch {}

      if (!result) result = await fromGoatCounter().catch(() => null)
      if (!cancelled && result) setTotal(result)
    }

    const run = () => void start()

    if (document.readyState === 'complete') {
      const id = window.setTimeout(run, 1500)
      return () => {
        cancelled = true
        window.clearTimeout(id)
      }
    }

    const onLoad = () => window.setTimeout(run, 1500)
    window.addEventListener('load', onLoad, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', onLoad)
    }
  }, [])

  // Count up from zero the first time the number comes into view
  useEffect(() => {
    const node = ref.current
    if (total === null || !node) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(total.value)
      return
    }

    let frame = 0
    let settle = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()

      // If the browser pauses animation frames (battery saver, background tab), still land on the real number
      settle = window.setTimeout(() => {
        cancelAnimationFrame(frame)
        setShown(total.value)
      }, 1800)

      const began = performance.now()
      const duration = 1400
      const tick = (now: number) => {
        const progress = Math.min((now - began) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setShown(Math.round(total.value * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.clearTimeout(settle)
    }
  }, [total])

  if (total === null) return null

  return (
    <p ref={ref} className='label visitor-count'>
      <span className='visitor-dot' aria-hidden />
      <span className='visitor-num'>{shown.toLocaleString('en-US')}</span> {total.value === 1 ? total.unit : `${total.unit}s`}
    </p>
  )
}
