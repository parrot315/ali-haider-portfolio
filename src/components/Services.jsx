import {
  MonitorSmartphone,
  ShieldAlert,
  Radar,
  CloudCog,
  Workflow,
  ClipboardCheck,
  FileSearch,
} from 'lucide-react'
import { services } from '../data/services.js'
import ScrollReveal from './ScrollReveal.jsx'

const icons = {
  MonitorSmartphone,
  ShieldAlert,
  Radar,
  CloudCog,
  Workflow,
  ClipboardCheck,
  FileSearch,
}

const sizeClasses = {
  lg: 'sm:col-span-4 sm:row-span-2',
  md: 'sm:col-span-3',
  sm: 'sm:col-span-2',
}

export default function Services() {
  return (
    <section id="services" className="section-pad relative">
      <div className="container-max">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Services</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Where I can <span className="text-gradient">add value</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-6">
          {services.map((service, i) => {
            const Icon = icons[service.icon]
            return (
              <ScrollReveal
                key={service.id}
                className={sizeClasses[service.size]}
                delay={i * 60}
              >
                <div className="glass-card group flex h-full flex-col justify-between overflow-hidden p-7">
                  <div>
                    <div className="inline-flex rounded-xl bg-white/[0.04] p-3 text-signal-cyan transition-all duration-300 group-hover:bg-signal-cyan/15 group-hover:shadow-glow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-6 h-px w-0 bg-signal-gradient transition-all duration-500 group-hover:w-full" />
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
