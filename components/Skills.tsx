'use client'

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SKILLS, SKILL_FILTERS } from '@/lib/content'
import { TechIcon } from './TechIcon'

type Filter = (typeof SKILL_FILTERS)[number]['id']

/**
 * The skills wall with its filters. Without JavaScript every skill shows under "All"; with it the filters
 * are toggle buttons (aria-pressed) and the chips re-flow with a short layout animation.
 */
export default function Skills() {
  const [filter, setFilter] = useState<Filter>('all')
  const reduce = useReducedMotion()
  const shown = SKILLS.filter(skill => filter === 'all' || skill.cat === filter)
  const label = SKILL_FILTERS.find(item => item.id === filter)?.label ?? 'All'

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
                onClick={() => setFilter(item.id)}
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

      <motion.ul id='skill-grid' className='skill-grid' layout={!reduce}>
        <AnimatePresence initial={false} mode='popLayout'>
          {shown.map(skill => (
            <motion.li
              key={skill.name}
              layout={!reduce}
              className='skill'
              data-cat={skill.cat}
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <TechIcon name={skill.name} icon={skill.icon} size={22} />
              <span>{skill.name}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
