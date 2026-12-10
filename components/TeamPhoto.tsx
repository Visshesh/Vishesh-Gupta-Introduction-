'use client'

import { Expand, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useModal } from '@/lib/useModal'

type Photo = { thumb: string; full: string; alt: string; caption: string; width: number; height: number }

const ZOOM = 2.5

/**
 * A small photo inside an experience entry. Clicking it opens the full-size image in a modal.
 * The modal is rendered straight into <body>, outside the page sections, so nothing on the page
 * (layout containment, scroll reveals, transforms) can affect it.
 * Inside the modal the photo zooms itself: tap or click to zoom in where you pointed, drag or
 * scroll to look around, tap again to fit. Pinch gestures stay inside the viewer instead of
 * zooming the locked page behind it, which is what used to leave phones with a broken layout.
 */
export default function TeamPhoto({ photo }: { photo: Photo }) {
  const { open, show, close, dialogProps } = useModal()
  const [mounted, setMounted] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null)

  useEffect(() => setMounted(true), [])

  // Every time the viewer closes, it opens fitted next time
  useEffect(() => {
    if (!open) setZoomed(false)
  }, [open])

  const toggleZoom = (clientX?: number, clientY?: number) => {
    const box = stage.current
    if (!box) return

    if (zoomed) {
      setZoomed(false)
      return
    }

    // Keep the point that was tapped under the finger after zooming in
    const rect = box.getBoundingClientRect()
    const fx = clientX === undefined ? 0.5 : (clientX - rect.left) / rect.width
    const fy = clientY === undefined ? 0.5 : (clientY - rect.top) / rect.height
    setZoomed(true)
    requestAnimationFrame(() => {
      box.scrollLeft = fx * box.scrollWidth - rect.width / 2
      box.scrollTop = fy * box.scrollHeight - rect.height / 2
    })
  }

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = stage.current
    if (!box || !zoomed || event.pointerType !== 'mouse') return
    drag.current = { x: event.clientX, y: event.clientY, left: box.scrollLeft, top: box.scrollTop, moved: false }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = stage.current
    const start = drag.current
    if (!box || !start) return
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.abs(dx) + Math.abs(dy) > 4) start.moved = true
    box.scrollLeft = start.left - dx
    box.scrollTop = start.top - dy
  }

  const onClickStage = (event: React.MouseEvent<HTMLDivElement>) => {
    const wasDrag = drag.current?.moved
    drag.current = null
    if (!wasDrag) toggleZoom(event.clientX, event.clientY)
  }

  const viewer = (
    <dialog {...dialogProps} className='team-view' aria-label={photo.caption}>
      <div className='team-view-bar'>
        <p className='label team-photo-caption'>{photo.caption}</p>
        <button
          type='button'
          className='team-view-btn'
          onClick={() => toggleZoom()}
          aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          aria-pressed={zoomed}
        >
          {zoomed ? <ZoomOut aria-hidden size={18} /> : <ZoomIn aria-hidden size={18} />}
        </button>
        <button type='button' className='team-view-btn' onClick={close} aria-label='Close photo'>
          <X aria-hidden size={20} />
        </button>
      </div>
      <div
        ref={stage}
        className={`team-view-stage${zoomed ? ' is-zoomed' : ''}`}
        onClick={onClickStage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={() => (drag.current = null)}
      >
        {open && (
          <img
            src={photo.full}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            draggable={false}
            style={zoomed ? { width: `${ZOOM * 100}%` } : undefined}
          />
        )}
      </div>
    </dialog>
  )

  return (
    <figure className='team-photo'>
      <button type='button' className='team-photo-open' onClick={show} aria-label={`View larger: ${photo.caption}`}>
        <img
          src={photo.thumb}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading='lazy'
          decoding='async'
        />
        <span className='team-photo-zoom' aria-hidden>
          <Expand size={13} />
        </span>
      </button>
      <figcaption className='label team-photo-caption'>{photo.caption}</figcaption>
      {mounted && createPortal(viewer, document.body)}
    </figure>
  )
}
