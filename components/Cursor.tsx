'use client'

import { useEffect, useRef } from 'react'

// A mouse or trackpad only, and only when motion is welcome
const FINE = '(hover: hover) and (pointer: fine)'
const REDUCED = '(prefers-reduced-motion: reduce)'

// How long a stretch of track stays on screen, and how far the square lags the pointer
const TRAIL_MS = 1100
const FOLLOW = 0.28
const MAX_POINTS = 140

type Point = { x: number; y: number; t: number }

const pad = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, '0')

/**
 * A targeting cursor: a small square that follows the pointer with its page coordinates beside it.
 * As the pointer moves, or the page scrolls under it, it leaves a track of faint thin lines that
 * fade within a second. The page's scroll position shows as a thin bar on the right edge.
 */
export default function Cursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const readRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  // The scroll bar runs on every device
  useEffect(() => {
    const bar = barRef.current

    if (!bar) return

    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleY(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const box = boxRef.current
    const read = readRef.current

    if (!canvas || !box || !read) return

    const root = document.documentElement
    const fine = window.matchMedia(FINE)
    const reduced = window.matchMedia(REDUCED)
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    let on = false
    let frame = 0
    let shown = false
    // The pointer in the viewport, and the square easing after it
    let px = -100
    let py = -100
    let bx = -100
    let by = -100
    let points: Point[] = []
    let accent = '61 245 166'

    const size = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * ratio)
      canvas.height = Math.round(window.innerHeight * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    // The track is kept in page coordinates, so it stays on the content it was drawn over
    const addPoint = () => {
      const x = px + window.scrollX
      const y = py + window.scrollY
      const last = points[points.length - 1]

      if (last && Math.abs(last.x - x) + Math.abs(last.y - y) < 2) return
      points.push({ x, y, t: performance.now() })
      if (points.length > MAX_POINTS) points = points.slice(-MAX_POINTS)
    }

    const draw = () => {
      frame = 0
      const now = performance.now()

      bx += (px - bx) * FOLLOW
      by += (py - by) * FOLLOW
      box.style.transform = `translate3d(${bx}px, ${by}px, 0)`
      read.textContent = `X: ${pad(px + window.scrollX)}  Y: ${pad(py + window.scrollY)}`
      // Near the right or bottom edge the readout swaps sides so it never clips
      read.classList.toggle('is-flip-x', bx > window.innerWidth - 170)
      read.classList.toggle('is-flip-y', by > window.innerHeight - 50)

      points = points.filter(point => now - point.t < TRAIL_MS)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      if (shown) {
        // Faint crosshair hairlines through the pointer
        ctx.lineWidth = 1
        ctx.strokeStyle = `rgb(${accent} / 0.05)`
        ctx.beginPath()
        ctx.moveTo(0, Math.round(by) + 0.5)
        ctx.lineTo(window.innerWidth, Math.round(by) + 0.5)
        ctx.moveTo(Math.round(bx) + 0.5, 0)
        ctx.lineTo(Math.round(bx) + 0.5, window.innerHeight)
        ctx.stroke()
      }

      const ox = window.scrollX
      const oy = window.scrollY

      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1]
        const b = points[i]
        const life = 1 - (now - b.t) / TRAIL_MS

        ctx.strokeStyle = `rgb(${accent} / ${(0.35 * life).toFixed(3)})`
        ctx.lineWidth = 0.6 + life * 0.6
        ctx.beginPath()
        ctx.moveTo(a.x - ox, a.y - oy)
        ctx.lineTo(b.x - ox, b.y - oy)
        ctx.stroke()

        // Small tick marks across the track, like a plotted course
        if (i % 6 === 0) {
          const dx = b.x - a.x
          const dy = b.y - a.y
          const len = Math.hypot(dx, dy) || 1
          const nx = (-dy / len) * 4
          const ny = (dx / len) * 4

          ctx.beginPath()
          ctx.moveTo(b.x - ox - nx, b.y - oy - ny)
          ctx.lineTo(b.x - ox + nx, b.y - oy + ny)
          ctx.stroke()
        }
      }

      const settled = Math.abs(px - bx) < 0.3 && Math.abs(py - by) < 0.3

      if (!settled || points.length > 1) frame = requestAnimationFrame(draw)
    }

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const setShown = (value: boolean) => {
      shown = value
      root.classList.toggle('cursor-shown', value)
    }

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return

      px = event.clientX
      py = event.clientY

      if (!shown) {
        bx = px
        by = py
        setShown(true)
      }

      const target = event.target instanceof Element ? event.target : null
      root.classList.toggle('cursor-link', Boolean(target?.closest('a, button, summary, [role="button"]')))
      addPoint()
      queue()
    }

    const handleScroll = () => {
      if (!shown) return
      addPoint()
      queue()
    }

    const handleLeave = (event: PointerEvent) => {
      if (!event.relatedTarget) setShown(false)
      queue()
    }

    const handleDown = () => root.classList.add('cursor-down')
    const handleUp = () => root.classList.remove('cursor-down')

    const enable = () => {
      if (on) return
      on = true
      accent = getComputedStyle(root).getPropertyValue('--accent-rgb').trim() || accent
      size()
      root.classList.add('has-cursor')
      window.addEventListener('pointermove', handleMove, { passive: true })
      window.addEventListener('scroll', handleScroll, { passive: true })
      window.addEventListener('resize', size)
      document.addEventListener('pointerout', handleLeave)
      window.addEventListener('pointerdown', handleDown)
      window.addEventListener('pointerup', handleUp)
    }

    const disable = () => {
      if (!on) return
      on = false
      cancelAnimationFrame(frame)
      frame = 0
      points = []
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      setShown(false)
      root.classList.remove('has-cursor', 'cursor-link', 'cursor-down')
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', size)
      document.removeEventListener('pointerout', handleLeave)
      window.removeEventListener('pointerdown', handleDown)
      window.removeEventListener('pointerup', handleUp)
    }

    const update = () => (fine.matches && !reduced.matches ? enable() : disable())

    update()
    fine.addEventListener('change', update)
    reduced.addEventListener('change', update)

    return () => {
      disable()
      fine.removeEventListener('change', update)
      reduced.removeEventListener('change', update)
    }
  }, [])

  return (
    <>
      <div aria-hidden className='scroll-bar'>
        <div ref={barRef} className='scroll-bar-fill' />
      </div>
      <canvas ref={canvasRef} aria-hidden className='cursor-trail' />
      <div ref={boxRef} aria-hidden className='cursor'>
        <span className='cursor-box' />
        <span ref={readRef} className='cursor-read' />
      </div>
    </>
  )
}
