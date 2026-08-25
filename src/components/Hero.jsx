import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react'

const stats = [
  { value: '7+', label: 'Security Projects' },
  { value: '3', label: 'Core Focus Areas' },
  { value: '10+', label: 'Tools & Platforms' },
]

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
    >
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,#000_10%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-radial-glow blur-2xl" />
      <div className="pointer-events-none absolute top-24 right-[8%] h-40 w-40 animate-float rounded-full bg-signal-violet/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-[6%] h-52 w-52 animate-float rounded-full bg-signal-blue/10 blur-3xl [animation-delay:1.5s]" />

      <div className="container-max relative z-10 px-6 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="glass mx-auto mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
            </span>
            <span className="font-mono text-xs tracking-wide text-ink-muted">
              open to internship &amp; entry-level SOC roles
            </span>
          </div>

          <div className="gradient-border mx-auto mb-8 inline-block rounded-full p-[1.5px]">
            <div className="rounded-full bg-void px-5 py-1.5 font-mono text-xs tracking-[0.2em] text-signal-cyan">
              WELCOME TO MY TERMINAL
            </div>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Hi, I&rsquo;m <span className="text-gradient">Ali Haider</span>
          </h1>

          <p className="mt-4 font-mono text-base text-signal-cyan sm:text-lg">
            Cybersecurity Student <span className="text-ink-faint">/</span> SOC{' '}
            <span className="text-ink-faint">/</span> Cloud Security{' '}
            <span className="text-ink-faint">/</span> GRC
          </p>

          <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-ink-muted sm:text-lg">
            Cybersecurity student passionate about SOC operations, threat
            detection, cloud security, automation, and governance, risk, and
            compliance.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button onClick={() => scrollTo('projects')} className="btn-primary">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => scrollTo('contact')} className="btn-secondary">
              <Mail className="h-4 w-4" />
              Contact Me
            </button>
            <a
              href="/Ali_Haider_CV.pdf"
              download
              className="btn-secondary !border-signal-violet/30"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <dl className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card px-3 py-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <button
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-ink-faint transition-colors hover:text-signal-cyan"
      >
        <ChevronDown className="h-6 w-6" />
      </button>
    </section>
  )
}
