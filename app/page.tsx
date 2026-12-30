import { ArrowUpRight } from 'lucide-react'
import Header from '@/components/Header'
import Dossier from '@/components/Dossier'
import Hero from '@/components/Hero'
import Cursor from '@/components/Cursor'
import Loader from '@/components/Loader'
import Projects from '@/components/Projects'
import Reveal from '@/components/Reveal'
import Skills from '@/components/Skills'
import TeamPhoto from '@/components/TeamPhoto'
import VisitorCount from '@/components/VisitorCount'
import { InkButton } from '@/components/InkButton'
import { TechIcon } from '@/components/TechIcon'
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, FOCUS, PROFILE, PROJECTS } from '@/lib/content'

function SectionHead({ index, kicker, title, accent }: { index: string; kicker: string; title: string; accent: string }) {
  return (
    <header className='sec-head reveal'>
      <p className='label sec-index'>
        <span className='sec-num'>{index}</span>
        <span className='sec-rule' aria-hidden />
        {kicker}
      </p>
      <h2 className='sec-title'>
        {title} <em>{accent}</em>
      </h2>
    </header>
  )
}

function HudCorners() {
  return (
    <div aria-hidden className='hud'>
      <span className='hud-c hud-tl' />
      <span className='hud-c hud-tr' />
      <span className='hud-c hud-bl' />
      <span className='hud-c hud-br' />
    </div>
  )
}

