import { Heart, TerminalSquare } from 'lucide-react'
import SocialLinks from './SocialLinks.jsx'

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const focusAreas = ['SOC Operations', 'Cloud Security', 'Threat Intelligence', 'GRC']

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="relative border-t border-line">
      <div className="container-max px-6 py-16 sm:px-10 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-ink">
              <TerminalSquare className="h-5 w-5 text-signal-cyan" aria-hidden="true" />
              ali@haider
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
              Cybersecurity student focused on SOC operations, cloud security,
              and GRC — building projects that mirror real security workflows.
            </p>
            <SocialLinks className="mt-5" />
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-ink">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-sm text-ink-muted transition-colors hover:text-signal-cyan"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-ink">Focus Areas</h3>
            <ul className="mt-4 space-y-2.5">
              {focusAreas.map((area) => (
                <li key={area} className="text-sm text-ink-muted">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-ink">Get In Touch</h3>
            <a
              href="mailto:aliali862221@gmail.com"
              className="mt-4 block text-sm text-ink-muted transition-colors hover:text-signal-cyan"
            >
              aliali862221@gmail.com
            </a>
            <p className="mt-2.5 text-sm text-ink-muted">Islamabad, Pakistan</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-center text-xs text-ink-faint sm:text-left">
            &copy; {year} Ali Haider. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-ink-faint">
  Made by Ali Haider
  <Heart
    className="h-3.5 w-3.5 fill-signal-cyan text-signal-cyan animate-pulse"
    aria-hidden="true"
  />
  using React &amp; Tailwind CSS
</p>
</div>
      </div>
    </footer>
  )
}