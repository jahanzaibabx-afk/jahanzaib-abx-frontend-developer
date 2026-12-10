import { useEffect, useRef, useState } from 'react'
import './App.css'

const CURRENT_YEAR = new Date().getFullYear()
const RESUME_PDF_URL = '/resume/jahanzaib_ahmad_resume.pdf'
const RESUME_FILENAME = 'jahanzaib_ahmad_resume.pdf'
const GMAIL_COMPOSE_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=jahanzaibabx%40gmail.com'
const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/jahanzaib-abx-8b21a5455'
const PORTFOLIO_INTRO_KEY = 'portfolio-intro-played'

function shouldPlayPortfolioIntro() {
  try {
    const hasPlayed = window.sessionStorage.getItem(PORTFOLIO_INTRO_KEY) === 'true'
    const navigationType = window.performance.getEntriesByType('navigation')[0]?.type
    return !hasPlayed || navigationType !== 'reload'
  } catch (error) {
    console.warn('Could not read the portfolio intro state:', error)
    return false
  }
}

function BrandMark({ compact = false }) {
  return (
    <span className={`brand ${compact ? 'brand--compact' : ''}`} aria-label="Jahanzaib ABX, Frontend Developer">
      <img
        className="brand__mark"
        src="/logo-dark.svg"
        width="42"
        height="42"
        alt=""
        aria-hidden="true"
      />
      <span className="brand__copy">
        <strong>Jahanzaib ABX</strong>
        <small>Frontend Developer</small>
      </span>
    </span>
  )
}

function Arrow({ diagonal = false }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      {diagonal ? (
        <path d="M5 15 15 5M7 5h8v8" />
      ) : (
        <path d="M3 10h14M12 5l5 5-5 5" />
      )}
    </svg>
  )
}

function GmailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 6.5V18" fill="none" stroke="#4285f4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M3.5 6.5 12 12.7l8.5-6.2" fill="none" stroke="#ea4335" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.5 6.5V18" fill="none" stroke="#34a853" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M3.5 18h17" fill="none" stroke="#fbbc04" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2" />
      <circle cx="6.2" cy="7" r="1.6" fill="#fff" />
      <path d="M4.8 9.5h2.9v9.1H4.8zM10 9.5h2.8v1.2h.04c.4-.76 1.39-1.55 2.86-1.55 3.06 0 3.63 2.02 3.63 4.65v4.8h-2.92v-4.26c0-1.02-.02-2.34-1.43-2.34-1.43 0-1.65 1.12-1.65 2.27v4.33H10z" fill="#fff" />
    </svg>
  )
}

function SectionIcon({ section }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    projects: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M8 6.5h.01M11 6.5h.01" /></>,
    services: <><rect x="3" y="3" width="8" height="8" rx="2" /><rect x="13" y="3" width="8" height="8" rx="2" /><rect x="3" y="13" width="8" height="8" rx="2" /><rect x="13" y="13" width="8" height="8" rx="2" /></>,
    about: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    resume: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
    contact: <><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.9A8.5 8.5 0 1 1 21 11.5Z" /></>,
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[section]}</svg>
}

function ResumeDownloadButton() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadMessage, setDownloadMessage] = useState('')

  const handleDownload = async () => {
    if (isDownloading) return

    setIsDownloading(true)
    setDownloadMessage('Preparing your download…')
    let objectUrl

    try {
      const response = await fetch(RESUME_PDF_URL)
      const contentType = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase()

      if (!response.ok) throw new Error(`The PDF request failed with status ${response.status}.`)
      if (contentType !== 'application/pdf') throw new Error('The server did not return a PDF.')

      objectUrl = URL.createObjectURL(await response.blob())
      const link = document.createElement('a')
      link.href = objectUrl
      link.download = RESUME_FILENAME
      link.hidden = true
      document.body.append(link)
      link.click()
      link.remove()
      setDownloadMessage('Download started. If it does not appear, use “Open in new tab”.')
    } catch (error) {
      console.error('Résumé download failed:', error)
      setDownloadMessage('Download failed. Use “Open in new tab” to view or save the PDF.')
    } finally {
      if (objectUrl) window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
      setIsDownloading(false)
    }
  }

  return (
    <div className="resume-download-group">
      <button
        className="button button--primary resume-download-button"
        type="button"
        aria-label="Download Jahanzaib Ahmad's résumé PDF"
        aria-busy={isDownloading}
        disabled={isDownloading}
        onClick={handleDownload}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 2v11m0 0 4-4m-4 4-4-4M3 15v3h14v-3" />
        </svg>
        {isDownloading ? 'Preparing…' : 'Download PDF'}
      </button>
      {downloadMessage && <p className="resume-download-status" role="status">{downloadMessage}</p>}
    </div>
  )
}