export default function Home() {
  return (
    <>
      <HudCorners />
      <Header />
      <Loader />
      <Cursor />
      <main id='main'>
        <Hero />

        <section id='profile' className='section section--profile' aria-labelledby='profile-title'>
          <div className='wrap profile'>
            <div className='profile-lead reveal'>
              <p className='label sec-index'>
                <span className='sec-num'>00</span>
                <span className='sec-rule' aria-hidden />
                Profile
              </p>
              <p id='profile-title' className='profile-text'>
                Engineer working where <em>applied AI</em>, <em>full-stack</em> development and <em>security</em> meet,
                from agentic workflows and RAG to real-time web apps and vulnerability tooling.
              </p>
            </div>
            <ul className='focus-grid'>
              {FOCUS.map((item, index) => (
                <li key={item.title} className='focus reveal' style={{ transitionDelay: `${index * 70}ms` }}>
                  <span className='label'>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id='projects' className='section' aria-labelledby='projects-title'>
          <div className='wrap'>
            <div id='projects-title'>
              <SectionHead index='01' kicker={`Project archive · ${PROJECTS.length} files`} title='Selected' accent='work' />
            </div>
            <Projects />
          </div>
        </section>

        <section id='skills' className='section' aria-labelledby='skills-title'>
          <div className='wrap'>
            <div id='skills-title'>
              <SectionHead index='02' kicker='Toolkit' title='Skills &' accent='tools' />
            </div>
            <div className='reveal'>
              <Skills />
            </div>
          </div>
        </section>

        <section id='experience' className='section' aria-labelledby='experience-title'>
          <div className='wrap'>
            <div id='experience-title'>
              <SectionHead index='03' kicker='Experience' title='Work' accent='experience' />
            </div>
            {EXPERIENCE.map(job => (
              <article key={job.org} className='entry reveal'>
                <div className='entry-side'>
                  <p className='entry-when label'>{job.dates}</p>
                  {job.photo && <TeamPhoto photo={job.photo} />}
                </div>
                <div className='entry-main'>
                  <h3 className='entry-title'>
                    {job.role} <span className='entry-at'>— {job.org}</span>
                  </h3>
                  <ul className='entry-points'>
                    {job.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {job.certificate && (
                    <a href={job.certificate} target='_blank' rel='noreferrer' className='u-link label cert-link' aria-label={`View certificate: ${job.org} internship (opens in a new tab)`}>
                      View certificate ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id='education' className='section' aria-labelledby='education-title'>
          <div className='wrap'>
            <div id='education-title'>
              <SectionHead index='04' kicker='Education · Certifications' title='Education' accent='& credentials' />
            </div>
            <article className='entry reveal'>
              <p className='entry-when label'>{EDUCATION.graduation}</p>
              <div className='entry-main'>
                <h3 className='entry-title'>{EDUCATION.school}</h3>
                <p className='entry-sub'>{EDUCATION.degree}</p>
                <p className='entry-meta'>
                  <span className='badge'>{EDUCATION.specialisation}</span>
                  <span className='label'>{EDUCATION.place}</span>
                </p>
              </div>
            </article>

            <h3 className='label cert-head reveal'>Certifications</h3>
            <ul className='certs'>
              {CERTIFICATIONS.map(cert => (
                <li key={cert.title} className='cert reveal'>
                  <a href={cert.image.src} target='_blank' rel='noreferrer' className='cert-shot' aria-label={`Open the ${cert.title} certificate image in a new tab`}>
                    <img src={cert.image.src} alt='' width={cert.image.width} height={cert.image.height} loading='lazy' decoding='async' />
                  </a>
                  <div className='cert-body'>
                    <p className='cert-issuer label'>
                      {cert.icon && <TechIcon name={cert.mark} icon={cert.icon} size={16} />}
                      {cert.issuer}
                    </p>
                    <h4 className='cert-title'>{cert.title}</h4>
                    <p className='cert-meta label'>
                      {cert.date} <span aria-hidden>·</span> {cert.detail}
                    </p>
                    <a href={cert.href} target='_blank' rel='noreferrer' className='u-link label cert-link'>
                      {cert.linkLabel} ↗
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id='resume' className='section' aria-labelledby='resume-title'>
          <div className='wrap'>
            <div id='resume-title'>
              <SectionHead index='05' kicker='Resume' title='The full' accent='record' />
            </div>
            <div className='resume reveal'>
              <a href={PROFILE.resume} target='_blank' rel='noreferrer' className='resume-preview' aria-label='View resume PDF in a new tab'>
                <img
                  src='/resume-preview.webp'
                  alt='First page of Vishesh Gupta’s resume'
                  width={935}
                  height={1210}
                  loading='lazy'
                  decoding='async'
                />
              </a>
              <div className='resume-copy'>
                <p className='resume-text'>
                  Education, skills, experience and projects on one page. This public copy leaves out my phone number and
                  email; you can email me from the contact section below.
                </p>
                <div className='hero-actions'>
                  <Dossier />
                  <InkButton href={PROFILE.resume} label='View PDF' icon='external' external />
                  <InkButton href={PROFILE.resume} label='Download PDF' icon='download' download='Vishesh-Gupta-Resume.pdf' />
                </div>
                <ul className='resume-links'>
                  <li>
                    <a href={PROFILE.linkedin} target='_blank' rel='noreferrer' className='u-link'>
                      LinkedIn <ArrowUpRight aria-hidden size={14} />
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.github} target='_blank' rel='noreferrer' className='u-link'>
                      <TechIcon name='GitHub' icon='github' size={14} /> GitHub <ArrowUpRight aria-hidden size={14} />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id='contact' className='section contact' aria-labelledby='contact-title'>
          <div aria-hidden className='contact-marquee'>
            <div className='contact-marquee-track'>
              {[0, 1].map(copy => (
                <span key={copy}>
                  Applied AI <i>/</i> Full-stack <i>/</i> Cybersecurity <i>/</i> Bengaluru <i>/</i>{' '}
                </span>
              ))}
            </div>
          </div>
          <div className='wrap contact-inner reveal'>
            <p className='label sec-index'>
              <span className='sec-num'>06</span>
              <span className='sec-rule' aria-hidden />
              Contact
            </p>
            <h2 id='contact-title' className='contact-title'>
              Have a project <br />
              <em>in mind?</em>
            </h2>
            <p className='contact-text'>
              For roles, collaborations or a question about my work, email me or message me on LinkedIn. Most of my
              code is in private repositories, so ask if you would like a walkthrough.
            </p>
            <a href={PROFILE.gmail} target='_blank' rel='noreferrer' className='contact-email u-link'>
              {PROFILE.email}
            </a>
            <div className='hero-actions'>
              <InkButton href={PROFILE.gmail} label='Email me' icon='external' variant='solid' external />
              <InkButton href={PROFILE.linkedin} label='LinkedIn' icon='external' external />
              <InkButton href={PROFILE.github} label='GitHub' icon='external' external />
            </div>
          </div>
        </section>
      </main>

      <footer className='footer'>
        <div className='wrap'>
          <p className='footer-name' aria-hidden>
            Vishesh Gupta
          </p>
          <div className='footer-row'>
            <p className='label'>© 2026 Vishesh Gupta · Bengaluru, India</p>
            <p className='label'>Built with Next.js · React · Tailwind CSS · Motion</p>
            <VisitorCount />
            <a href='#top' className='u-link label'>
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
      <Reveal />
    </>
  )
}
