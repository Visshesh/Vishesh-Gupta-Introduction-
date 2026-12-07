'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const LOCK = 'has-dialog'

/**
 * A native modal dialog: focus stays inside, Escape closes it, and focus returns to whatever opened it.
 * While one is open the page behind it is locked and the custom cursor hands back the system one.
 */
export function useModal() {
  const ref = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const release = useCallback(() => {
    setOpen(false)
    document.documentElement.classList.remove(LOCK)
  }, [])

  const show = useCallback(() => {
    const dialog = ref.current

    if (!dialog || dialog.open) return

    document.documentElement.classList.add(LOCK)
    dialog.showModal()
    dialog.scrollTop = 0
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    ref.current?.close()
    release()
  }, [release])

  // Never leave the page locked if this unmounts while open
  useEffect(() => () => document.documentElement.classList.remove(LOCK), [])

  const dialogProps = {
    ref,
    onClose: release,
    onCancel: release,
    // A click on the dimmed backdrop lands on the dialog element itself
    onClick: (event: React.MouseEvent<HTMLDialogElement>) => {
      if (event.target === event.currentTarget) close()
    }
  }

  return { open, show, close, dialogProps, ref }
}
