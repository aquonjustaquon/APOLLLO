import './App.css';

const BOOKING_URL: string | undefined = import.meta.env.VITE_BOOKING_URL;

const services = [
  {
    title: 'Connect your systems.',
    description: 'Get information moving between the tools you already use. Less copying, re-entering, and chasing updates.',
    detail: 'Orders · Inventory · Accounting',
    icon: 'connect',
  },
  {
    title: 'Take manual work off the list.',
    description: 'Turn repetitive handoffs and recurring reports into reliable workflows your team can run with.',
    detail: 'Handoffs · Reporting · Status updates',
    icon: 'automate',
  },
  {
    title: 'Build for the people doing the work.',
    description: 'Put a focused internal tool in your team’s hands, shaped around how the work actually happens.',
    detail: 'Operations · Warehouse · Field teams',
    icon: 'build',
  },
] as const;

const pilotSteps = [
  {
    title: 'Understand the workflow',
    description: 'Work alongside your team. Map the systems, handoffs, and exceptions. Pick one bottleneck together.',
  },
  {
    title: 'Build a working solution',
    description: 'Connect the right systems or build a focused tool. Test it against the real process in a test environment.',
  },
  {
    title: 'Put it to work',
    description: 'Measure the result, train your team, and leave you with a clear recommendation for what comes next.',
  },
];

// Reuse the reference image’s geometry in a compact brand mark.
function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 100 110" fill="currentColor" aria-hidden="true">
      <path d="M43 12 59 0v50h41v16H43V12ZM22 33l16-12v51h27v16H22V33ZM0 71l16-12v35h54V71h16v39H0V71Z" />
    </svg>
  );
}

// Illustrate each service without adding an icon dependency.
function ServiceIcon({ kind }: { kind: typeof services[number]['icon'] }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {kind === 'connect' && <>
        <rect x="5" y="17" width="13" height="14" rx="1" />
        <rect x="30" y="17" width="13" height="14" rx="1" />
        <path d="M18 24h12M11.5 17V8H24v9M36.5 31v9H24v-9" />
      </>}
      {kind === 'automate' && <>
        <path d="M9 17a17 17 0 0 1 30 0M39 31A17 17 0 0 1 9 31M9 8v9h9M39 40v-9h-9" />
        <path d="m26 14-8 12h7l-3 8 9-13h-7l2-7Z" />
      </>}
      {kind === 'build' && <>
        <rect x="5" y="8" width="38" height="32" rx="2" />
        <path d="M5 17h38M11 12.5h2M17 12.5h2M12 24h10v10H12zM28 25h8M28 31h8" />
      </>}
    </svg>
  );
}

// Keep navigation visible and usable at every screen size.
function Header() {
  return (
    <header className="site-header page-width">
      <a className="brand" href="#" aria-label="APOLLLO home">
        <BrandMark /><span>APOLLLO</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">What we do</a>
        <a href="#pilot">The pilot</a>
        <a className="nav-contact" href="#contact">Let’s talk</a>
      </nav>
    </header>
  );
}

// Introduce the business with the original APOLLLO artwork.
function Hero() {
  return (
    <section className="hero page-width" aria-labelledby="hero-title">
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow">Custom solutions. Built for your business.</p>
          <h1 id="hero-title">Moving <em>forward.</em><br />Together.</h1>
          <p className="hero-description">
            We work alongside your operations team to automate everyday work,
            connect your systems, and build for what’s next.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="button button-light">Let’s talk about your workflow</a>
            <a href="#pilot" className="text-link">Explore the two-week pilot</a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="art-frame"><img src="/APOLLLO.PNG" alt="" fetchPriority="high" /></div>
          <span className="visual-caption">Built to move your business forward.</span>
        </div>
      </div>
      <div className="hero-footnote">
        <span>Understand the work. Build the solution. See it through.</span>
        <span>Forward deployed engineering</span>
      </div>
    </section>
  );
}

// Describe practical services without claiming unverified customer results.
function Services() {
  return (
    <section className="services light-section" id="work" aria-labelledby="services-title">
      <div className="page-width">
        <div className="section-intro">
          <p className="eyebrow">What we do</p>
          <div>
            <h2 id="services-title">Your tools should work together.<br /><span>So your team can work more efficiently.</span></h2>
            <p>For logistics, warehousing, field services, and the teams keeping business moving.</p>
          </div>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.title}>
              <div className="service-icon"><ServiceIcon kind={service.icon} /></div>
              <h3>{service.title}</h3>
              <div className="service-description">
                <p>{service.description}</p><span>{service.detail}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// Explain the outcomes and narrow scope of the first engagement.
function PilotOverview() {
  return (
    <div className="pilot-overview">
      <p className="eyebrow">A small start. A useful result.</p>
      <h2 id="pilot-title">One workflow.<br />Two weeks.<br /><em>Real progress.</em></h2>
      <p>
        A focused workflow and integration pilot. We find one friction point with your team,
        build a working solution, and help you decide what’s next.
      </p>
      <a className="button button-light" href="#contact">Find your first project</a>
      <p className="pilot-scope">A clear scope, agreed together before we begin.</p>
    </div>
  );
}

// Show the progression from observing the work through adoption.
function Pilot() {
  return (
    <section className="pilot page-width" id="pilot" aria-labelledby="pilot-title">
      <PilotOverview />
      <div className="pilot-process">
        <div className="process-label"><span>The two-week pilot</span><span>From discovery to handover</span></div>
        {pilotSteps.map((step) => (
          <article className="process-step" key={step.title}>
            <span className="step-marker" aria-hidden="true" />
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
          </article>
        ))}
        <div className="pilot-deliverable">
          <BrandMark /><p>You leave with a working result,<br /><strong>and a clear next step.</strong></p>
        </div>
      </div>
    </section>
  );
}

// Connect to the business’s booking service once its URL is configured.
function Contact() {
  return (
    <section className="contact light-section" id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-inner">
        <div>
          <p className="eyebrow">Let’s get to work</p>
          <h2 id="contact-title">Where does the<br />work <em>get stuck?</em></h2>
        </div>
        <div className="contact-copy">
          <p>A spreadsheet everyone updates by hand? Systems that don’t talk? Start with the thing slowing your team down.</p>
          {BOOKING_URL
            ? <a href={BOOKING_URL} className="button button-dark" target="_blank" rel="noopener noreferrer">Book a conversation</a>
            : <span className="booking-soon">Booking link coming soon</span>}
          <span>One conversation. A practical place to start.</span>
        </div>
      </div>
    </section>
  );
}

// Compose the focused, single-page business website.
function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main"><Hero /><Services /><Pilot /><Contact /></main>
      <footer className="site-footer page-width">
        <a className="brand" href="#" aria-label="APOLLLO home"><BrandMark /><span>APOLLLO</span></a>
        <p>Practical software. Forward motion.</p>
        <span>© {new Date().getFullYear()} APOLLLO</span>
      </footer>
    </>
  );
}

export default App;
