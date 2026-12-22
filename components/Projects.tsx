'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, LayoutGrid, List, Plus, X } from 'lucide-react'
import { PROJECTS, type Project } from '@/lib/content'
import { useModal } from '@/lib/useModal'
import { TechChip, TechIcon } from './TechIcon'

const pad = (n: number) => String(n).padStart(2, '0')
const REDUCED = '(prefers-reduced-motion: reduce)'
// How long the "opening file" screen holds before the file appears
const OPEN_MS = 850

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className='proj-detail'>
      <h4 className='label'>{label}</h4>
      {children}
    </div>
  )
}

function StackTable({ project }: { project: Project }) {
  if (!project.stack) return null

  return (
    <div className='stack'>
      <h4 className='label'>Tech stack</h4>
      <table className='stack-table'>
        <thead className='sr-only'>
          <tr>
            <th scope='col'>Layer</th>
            <th scope='col'>Technology</th>
          </tr>
        </thead>
        <tbody>
          {project.stack.map(row => (
            <tr key={row.layer}>
              <th scope='row'>{row.layer}</th>
              <td>
                <ul className='stack-items'>
                  {row.items.map(item => (
                    <li key={item.name}>
                      <TechIcon name={item.name} icon={item.icon} size={16} />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const builtLabel = (project: Project) => (project.team ? 'What we built' : 'What I built')

function MeasuredTable({ project }: { project: Project }) {
  if (!project.measured) return null

  return (
    <table className='measured'>
      <caption className='sr-only'>Measured on the robot</caption>
      <tbody>
        {project.measured.map(row => (
          <tr key={row.label}>
            <th scope='row'>{row.label}</th>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Sources({ sources }: { sources?: { label: string; href: string }[] }) {
  if (!sources) return null

  return (
    <p className='sources label'>
      Sources:{' '}
      {sources.map(source => (
        <a key={source.href} href={source.href} target='_blank' rel='noreferrer' className='u-link'>
          {source.label} ↗
        </a>
      ))}
    </p>
  )
}

function Gallery({ project }: { project: Project }) {
  if (!project.gallery) return null

  return (
    <>
      {project.gallery.map(figure => (
        <figure key={figure.src} className='file-figure'>
          <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading='lazy' decoding='async' />
          <figcaption className='label'>{figure.caption}</figcaption>
        </figure>
      ))}
    </>
  )
}

/** Horizontal bars, each labelled with its value so the chart never relies on bar length alone */
function BarChart({ project }: { project: Project }) {
  const chart = project.chart

  if (!chart) return null

  const max = Math.max(...chart.items.map(item => item.value))

  return (
    <figure className='bars'>
      <figcaption className='bars-head'>
        <span className='bars-title'>{chart.title}</span>
        <span className='bars-note'>{chart.note}</span>
      </figcaption>
      <ul className='bars-list'>
        {chart.items.map(item => (
          <li key={item.label} className='bars-row'>
            <span className='bars-label'>{item.label}</span>
            <span className='bars-track' aria-hidden>
              <span className='bars-fill' style={{ width: `${(item.value / max) * 100}%` }} />
            </span>
            <span className='bars-value'>{item.value.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

function ProjectBody({ project }: { project: Project }) {
  return (
    <div className={`proj-body ${project.featured ? 'proj-body--featured' : ''}`}>
      {project.image && (
        <figure className='proj-shot'>
          <img
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            loading='lazy'
            decoding='async'
          />
          {(project.image.caption ?? project.note) && <figcaption className='label'>{project.image.caption ?? project.note}</figcaption>}
        </figure>
      )}

      <div className='proj-cols'>
        <Detail label='Problem'>
          <p>{project.problem}</p>
        </Detail>
        <Detail label={builtLabel(project)}>
          <ul className='proj-list'>
            {project.built.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Detail>
        {project.sections?.map(section => (
          <Detail key={section.title} label={section.title}>
            <ul className='proj-list'>
              {section.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Sources sources={section.sources} />
          </Detail>
        ))}
        {project.measured && (
          <Detail label='Measured'>
            <MeasuredTable project={project} />
            <BarChart project={project} />
          </Detail>
        )}
        {project.gallery && (
          <Detail label='Figures'>
            <Gallery project={project} />
          </Detail>
        )}
        {project.team && (
          <Detail label='Team'>
            <p>
              {project.team.members?.join(', ') ?? project.team.context}
              {project.team.guide && `. Guide: ${project.team.guide}`}.
            </p>
          </Detail>
        )}
        {project.results && (
          <Detail label={project.featured ? 'Status' : 'Result'}>
            <ul className='proj-list proj-list--results'>
              {project.results.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Detail>
        )}
        {project.tech.length > 0 && (
          <Detail label='Technologies'>
            <ul className='tech-list'>
              {project.tech.map(tech => (
                <TechChip key={tech.name} {...tech} />
              ))}
            </ul>
          </Detail>
        )}
      </div>

      <StackTable project={project} />
    </div>
  )
}

/** The list view: one native disclosure per project. It is also what shows without JavaScript. */
function ProjectList() {
  return (
    <ol className='proj-index'>
      {PROJECTS.map((project, index) => (
        <li key={project.id} className={`proj reveal ${project.featured ? 'proj--featured' : ''}`}>
          <details open={index === 0} id={`project-${project.id}`}>
            <summary className='proj-head'>
              <span className='proj-num label'>{`File_${pad(index + 1)}`}</span>
              <span className='proj-title'>
                <span className='proj-name'>{project.title}</span>
                {project.subtitle && <span className='proj-sub'>{project.subtitle}</span>}
              </span>
              <span className='proj-cat'>
                {project.featured && <span className='proj-flag'>Featured</span>}
                {project.category}
              </span>
              <span className='proj-year'>{project.year}</span>
              <span aria-hidden className='proj-toggle'>
                <Plus strokeWidth={1.5} />
              </span>
            </summary>
            <ProjectBody project={project} />
          </details>
        </li>
      ))}
    </ol>
  )
}

/** Every tool a project names, for the card art and the file's side panel */
const techNames = (project: Project) =>
  project.stack ? project.stack.flatMap(row => row.items.map(item => item.name)) : project.tech.map(tech => tech.name)

const initials = (title: string) =>
  title
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()

function CardArt({ project, index }: { project: Project; index: number }) {
  if (project.image && !project.image.diagram) {
    return <img className='card-img' src={project.image.src} alt='' width={project.image.width} height={project.image.height} loading='lazy' decoding='async' />
  }

  // Projects without a screenshot get typographic art built only from their own details
  return (
    <div aria-hidden className='card-type'>
      <span className='card-type-num'>{pad(index + 1)}</span>
      <span className='card-type-mark'>{initials(project.title)}</span>
      <ul className='card-type-tags'>
        {techNames(project)
          .slice(0, 5)
          .map(name => (
            <li key={name}>{name}</li>
          ))}
      </ul>
    </div>
  )
}

function ProjectFile({ project, index, phase }: { project: Project; index: number; phase: 'opening' | 'open' }) {
  const names = techNames(project)

  return (
    <div className={`file-sheet${phase === 'open' ? ' is-open' : ''}`}>
      <div aria-hidden={phase === 'open'} className='file-opening'>
        <span className='file-ring' />
        <span className='label'>
          {phase === 'opening' ? `Opening file_${pad(index + 1)}` : 'File open'}
        </span>
      </div>

      <div className='file-body' hidden={phase !== 'open'}>
        <header className='file-head'>
          <p className='label file-kicker'>
            Project archive {'//'} File_{pad(index + 1)}
          </p>
          <h2 className='file-title'>
            {project.title}
          </h2>
          {project.subtitle && <p className='file-sub'>{project.subtitle}</p>}
        </header>

        <div className='file-grid'>
          <aside className='file-side'>
            <h3 className='label file-side-title'>Details</h3>
            <dl className='file-meta'>
              <dt>Year</dt>
              <dd>{project.year}</dd>
              <dt>Area</dt>
              <dd>{project.category}</dd>
              {project.note && (
                <>
                  <dt>Access</dt>
                  <dd>{project.note}</dd>
                </>
              )}
            </dl>
            {project.specs && (
              <>
                <h3 className='label file-side-title'>Key figures</h3>
                <dl className='file-meta'>
                  {project.specs.map(spec => (
                    <div key={spec.label} className='file-meta-row'>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
            {project.team && (
              <>
                <h3 className='label file-side-title'>Team</h3>
                {project.team.members && (
                  <ul className='file-team'>
                    {project.team.members.map(name => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
                {project.team.guide && <p className='file-note'>Guide: {project.team.guide}</p>}
                {project.team.context && <p className='file-note'>{project.team.context}</p>}
              </>
            )}
            {/* A project with a full stack table lists its tools there instead */}
            {!project.stack && names.length > 0 && (
              <>
                <h3 className='label file-side-title'>Built with</h3>
                <ul className='file-chips'>
                  {names.map(name => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>
              </>
            )}
          </aside>

          <div className='file-main'>
            <section className='file-part'>
              <h3 className='file-part-title'>
                <span aria-hidden>{'>>'}</span> The brief
              </h3>
              <p>{project.problem}</p>
            </section>

            {project.image && (
              <figure className='file-shot'>
                <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading='lazy' decoding='async' />
                {project.image.caption && <figcaption className='label'>{project.image.caption}</figcaption>}
              </figure>
            )}

            <section className='file-part'>
              <h3 className='file-part-title'>
                <span aria-hidden>{'>>'}</span> {builtLabel(project)}
              </h3>
              <ul className='file-list'>
                {project.built.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <Gallery project={project} />

            {project.sections && (
              <div className='file-sections'>
                {project.sections.map((section, i) => (
                  <section key={section.title} className='file-part file-part--sub'>
                    <h3 className='file-part-title'>
                      <span aria-hidden>{pad(i + 1)}</span> {section.title}
                    </h3>
                    <ul className='file-list'>
                      {section.items.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Sources sources={section.sources} />
                  </section>
                ))}
              </div>
            )}

            {project.measured && (
              <section className='file-part'>
                <h3 className='file-part-title'>
                  <span aria-hidden>{'>>'}</span> Measured on the robot
                </h3>
                <MeasuredTable project={project} />
                <BarChart project={project} />
              </section>
            )}

            {project.results && (
              <section className='file-part'>
                <h3 className='file-part-title'>
                  <span aria-hidden>{'>>'}</span> {project.featured ? 'Status' : 'Outcome'}
                </h3>
                <ul className='file-list file-list--results'>
                  {project.results.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            <StackTable project={project} />
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * The project archive. With JavaScript the projects show as a board of tall cards in a row that scrolls
 * sideways; each card opens its full file in a modal. A toggle switches to the list, which is also the
 * view without JavaScript.
 */
export default function Projects() {
  const [view, setView] = useState<'board' | 'list'>('board')
  const [current, setCurrent] = useState(0)
  const [phase, setPhase] = useState<'opening' | 'open'>('opening')
  const trackRef = useRef<HTMLOListElement>(null)
  const timer = useRef(0)
  const { open, show, close, dialogProps } = useModal()

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const openFile = (index: number) => {
    window.clearTimeout(timer.current)
    setCurrent(index)

    if (window.matchMedia(REDUCED).matches) {
      setPhase('open')
    } else {
      setPhase('opening')
      timer.current = window.setTimeout(() => setPhase('open'), OPEN_MS)
    }

    show()
    dialogProps.ref.current?.scrollTo({ top: 0 })
  }

  const step = (direction: 1 | -1) => openFile((current + direction + PROJECTS.length) % PROJECTS.length)

  const slide = (direction: 1 | -1) => {
    const track = trackRef.current
    const card = track?.querySelector('li')

    if (!track || !card) return
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: 'smooth' })
  }

  const project = PROJECTS[current]

  return (
    <div className='archive' data-view={view}>
      <div className='archive-bar'>
        <div className='archive-views' role='group' aria-label='Project view'>
          <button type='button' className='archive-view' aria-pressed={view === 'board'} onClick={() => setView('board')}>
            <LayoutGrid aria-hidden size={14} /> Board
          </button>
          <button type='button' className='archive-view' aria-pressed={view === 'list'} onClick={() => setView('list')}>
            <List aria-hidden size={14} /> List
          </button>
        </div>
        <div className='archive-nav'>
          <button type='button' className='archive-arrow' onClick={() => slide(-1)} aria-label='Scroll projects left'>
            <ArrowLeft aria-hidden size={16} />
          </button>
          <button type='button' className='archive-arrow' onClick={() => slide(1)} aria-label='Scroll projects right'>
            <ArrowRight aria-hidden size={16} />
          </button>
        </div>
      </div>

      <ol ref={trackRef} className='board' aria-label='Projects'>
        {PROJECTS.map((item, index) => (
          <li key={item.id} className='board-item'>
            <button type='button' className='card' onClick={() => openFile(index)} aria-haspopup='dialog'>
              <span className='card-art'>
                <CardArt project={item} index={index} />
              </span>
              <span className='card-shade' aria-hidden />
              <span className='card-top label'>
                <span>{item.year}</span>
                <span className='card-cat'>{item.category}</span>
              </span>
              <span className='card-foot'>
                <span className='card-num label'>File_{pad(index + 1)}</span>
                <span className='card-title'>{item.title}</span>
                <span className='card-open label' aria-hidden>
                  [ Open file ]
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <ProjectList />

      <dialog {...dialogProps} className='file' aria-label={`${project.title}, project file`}>
        <div className='file-chrome'>
          <button type='button' className='file-close' onClick={close}>
            <X aria-hidden size={16} /> Close <span className='file-key'>Esc</span>
          </button>
          <div className='file-steps'>
            <button type='button' className='archive-arrow' onClick={() => step(-1)} aria-label='Previous project'>
              <ArrowLeft aria-hidden size={16} />
            </button>
            <span className='label'>
              {pad(current + 1)} / {pad(PROJECTS.length)}
            </span>
            <button type='button' className='archive-arrow' onClick={() => step(1)} aria-label='Next project'>
              <ArrowRight aria-hidden size={16} />
            </button>
          </div>
        </div>
        {open && <ProjectFile key={current} project={project} index={current} phase={phase} />}
      </dialog>
    </div>
  )
}
