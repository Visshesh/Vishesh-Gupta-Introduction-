'use client'

import { Expand, X } from 'lucide-react'
import { useModal } from '@/lib/useModal'

type Photo = { thumb: string; full: string; alt: string; caption: string; width: number; height: number }

/** A small photo inside an experience entry. Clicking it opens the full-size image in a modal. */
export default function TeamPhoto({ photo }: { photo: Photo }) {
  const { open, show, close, dialogProps } = useModal()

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
          <Expand size={16} />
        </span>
      </button>
      <figcaption className='label team-photo-caption'>{photo.caption}</figcaption>

      <dialog {...dialogProps} className='team-view' aria-label={photo.caption}>
        <button type='button' className='dossier-close team-view-close' onClick={close} aria-label='Close photo'>
          <X aria-hidden size={22} />
        </button>
        {open && <img src={photo.full} alt={photo.alt} width={photo.width} height={photo.height} />}
        <p className='label team-photo-caption'>{photo.caption}</p>
      </dialog>
    </figure>
  )
}
