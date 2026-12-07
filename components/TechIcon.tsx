import { ICONS } from '@/lib/icons'

// Brand colours that are too dark to read on the charcoal page are lifted to the text colour on hover
const isDark = (hex: string) => {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255

  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70
}

const monogram = (name: string) =>
  name
    .replace(/[^A-Za-z0-9+ ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase()

/**
 * A technology logo drawn inline from Simple Icons path data, so it can never fail to load. Technologies
 * without a logo get a monogram tile; the visible label next to it always carries the name.
 */
export function TechIcon({ name, icon, size = 18 }: { name: string; icon?: string; size?: number }) {
  const data = icon ? ICONS[icon] : undefined

  if (!data) {
    return (
      <span aria-hidden className='tech-mono' style={{ width: size, height: size }}>
        {monogram(name)}
      </span>
    )
  }

  const brand = isDark(data.hex) ? 'var(--text)' : `#${data.hex}`

  return (
    <svg
      aria-hidden
      focusable='false'
      viewBox='0 0 24 24'
      width={size}
      height={size}
      className='tech-svg'
      style={{ '--brand': brand } as React.CSSProperties}
    >
      <path d={data.path} fill='currentColor' />
    </svg>
  )
}

export function TechChip({ name, icon }: { name: string; icon?: string }) {
  return (
    <li className='tech-chip'>
      <TechIcon name={name} icon={icon} />
      <span>{name}</span>
    </li>
  )
}
