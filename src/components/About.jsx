import { ShieldCheck, Eye, Cloud, ClipboardList } from 'lucide-react'
import ScrollReveal from './ScrollReveal.jsx'

const stats = [
  { value: '7+', label: 'Hands-on security projects' },
  { value: '3', label: 'Focus areas: SOC, Cloud, GRC' },
  { value: '10+', label: 'Tools used in practice' },
]

const cards = [
  {
    icon: Eye,
    title: 'Security Monitoring',
    description: 'Watching logs and alerts closely, and knowing what actually matters.',
  },
  {
    icon: ShieldCheck,
    title: 'SOC Experience',
    description: 'Hands-on with detection and triage workflows in a SOC-style setup.',
  },
  {
    icon: Cloud,
    title: 'Cloud Security',
    description: 'Reviewing AWS environments for misconfigurations and access risk.',
  },
  {
    icon: ClipboardList,
    title: 'GRC',
    description: 'Translating controls and frameworks into practical, documented risk.',
  },
]

const stack = [
  'Wazuh', 'ELK Stack', 'Python', 'C++', 'Linux', 'AWS', 'n8n', 'Wireshark', 'Git',
]

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-max">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">About</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Building a foundation in <span className="text-gradient">defensive security</span>
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:items-start">
          <ScrollReveal className="lg:col-span-2" delay={80}>
            <div className="glass-card gradient-border p-8">
              <p className="leading-relaxed text-ink-muted">
                I&rsquo;m a cybersecurity student focused on the parts of the
                field that involve watching, detecting, and responding —
                security monitoring, threat intelligence, and cloud security.
                I like building small automations that remove repetitive work
                from a SOC analyst&rsquo;s day, and I care about governance
                and risk as much as the technical controls themselves.
              </p>
              <p className="mt-4 leading-relaxed text-ink-muted">
                Most of what I know comes from building: setting up SIEM
                pipelines, auditing cloud configurations, and documenting
                findings the way a real security team would.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-xl font-bold text-signal-cyan sm:text-2xl">
                      {s.value}
                    </div>
                    <div className="mt-1 text-[11px] leading-tight text-ink-faint">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {stack.map((t) => (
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

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-3">
            {cards.map((card, i) => (
              <ScrollReveal key={card.title} delay={120 + i * 80}>
                <div className="glass-card group h-full p-6">
                  <div className="inline-flex rounded-xl bg-signal-cyan/10 p-3 text-signal-cyan transition-transform duration-300 group-hover:scale-110 group-hover:bg-signal-cyan/20">
                    <card.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {card.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
