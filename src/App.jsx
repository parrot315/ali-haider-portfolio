import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import ContactInfo from './components/ContactInfo.jsx'
import SocialLinks from './components/SocialLinks.jsx'
import Footer from './components/Footer.jsx'
import ScrollReveal from './components/ScrollReveal.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />

        <section id="contact" className="section-pad relative">
          <div className="container-max">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Let&rsquo;s <span className="text-gradient">talk security</span>
              </h2>
              <p className="mt-4 text-ink-muted">
                Have an internship opening or a project in mind? Send a
                message and I&rsquo;ll get back to you.
              </p>
            </ScrollReveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-5">
              <ScrollReveal delay={80} className="lg:col-span-3">
                <Contact />
              </ScrollReveal>

              <ScrollReveal delay={140} className="flex flex-col gap-6 lg:col-span-2">
                <ContactInfo />
                <div className="glass-card p-5">
                  <p className="mb-4 text-[11px] uppercase tracking-wide text-ink-faint">
                    Find me elsewhere
                  </p>
                  <SocialLinks />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