function PortfolioIntro({ onComplete }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-intro"
      aria-labelledby="portfolio-intro-title"
      aria-describedby="portfolio-intro-message"
      tabIndex={-1}
    >
      <div className="portfolio-intro__content">
        <BrandMark compact />
        <h1 id="portfolio-intro-title">Welcome to my portfolio</h1>
        <p id="portfolio-intro-message" role="status">Loading your experience</p>
        <div className="portfolio-intro__route" aria-hidden="true">
          <span className="portfolio-intro__track" />
          <span className="portfolio-intro__progress" />
          <span className="portfolio-intro__train" onAnimationEnd={onComplete}>
            <svg viewBox="0 0 76 40">
              <path d="M6 8h39c11 0 19 6 25 16l5 5v3H6a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5Z" />
              <path className="portfolio-intro__window" d="M9 13h10v8H9zm14 0h10v8H23zm14 0h8c5 0 9 3 12 8H37z" />
              <path className="portfolio-intro__front" d="M58 25h10l6 4v3H58z" />
              <circle cx="17" cy="33" r="3" />
              <circle cx="57" cy="33" r="3" />
            </svg>
          </span>
        </div>
      </div>
    </dialog>
  )
}

const projects = [
  {
    number: '01',
    name: 'Noble Smart Academy',
    category: 'Existing Web Project',
    description: 'A structured academy website that presents educational information clearly and helps visitors find the right next step.',
    tech: ['React', 'Responsive UI'],
    demo: 'https://noble-smart-academy-by-asim.vercel.app/',
  },
  {
    number: '02',
    name: 'Jahanzaib Portfolio',
    category: 'Existing Personal Website',
    description: 'A previous portfolio experience presenting frontend work, technical skills, and a direct route for project enquiries.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demo: 'https://jahanzaib-jamstack-developer.vercel.app',
  },
  {
    number: '03',
    name: 'Local Commerce',
    category: 'Concept Project',
    description: 'A focused storefront concept designed to make local products easy to browse, compare, and enquire about.',
    tech: ['React', 'UI System'],
  },
]

