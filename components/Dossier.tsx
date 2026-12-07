'use client'

import { ArrowUpRight, Download, X } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from '@/lib/content'
import { useModal } from '@/lib/useModal'

// The skills named on the resume itself, in the order a recruiter scans them
const HARD_SKILLS = [
  'Python',
  'TypeScript',
  'JavaScript',
  'Java',
  'C / C++',
  'SQL',
  'React',
  'Next.js',
  'Node.js',
  'Express',
  'FastAPI',
  'Flask',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'LangChain',
  'LangGraph',
  'RAG',
  'Docker',
  'GitHub Actions',
  'AWS',
  'GCP',
  'Linux'
]

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The resume as an on-screen case file. A native modal dialog keeps focus inside, closes on Escape, the
 * close button or a click on the dimmed backdrop, and hands focus back to the button that opened it.
 */
export default function Dossier() {
  const { open, show, close, dialogProps } = useModal()

  return (
    <>
      <button type='button' className='ink-btn ink-btn--solid ink-btn--right' onClick={show} aria-haspopup='dialog'>
        <span className='ink-btn-label'>View resume</span>
        <span aria-hidden className='ink-btn-mark'>
          <ArrowUpRight className='ink-btn-arrow ink-btn-arrow-out' strokeWidth={2} />
          <ArrowUpRight className='ink-btn-arrow ink-btn-arrow-in' strokeWidth={2} />
        </span>
      </button>

      <dialog {...dialogProps} className='dossier' aria-labelledby='dossier-name'>
        <div className={`dossier-sheet${open ? ' is-open' : ''}`}>
          <span aria-hidden className='dossier-corner dossier-corner--tl' />
          <span aria-hidden className='dossier-corner dossier-corner--br' />

          <button type='button' className='dossier-close' onClick={close} aria-label='Close resume'>
            <X aria-hidden size={22} />
          </button>

          <header className='dossier-head'>
            <div>
              <p className='label dossier-id'>File no. VG-2026 {'//'} Personnel record</p>
              <h2 id='dossier-name' className='dossier-name'>
                <span>{PROFILE.first}</span>
                <span className='dossier-name-last'>{PROFILE.last}</span>
              </h2>
              <p className='label dossier-role'>{PROFILE.roles.join(' · ')}</p>
              <ul className='dossier-tags'>
                <li>{PROFILE.location}</li>
                <li>B.E. CSE · Cyber Security</li>
                <li>Class of 2026</li>
              </ul>
            </div>

            <figure className='dossier-photo'>
              <img src='/portrait.webp' alt='Vishesh Gupta' width={945} height={1204} loading='lazy' decoding='async' />
              <span aria-hidden className='dossier-scan' />
              <span aria-hidden className='dossier-face' />
              <figcaption className='label dossier-rec'>
                <span aria-hidden className='dossier-rec-dot' /> Subject_VG
              </figcaption>
            </figure>
          </header>

          <div className='dossier-grid'>
            <aside className='dossier-side'>
              <section className='dossier-block' aria-labelledby='dossier-contact'>
                <h3 id='dossier-contact' className='dossier-block-title'>
                  Contact <span>[01]</span>
                </h3>
                <dl className='dossier-contact'>
                  <dt>LinkedIn</dt>
                  <dd>
                    <a href={PROFILE.linkedin} target='_blank' rel='noreferrer' className='u-link'>
                      in/vishesh-gupta1214
                    </a>
                  </dd>
                  <dt>GitHub</dt>
                  <dd>
                    <a href={PROFILE.github} target='_blank' rel='noreferrer' className='u-link'>
                      github.com/Visshesh
                    </a>
                  </dd>
                </dl>
              </section>

              <section className='dossier-block' aria-labelledby='dossier-skills'>
                <h3 id='dossier-skills' className='dossier-block-title'>
                  Hard skills <span>[02]</span>
                </h3>
                <ul className='dossier-chips'>
                  {HARD_SKILLS.map(skill => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>

              <section className='dossier-block' aria-labelledby='dossier-certs'>
                <h3 id='dossier-certs' className='dossier-block-title'>
                  Certifications <span>[03]</span>
                </h3>
                <ul className='dossier-certs'>
                  {CERTIFICATIONS.map(cert => (
                    <li key={cert.title}>
                      <p className='dossier-cert-issuer'>{cert.issuer}</p>
                      <p>{cert.title}</p>
                      <p className='label'>{cert.date}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>

            <div className='dossier-main'>
              <p className='dossier-summary'>{PROFILE.summary}</p>

              <section className='dossier-part' aria-labelledby='dossier-log'>
                <h3 id='dossier-log' className='dossier-part-title'>
                  <span className='dossier-part-num'>01</span> Mission log
                </h3>
                <ol className='dossier-timeline'>
                  {EXPERIENCE.map(job => (
                    <li key={job.org}>
                      <div className='dossier-item-head'>
                        <h4>{job.role}</h4>
                        <span className='dossier-when'>{job.dates}</span>
                      </div>
                      <p className='dossier-org'>{'>> '}{job.org}</p>
                      <ul className='dossier-points'>
                        {job.points.map(point => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section className='dossier-part' aria-labelledby='dossier-edu'>
                <h3 id='dossier-edu' className='dossier-part-title'>
                  <span className='dossier-part-num'>02</span> Education
                </h3>
                <ol className='dossier-timeline'>
                  <li>
                    <div className='dossier-item-head'>
                      <h4>{EDUCATION.degree}</h4>
                      <span className='dossier-when'>{EDUCATION.graduation.replace('Graduation: ', 'Grad. ')}</span>
                    </div>
                    <p className='dossier-org'>{'>> '}{EDUCATION.school}</p>
                    <ul className='dossier-points'>
                      <li>{EDUCATION.specialisation}</li>
                      <li>{EDUCATION.place}</li>
                    </ul>
                  </li>
                </ol>
              </section>

              <section className='dossier-part' aria-labelledby='dossier-cases'>
                <h3 id='dossier-cases' className='dossier-part-title'>
                  <span className='dossier-part-num'>03</span> Case files
                </h3>
                <ol className='dossier-timeline'>
                  {PROJECTS.map((project, index) => (
                    <li key={project.id}>
                      <div className='dossier-item-head'>
                        <h4>
                          <span className='dossier-file'>File_{pad(index + 1)}</span> {project.title}
                        </h4>
                        <span className='dossier-when'>{project.year}</span>
                      </div>
                      <p className='dossier-org'>{'>> '}{project.category}</p>
                      {project.subtitle && (
                        <ul className='dossier-points'>
                          <li>{project.subtitle}</li>
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>

          <footer className='dossier-foot'>
            <p className='label'>Public copy · phone and email withheld</p>
            <div className='dossier-actions'>
              <a href={PROFILE.resume} target='_blank' rel='noreferrer' className='dossier-btn'>
                Open PDF <ArrowUpRight aria-hidden size={14} />
              </a>
              <a href={PROFILE.resume} download='Vishesh-Gupta-Resume.pdf' className='dossier-btn dossier-btn--solid'>
                Download PDF <Download aria-hidden size={14} />
              </a>
            </div>
          </footer>
        </div>
      </dialog>
    </>
  )
}
