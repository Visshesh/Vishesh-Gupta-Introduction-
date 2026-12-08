'use client'

import { useEffect, useRef, useState } from 'react'
import { GOATCOUNTER_CODE } from '@/lib/content'

const BASE = `https://${GOATCOUNTER_CODE}.goatcounter.com`

/**
 * Total visitors to the site, from GoatCounter's public counter.
 * The tracking script loads only after the page has finished loading, so it costs nothing at startup.
 * If the site code is empty, the counter is switched off in GoatCounter, or the request fails, nothing is shown.
 */
export default function VisitorCount() {
  const [total, setTotal] = useState<number | null>(null)
  const [shown, setShown] = useState(0)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (!GOATCOUNTER_CODE) return

    let cancelled = false

    const start = () => {
      // Record this visit (GoatCounter ignores localhost on its own)
      if (!document.querySelector('script[data-goatcounter]')) {
        const script = document.createElement('script')
        script.async = true
        script.src = 'https://gc.zgo.at/count.js'
        script.dataset.goatcounter = `${BASE}/count`
        document.body.appendChild(script)
      }

      fetch(`${BASE}/counter/TOTAL.json`)
        .then(response => (response.ok ? response.json() : null))
        .then((data: { count?: string } | null) => {
          const value = Number(String(data?.count ?? '').replace(/\D/g, ''))
          if (!cancelled && value > 0) setTotal(value)
        })
        .catch(() => {})
    }

    if (document.readyState === 'complete') {
      const id = window.setTimeout(start, 1500)
      return () => {
        cancelled = true
        window.clearTimeout(id)
      }
    }

    const onLoad = () => window.setTimeout(start, 1500)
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
      setShown(total)
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()

      const began = performance.now()
      const duration = 1400
      const tick = (now: number) => {
        const progress = Math.min((now - began) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setShown(Math.round(total * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [total])

  if (total === null) return null

  return (
    <p ref={ref} className='label visitor-count'>
      <span className='visitor-dot' aria-hidden />
      <span className='visitor-num'>{shown.toLocaleString('en-US')}</span> {total === 1 ? 'visitor' : 'visitors'}
    </p>
  )
}
