import { Github, Linkedin } from 'lucide-react'

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/parrot315' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/ali-haider-57901a383' },
]

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex gap-3 ${className}`}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={social.label}
          className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/[0.03] text-ink-muted transition-all duration-300 hover:-translate-y-1 hover:border-signal-cyan/40 hover:text-signal-cyan hover:shadow-glow"
        >
          <social.icon className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </div>
  )
}
