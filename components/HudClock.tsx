'use client'

import { useEffect, useState } from 'react'

const format = () =>
  new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' })

/** Local time in Bengaluru, ticking once a second. Renders a fixed-width placeholder until mounted. */
export default function HudClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    setTime(format())
    const timer = window.setInterval(() => setTime(format()), 1000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <span className='hud-clock'>
      <time suppressHydrationWarning>{time ?? '--:--:--'}</time> IST
    </span>
  )
}
