import { useEffect, useRef, useState } from 'react'
import { skillCategories } from '../data/skills.js'
import ScrollReveal from './ScrollReveal.jsx'

const accentMap = {
  cyan: { bar: 'bg-signal-cyan', text: 'text-signal-cyan' },
  blue: { bar: 'bg-signal-blue', text: 'text-signal-blue' },
  violet: { bar: 'bg-signal-violet', text: 'text-signal-violet' },
}

function SkillBar({ name, level, accent, delay }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm text-ink">{name}</span>
        <span className={`font-mono text-xs ${accentMap[accent].text}`}>
          {inView ? level : 0}%
        </span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${name} proficiency`}
      >
        <div
          className={`h-full rounded-full ${accentMap[accent].bar} transition-all ease-out`}
          style={{
            width: inView ? `${level}%` : '0%',
            transitionDuration: '1100ms',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="pointer-events-none absolute inset-0 bg-grid-faint bg-grid opacity-40 [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_0%,transparent_70%)]" />
      <div className="container-max relative">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Skills</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Toolkit built for <span className="text-gradient">real workflows</span>
          </h2>
          <p className="mt-4 text-ink-muted">
            Self-assessed proficiency from hands-on project work — not
            official certification scores.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {skillCategories.map((category, ci) => (
            <ScrollReveal key={category.id} delay={ci * 100}>
              <div className="glass-card h-full p-7">
                <div className="mb-6 flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${accentMap[category.accent].bar}`}
                  />
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
                    {category.label}
                  </h3>
                </div>
                <div className="space-y-5">
                  {category.skills.map((skill, si) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      accent={category.accent}
                      delay={si * 90}
                    />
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
