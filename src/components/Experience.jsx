import { Briefcase, CheckCircle2 } from 'lucide-react'
import { experience } from '../data/experience.js'
import ScrollReveal from './ScrollReveal.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="container-max">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Experience</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Hands-on time in a <span className="text-gradient">real SOC</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 space-y-6">
          {experience.map((job, i) => (
            <ScrollReveal key={job.id} delay={i * 80}>
              <div className="glass-card gradient-border p-8 sm:p-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="inline-flex shrink-0 rounded-xl bg-signal-cyan/10 p-3 text-signal-cyan">
                      <Briefcase className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm text-signal-cyan">{job.org}</p>
                      <p className="mt-1 font-mono text-xs text-ink-faint">{job.period}</p>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink-muted">
                    <CheckCircle2 className="h-3.5 w-3.5 text-signal-cyan" aria-hidden="true" />
                    {job.status}
                  </span>
                </div>

                <p className="mt-6 leading-relaxed text-ink-muted">{job.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-cyan" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
