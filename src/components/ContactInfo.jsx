import { Mail, Phone, MapPin, Clock } from 'lucide-react'

const items = [
  {
    icon: Mail,
    label: 'Email',
    value: 'aliali862221@gmail.com',
    href: 'mailto:aliali862221@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+923040638886',
    href: 'tel:+923040638886',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Islamabad, Pakistan',
    href: null,
  },
  {
    icon: Clock,
    label: 'Availability',
    value: 'Open to internships',
    href: null,
  },
]

export default function ContactInfo() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
      {items.map((item) => {
        const Content = (
          <div className="glass-card group flex items-center gap-4 p-5">
            <div className="rounded-xl bg-signal-cyan/10 p-3 text-signal-cyan transition-transform duration-300 group-hover:scale-110">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-ink-faint">{item.label}</p>
              <p className="truncate text-sm text-ink">{item.value}</p>
            </div>
          </div>
        )

        return item.href ? (
          <a key={item.label} href={item.href} className="block">
            {Content}
          </a>
        ) : (
          <div key={item.label}>{Content}</div>
        )
      })}
    </div>
  )
}
