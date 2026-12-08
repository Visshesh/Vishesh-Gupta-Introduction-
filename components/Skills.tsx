'use client'

import { useState } from 'react'
import { flushSync } from 'react-dom'
import { SKILLS, SKILL_FILTERS } from '@/lib/content'
import { TechIcon } from './TechIcon'

type Filter = (typeof SKILL_FILTERS)[number]['id']

/**
 * The skills wall with its filters. Without JavaScript every skill shows under "All"; with it the filters
 * are toggle buttons (aria-pressed). Where the browser supports view transitions, the chips that stay glide to
 * their new places while the others fade; elsewhere, or under reduced motion, the wall simply updates.
 */
export default function Skills() {
  const [filter, setFilter] = useState<Filter>('all')
  const shown = SKILLS.filter(skill => filter === 'all' || skill.cat === filter)
  const label = SKILL_FILTERS.find(item => item.id === filter)?.label ?? 'All'

  const pick = (next: Filter) => {
    if (next === filter) return

    const grid = document.getElementById('skill-grid')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!grid || reduced || typeof document.startViewTransition !== 'function') {
      setFilter(next)

      return
    }

    // The chips only carry transition names during the change, so they are ordinary elements the rest of the time
    grid.classList.add('is-moving')
    const transition = document.startViewTransition(() => flushSync(() => setFilter(next)))
    transition.finished.finally(() => grid.classList.remove('is-moving'))
  }

  return (
    <div className='skills'>
      <div className='skill-bar'>
        <div role='group' aria-label='Filter skills by category' className='skill-filters'>
          {SKILL_FILTERS.map(item => {
            const count = item.id === 'all' ? SKILLS.length : SKILLS.filter(skill => skill.cat === item.id).length

            return (
              <button
                key={item.id}
                type='button'
                className='skill-filter'
                aria-pressed={filter === item.id}
                aria-controls='skill-grid'
                onClick={() => pick(item.id)}
              >
                {item.label}
                <span className='skill-count' aria-hidden>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
        <p className='label skill-status' aria-live='polite'>
          Showing {shown.length} · {label}
        </p>
      </div>

      <ul id='skill-grid' className='skill-grid'>
        {shown.map(skill => (
          <li
            key={skill.name}
            className='skill'
            data-cat={skill.cat}
            style={{ '--vt': `skill-${SKILLS.indexOf(skill)}` } as React.CSSProperties}
          >
            <TechIcon name={skill.name} icon={skill.icon} size={22} />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
