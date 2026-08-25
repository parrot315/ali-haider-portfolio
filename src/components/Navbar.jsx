import { useEffect, useState } from 'react'
import { Menu, X, TerminalSquare } from 'lucide-react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container-max px-4 sm:px-6 lg:px-8">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'border-line bg-void/70 shadow-card'
              : 'border-transparent bg-transparent'
          }`}
        >
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 font-mono text-sm font-semibold text-ink hover:text-signal-cyan transition-colors"
            aria-label="Go to top"
          >
            <TerminalSquare className="h-5 w-5 text-signal-cyan" aria-hidden="true" />
            <span>
              ali<span className="text-signal-cyan">@</span>haider
              <span className="animate-blink text-signal-cyan">_</span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-full px-4 py-2 font-body text-sm transition-colors duration-200 ${
                    active === link.id
                      ? 'text-signal-cyan'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  aria-current={active === link.id ? 'page' : undefined}
                >
                  {link.label}
                  {active === link.id && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-signal-gradient" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact') }} className="btn-primary hidden !px-5 !py-2 text-sm lg:inline-flex">
            Let&rsquo;s Talk
          </a>

          <button
            className="inline-flex items-center justify-center rounded-lg border border-line p-2 text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            open ? 'mt-2 max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <ul className="glass-card flex flex-col gap-1 p-3">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`block w-full rounded-xl px-4 py-3 text-left font-body text-sm transition-colors ${
                    active === link.id
                      ? 'bg-white/5 text-signal-cyan'
                      : 'text-ink-muted hover:bg-white/5 hover:text-ink'
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
