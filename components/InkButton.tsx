import { ArrowDownRight, ArrowRight, Download, ExternalLink } from 'lucide-react'

const ICONS = { right: ArrowRight, down: ArrowDownRight, download: Download, external: ExternalLink }

type Props = {
  href: string
  label: string
  icon?: keyof typeof ICONS
  variant?: 'solid' | 'outline'
  download?: string
  external?: boolean
  className?: string
}

/**
 * An outlined pill with an accent-coloured disc. On hover or keyboard focus ink floods the pill outward from the disc,
 * the label turns light, and the arrow leaves its disc as a fresh one slides in.
 */
export function InkButton({ href, label, icon = 'right', variant = 'outline', download, external, className }: Props) {
  const Icon = ICONS[icon]

  return (
    <a
      href={href}
      className={`ink-btn ink-btn--${variant} ink-btn--${icon} ${className ?? ''}`}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span className='ink-btn-label'>{label}</span>
      <span aria-hidden className='ink-btn-mark'>
        <Icon className='ink-btn-arrow ink-btn-arrow-out' strokeWidth={2} />
        <Icon className='ink-btn-arrow ink-btn-arrow-in' strokeWidth={2} />
      </span>
    </a>
  )
}
