import { useEffect, useMemo, useRef, useState } from 'react'
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import { projects, projectCategories } from '../data/projects.js'
import ScrollReveal from './ScrollReveal.jsx'

function ProjectCard({ project }) {
  return (
    <div className="glass-card group flex h-full min-w-[280px] max-w-[380px] flex-1 snap-start flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-full border border-signal-cyan/30 bg-signal-cyan/10 px-3 py-1 font-mono text-[11px] text-signal-cyan">
          {project.category}
        </span>
        <div className="flex gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="rounded-lg border border-line p-2 text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} live demo`}
              className="rounded-lg border border-line p-2 text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold text-ink transition-colors group-hover:text-signal-cyan">
        {project.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-ink-faint"
          >
            {t}
          </span>
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
        {project.metrics.map((m) => (
          <div key={m.label}>
            <dt className="text-[10px] uppercase tracking-wide text-ink-faint">{m.label}</dt>
            <dd className="mt-0.5 font-mono text-sm text-signal-cyan">{m.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [page, setPage] = useState(0)
  const trackRef = useRef(null)

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  useEffect(() => {
    setPage(0)
    trackRef.current?.scrollTo({ left: 0 })
  }, [activeCategory])

  const scrollToPage = (index) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(index, filtered.length - 1))
    const card = track.children[clamped]
    if (card) {
      track.scrollTo({ left: card.offsetLeft - 8, behavior: 'smooth' })
    }
    setPage(clamped)
  }

  return (
    <section id="projects" className="section-pad relative">
      <div className="container-max">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Projects</p>
          <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
            Security work I&rsquo;ve <span className="text-gradient">actually built</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full border px-4 py-2 font-mono text-xs transition-all duration-200 ${
                  activeCategory === cat
                    ? 'border-signal-cyan/40 bg-signal-cyan/10 text-signal-cyan'
                    : 'border-line text-ink-muted hover:border-signal-cyan/20 hover:text-ink'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="relative mt-12">
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          >
            {filtered.map((project) => (
              <ScrollReveal key={project.id} className="flex">
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>

          {filtered.length > 1 && (
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                onClick={() => scrollToPage(page - 1)}
                aria-label="Previous project"
                className="rounded-full border border-line p-2 text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex gap-2">
                {filtered.map((p, i) => (
                  <button
                    key={p.id}
                    onClick={() => scrollToPage(i)}
                    aria-label={`Go to ${p.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === page ? 'w-6 bg-signal-cyan' : 'w-1.5 bg-white/15 hover:bg-white/30'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => scrollToPage(page + 1)}
                aria-label="Next project"
                className="rounded-full border border-line p-2 text-ink-muted transition-colors hover:border-signal-cyan/40 hover:text-signal-cyan"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
