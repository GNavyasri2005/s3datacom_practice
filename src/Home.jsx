import { useState } from 'react'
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

      <section className="content-section approach-section" id="how-we-build">
        <div className="approach-copy">
          <p className="eyebrow">How we build</p>
          <h2>From a clear idea to a better everyday.</h2>
          <p>
            We start by understanding the people and challenges behind every project. Then we
            shape, build, and refine solutions around what matters most.
          </p>
        </div>
        <div className="approach-steps">
          <div><span>01</span><p>Understand the need</p></div>
          <div><span>02</span><p>Design with intent</p></div>
          <div><span>03</span><p>Build for what&apos;s next</p></div>
        </div>
      </section>

      <section className="content-section solutions-section" id="solutions">
        <p className="eyebrow">Solutions</p>
        <h2>Useful technology. Real-world impact.</h2>
        <p>
          We focus on accessible, intelligent applications that help communities and businesses
          make the most of a connected world.
        </p>
        <a className="text-link" href="#contact">Let&apos;s explore what&apos;s possible <ArrowIcon /></a>
      </section>

      <section className="content-section insights-section" id="insights">
        <div>
          <p className="eyebrow">Insights</p>
          <h2>Ideas for a more connected future.</h2>
        </div>
        <p>
          Technology keeps changing. Our focus stays on how it can make services more helpful,
          businesses more resilient, and everyday life a little simpler.
        </p>
      </section>

      <section className="careers-section" id="careers">
        <div>
          <p className="eyebrow">Careers</p>
          <h2>Build what comes next with us.</h2>
          <p>Bring your curiosity and help create technology that makes a difference.</p>
        </div>
        <a className="button button-outline" href="#contact">Start a conversation <ArrowIcon /></a>
      </section>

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
