import { useState } from 'react'
import Careers from './Carrers.jsx'
import HowWeBuild from './How_we_built.jsx'
import Insights from './Insights.jsx'
import Solutions from './Solutions.jsx'
import './Home.css'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'What we build', href: '#what-we-build' },
  { label: 'How we build', href: '#how-we-build' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Insights', href: '#insights' },
  { label: 'Careers', href: '#careers' },
]

const binaryColumns = Array.from({ length: 38 }, (_, column) =>
  Array.from({ length: 16 }, (_, row) =>
    (column * 7 + row * 11 + column * row) % 3 === 0 ? '0' : '1',
  ),
)

const capabilities = [
  {
    number: '01',
    title: 'AI-powered applications',
    description:
      'Purpose-built digital products that make everyday tasks simpler and more useful.',
  },
  {
    number: '02',
    title: 'Connected experiences',
    description:
      'Thoughtful services that bring people, local businesses, and technology closer together.',
  },
  {
    number: '03',
    title: 'Digital transformation',
    description:
      'Practical tools and platforms that help organizations adapt and move forward.',
  },
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <section className="hero" id="home">
        <div className="binary-field" aria-hidden="true">
          {binaryColumns.map((column, index) => (
            <span className="binary-column" key={index}>
              {column.map((digit, row) => (
                <i key={row}>{digit}</i>
              ))}
            </span>
          ))}
        </div>
        <div className="hero-grid" aria-hidden="true" />

        <header className="site-header">
          <a className="brand" href="#home" aria-label="S3 Datacom Solutions home" onClick={closeMenu}>
            <span className="brand-mark">S3</span>
            <span className="brand-copy">
              <span className="brand-name">S3 DATACOM SOLUTIONS</span>
              <span className="brand-tagline">CONNECT&nbsp; • &nbsp;INTEGRATE&nbsp; • &nbsp;TRANSFORM</span>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item, index) => (
              <a
                className={index === 0 ? 'is-active' : ''}
                href={item.href}
                key={item.label}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button header-cta" href="#contact">
            Talk to us <ArrowIcon />
          </a>
        </header>

        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">Technology for a more connected world</p>
          <h1>S3 DATACOM SOLUTIONS</h1>
          <p className="hero-motto">
            CONNECT <span>•</span> INTEGRATE <span>•</span> TRANSFORM
          </p>
          <p className="hero-description">
            AI-driven applications that simplify everyday life for citizens and give local
            businesses the tools to thrive. Built in Hyderabad, India.
          </p>
          <a className="button hero-cta" href="#contact">
            Talk to us <ArrowIcon />
          </a>
        </div>

        <a className="scroll-cue" href="#what-we-build">
          <span>SCROLL</span>
          <span className="scroll-line" aria-hidden="true" />
        </a>
        <div className="hero-vignette" aria-hidden="true" />
      </section>

      <section className="content-section capabilities-section" id="what-we-build">
        <div className="section-heading">
          <p className="eyebrow">What we build</p>
          <h2>Technology with people at its center.</h2>
          <p>
            We bring together ideas, engineering, and emerging technology to create digital
            experiences with a purpose.
          </p>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <span className="card-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
              <span className="card-accent" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <HowWeBuild />
      <Solutions />
      <Insights />
      <Careers />

      <footer className="contact-section" id="contact">
        <a className="brand footer-brand" href="#home" aria-label="S3 Datacom Solutions home">
          <span className="brand-mark">S3</span>
          <span className="brand-copy">
            <span className="brand-name">S3 DATACOM SOLUTIONS</span>
            <span className="brand-tagline">CONNECT&nbsp; • &nbsp;INTEGRATE&nbsp; • &nbsp;TRANSFORM</span>
          </span>
        </a>
        <div className="contact-copy">
          <p className="eyebrow">Talk to us</p>
          <h2>Have an idea? Let&apos;s make it real.</h2>
          <p>We&apos;re building thoughtful technology in Hyderabad, India.</p>
          <a className="contact-link" href="mailto:hello@s3datacom.com">
            hello@s3datacom.com <ArrowIcon />
          </a>
        </div>
        <p className="copyright">© S3 Datacom Solutions</p>
      </footer>
    </main>
  )
}

export default Home
