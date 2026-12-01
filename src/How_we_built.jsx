const steps = [
  'Understand the need',
  'Design with intent',
  "Build for what's next",
]

function HowWeBuild() {
  return (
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
        {steps.map((step, index) => (
          <div key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowWeBuild