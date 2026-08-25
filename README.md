# Ali Haider — Cybersecurity Portfolio

A dark, glassmorphic cybersecurity/developer portfolio built with React, Vite, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, Services,
                Testimonials, Contact, ContactInfo, SocialLinks,
                Footer, ScrollReveal
  data/         projects.js, skills.js, services.js, testimonials.js
  App.jsx       Assembles all sections
  main.jsx      React entry point
  index.css     Tailwind layers + design-system utilities
```

## Things to personalize before publishing

- `public/Ali_Haider_CV.pdf` is a placeholder — replace with your real resume.
- `src/data/testimonials.js` holds clearly-labeled demo testimonials — swap in real mentor/client feedback.
- `src/components/ContactInfo.jsx` and `SocialLinks.jsx` use placeholder email/social URLs — update with your real ones.
- `src/data/projects.js` GitHub links point to placeholder repo URLs — update to your actual repos.
- The contact form (`src/components/Contact.jsx`) currently simulates submission on the frontend only. To wire it to a real backend or email service (e.g. Formspree, EmailJS, a serverless function), replace the body of `simulateSubmit()` with a real `fetch()`/POST call — the resolve/reject contract used by the rest of the component stays the same.

## Notes

- No backend, database, or external API calls are required for the site to run.
- Skill bars, project cards, and section headers animate in with IntersectionObserver-based scroll reveals (see `ScrollReveal.jsx`) — no extra animation library needed.
- Colors, fonts, and motion tokens live in `tailwind.config.js` and `src/index.css` if you want to retheme.