const services = [
  {
    number: '01',
    title: 'Business Websites',
    text: 'Clear, responsive websites that present a business professionally and guide visitors toward a specific action.',
  },
  {
    number: '02',
    title: 'Landing Pages',
    text: 'Focused page experiences for products, campaigns, and services with deliberate hierarchy and strong calls to action.',
  },
  {
    number: '03',
    title: 'Responsive UI Development',
    text: 'Accessible interfaces that remain consistent and usable across phones, tablets, laptops, and large displays.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isIntroPlaying, setIsIntroPlaying] = useState(shouldPlayPortfolioIntro)
  const [isPageBlurVisible, setIsPageBlurVisible] = useState(false)
  const menuButtonRef = useRef(null)
  const pointerGlowRef = useRef(null)

  useEffect(() => {
    const handlePageShow = (event) => {
      if (event.persisted) {
        setIsPageBlurVisible(false)
        setIsIntroPlaying(true)
      }
    }

    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  useEffect(() => {
    if (!isIntroPlaying) return
    try {
      window.sessionStorage.setItem(PORTFOLIO_INTRO_KEY, 'true')
    } catch (error) {
      console.warn('Could not save the portfolio intro state:', error)
    }
  }, [isIntroPlaying])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -55%', threshold: [0.1, 0.4, 0.7] },
    )

    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible')
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))

    return () => {
      observer.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    if (!menuOpen) return
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const glow = pointerGlowRef.current
    if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let hideTimer
    const showAt = (x, y) => {
      window.clearTimeout(hideTimer)
      glow.style.setProperty('--pointer-x', `${x}px`)
      glow.style.setProperty('--pointer-y', `${y}px`)
      glow.classList.add('is-visible')
    }
    const hideAfterTouch = (event) => {
      if (event.pointerType && event.pointerType !== 'touch') return
      window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => glow.classList.remove('is-visible'), 220)
    }
    const handlePointerMove = (event) => {
      if (event.pointerType !== 'touch') showAt(event.clientX, event.clientY)
    }
    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') showAt(event.clientX, event.clientY)
    }
    const handleTouchMove = (event) => {
      const touch = event.touches[0]
      if (touch) showAt(touch.clientX, touch.clientY)
    }
    const handlePointerOut = (event) => {
      if (event.pointerType === 'mouse' && event.relatedTarget === null) {
        glow.classList.remove('is-visible')
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointerup', hideAfterTouch, { passive: true })
    window.addEventListener('pointercancel', hideAfterTouch, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', hideAfterTouch, { passive: true })
    window.addEventListener('touchcancel', hideAfterTouch, { passive: true })
    document.addEventListener('pointerout', handlePointerOut)

    return () => {
      window.clearTimeout(hideTimer)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', hideAfterTouch)
      window.removeEventListener('pointercancel', hideAfterTouch)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', hideAfterTouch)
      window.removeEventListener('touchcancel', hideAfterTouch)
      document.removeEventListener('pointerout', handlePointerOut)
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const completeIntro = () => {
    setIsIntroPlaying(false)
    setIsPageBlurVisible(true)
  }

  const navItems = [
    ['home', 'Home'],
    ['projects', 'Work'],
    ['services', 'Services'],
    ['about', 'About'],
    ['resume', 'Resume'],
    ['contact', 'Contact'],
  ]

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div ref={pointerGlowRef} className="pointer-glow" aria-hidden="true" />
      {isIntroPlaying && <PortfolioIntro onComplete={completeIntro} />}
      {isPageBlurVisible && (
        <div
          className="page-blur-reveal"
          aria-hidden="true"
          onAnimationEnd={() => setIsPageBlurVisible(false)}
        />
      )}
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-link" href="#home" aria-label="Jahanzaib ABX — return home" onClick={closeMenu}>
            <BrandMark />
          </a>
          <button
            ref={menuButtonRef}
            className="menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
          <nav id="primary-navigation" className={`primary-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            <ul>
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <a className={activeSection === id ? 'is-active' : ''} href={`#${id}`} onClick={closeMenu}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="header-contact" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <Arrow />
            </a>
          </nav>
          <nav className="header-social-actions" aria-label="Contact links">
            <a
              className="header-social-link orbit-light"
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Compose a Gmail message to jahanzaibabx@gmail.com"
              title="Gmail"
            >
              <GmailIcon />
            </a>
            <a
              className="header-social-link orbit-light"
              href={LINKEDIN_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Jahanzaib Ahmad's LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon />
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero__decorations" aria-hidden="true">
            <span className="hero__icon hero__icon--code">
              <svg viewBox="0 0 24 24"><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5" /></svg>
            </span>
            <span className="hero__icon hero__icon--grid">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
            </span>
            <span className="hero__icon hero__icon--browser">
              <svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>
            </span>
            <span className="hero__icon hero__icon--terminal">
              <svg viewBox="0 0 24 24"><rect x="2.5" y="3.5" width="19" height="17" rx="2" /><path d="m7 9 3 3-3 3M13 15h4" /></svg>
            </span>
            <span className="hero__icon hero__icon--cursor">
              <svg viewBox="0 0 24 24"><path d="m4 3 7.5 17 2.5-7 7-2.5L4 3Z" /></svg>
            </span>
            <span className="hero__icon hero__icon--globe">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
            </span>
          </div>
          <div className="hero__content">
            <figure className="hero__portrait orbit-light">
              <img
                src="/jahanzaib-ahmad.jpg"
                width="400"
                height="386"
                alt="Jahanzaib Ahmad, Frontend Developer"
                fetchPriority="high"
              />
            </figure>
            <p className="hero__eyebrow">Frontend Developer</p>
            <h1 id="hero-title">Hello, I&apos;m <span>Jahanzaib Ahmad.</span></h1>
            <p className="hero__subtitle">
              I build <strong>High-Quality Websites</strong> for Growing Businesses.
            </p>
            <p className="hero__lead">
              I&apos;m Jahanzaib ABX, a frontend developer focused on building responsive business websites and modern web interfaces that communicate clearly and help customers take action.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#contact">Start a Project <Arrow /></a>
              <a className="button button--ghost" href="#projects">Explore My Work <Arrow /></a>
            </div>
          </div>
          <a className="hero__scroll" href="#projects" aria-label="Scroll to featured projects">
            <span>Selected work</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <div className="profile-prompt">
          <a className="orbit-light" href="#projects">
            <span className="profile-prompt__icon"><SectionIcon section="projects" /></span>
            <span className="profile-prompt__copy">
              Looking for a clear, responsive website?
              <small>See selected projects and frontend work</small>
            </span>
            <svg className="profile-prompt__arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </a>
        </div>

        <section id="projects" className="section projects" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">01 / Featured work</p>
            <h2 id="projects-title">Projects built to be clear and useful.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className={`project-card project-card--${index + 1} orbit-light`} data-reveal key={project.name}>
                <div className="project-card__visual" aria-hidden="true">
                  <div className="browser-frame">
                    <div className="browser-frame__bar"><i /><i /><i /></div>
                    {index === 0 && (
                      <div className="noble-preview">
                        <span className="noble-preview__nav" />
                        <strong>NOBLE</strong>
                        <span className="noble-preview__line" />
                        <span className="noble-preview__line noble-preview__line--short" />
                        <i />
                      </div>
                    )}
                    {index === 1 && (
                      <div className="portfolio-preview">
                        <b>JA</b>
                        <span /><span /><span />
                        <i />
                      </div>
                    )}
                    {index === 2 && (
                      <div className="commerce-preview">
                        <span className="commerce-preview__title" />
                        <i /><i /><i />
                      </div>
                    )}
                  </div>
                  <span className="project-card__number">{project.number}</span>
                </div>
                <div className="project-card__body">
                  <p className="project-card__category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <ul className="tech-list" aria-label="Technologies used">
                    {project.tech.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.demo ? (
                    <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
                      View live project <Arrow diagonal />
                    </a>
                  ) : (
                    <span className="text-link text-link--muted">Concept only</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section services" aria-labelledby="services-title">
          <div className="section-heading section-heading--light" data-reveal>
            <p className="section-kicker">02 / Services</p>
            <h2 id="services-title">Frontend work with purpose.</h2>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row orbit-light" data-reveal key={service.number}>
                <span>{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Ask about ${service.title}`}><Arrow /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section process" aria-labelledby="process-title">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">03 / Process</p>
            <h2 id="process-title">A straightforward path from idea to delivery.</h2>
          </div>
          <ol className="process-grid">
            {[
              ['Discovery', 'Understand the business, audience, and project requirements.'],
              ['Design', 'Plan the layout, content hierarchy, and user experience.'],
              ['Development', 'Build the responsive frontend with clean, maintainable code.'],
              ['Testing & Delivery', 'Verify functionality, prepare deployment, and refine the final details.'],
            ].map(([title, text], index) => (
              <li className="orbit-light" data-reveal key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="about__visual" data-reveal aria-hidden="true">
            <div className="about__frame orbit-light">
              <div className="about__monogram">J</div>
              <span className="about__line about__line--one" />
              <span className="about__line about__line--two" />
              <span className="about__line about__line--three" />
            </div>
          </div>
          <div className="about__copy orbit-light" data-reveal>
            <p className="section-kicker">04 / About</p>
            <h2 id="about-title">A frontend developer with a detail-first approach.</h2>
            <p>
              I build responsive websites and modern web interfaces with a focus on clarity, usability, and considered implementation. My approach combines visual structure with practical frontend work, from layout and interaction to testing and delivery.
            </p>
            <p>
              I pay close attention to small details that shape the overall experience: readable typography, predictable navigation, accessible controls, and layouts that adapt naturally across screen sizes.
            </p>
            <a className="text-link" href="#contact">Start a conversation <Arrow /></a>
          </div>
        </section>

        <section id="resume" className="section resume" aria-labelledby="resume-title">
          <div className="section-heading" data-reveal>
            <p className="section-kicker">05 / Resume</p>
            <h2 id="resume-title">My résumé, in full.</h2>
          </div>
          <p className="resume-intro" data-reveal>
            Preview the original one-page PDF here, or open it separately using your browser&apos;s PDF controls.
          </p>
          <div className="resume-shell orbit-light" data-reveal>
            <div className="resume-toolbar">
              <div className="resume-document">
                <span className="resume-document__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M8 13h8M8 17h8" />
                  </svg>
                </span>
                <span className="resume-document__copy">
                  <strong>Jahanzaib Ahmad</strong>
                  <small>Frontend Developer · PDF · 1 page · 73 KB</small>
                </span>
              </div>
              <div className="resume-actions">
                <ResumeDownloadButton />
                <a
                  className="button button--ghost resume-open"
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Jahanzaib Ahmad's résumé PDF in a new tab"
                >
                  Open in new tab <Arrow diagonal />
                </a>
              </div>
            </div>
            <div className="resume-viewer">
              <iframe
                src={RESUME_PDF_URL}
                title="Jahanzaib Ahmad résumé PDF preview"
                loading="lazy"
              >
                <p>
                  Inline preview is unavailable. <a href={RESUME_PDF_URL}>Open the PDF directly</a>.
                </p>
              </iframe>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="contact__intro orbit-light" data-reveal>
            <p className="section-kicker">06 / Contact</p>
            <h2 id="contact-title">Have a project in mind? Let&apos;s discuss it.</h2>
            <p>Choose the way you&apos;d like to get in touch. Gmail opens a draft addressed to me, or connect with me on LinkedIn.</p>
          </div>
          <div className="contact-links">
            <a
              className="contact-link orbit-light"
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Compose a Gmail message to jahanzaibabx@gmail.com"
              data-reveal
            >
              <span className="contact-link__icon"><GmailIcon /></span>
              <span className="contact-link__copy">
                <strong>Gmail</strong>
                <small>jahanzaibabx@gmail.com</small>
              </span>
              <Arrow diagonal />
            </a>
            <a
              className="contact-link orbit-light"
              href={LINKEDIN_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Jahanzaib Ahmad's LinkedIn profile"
              data-reveal
            >
              <span className="contact-link__icon"><LinkedInIcon /></span>
              <span className="contact-link__copy">
                <strong>LinkedIn</strong>
                <small>Connect with me on LinkedIn</small>
              </span>
              <Arrow diagonal />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer__main">
          <BrandMark compact />
          <nav aria-label="Footer navigation">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#resume">Resume</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="footer__bottom">
          <p>© {CURRENT_YEAR} Jahanzaib ABX</p>
          <a href="#home">Back to top <Arrow /></a>
        </div>
      </footer>
      <nav className="mobile-nav" aria-label="Mobile section navigation">
        {navItems.map(([id, label]) => (
          <a className={activeSection === id ? 'is-active' : ''} href={`#${id}`} key={id}>
            <SectionIcon section={id} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  )
}

export default App
