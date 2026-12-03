# Personal Portfolio Website

A responsive, interactive personal portfolio built with **Next.js (App Router)** and **React**.

## Features

- Seven pages: Home, About, Projects, Experience, Skills, Achievements, Contact
- Responsive layout for mobile, tablet and desktop (pure CSS)
- Reusable components: `Navbar`, `Footer`, `ProjectCard`, `Button`, `SectionHeading`, `SkillBar`, `Reveal`
- Light / dark theme switch (saved in `localStorage`, no flash on load)
- Contact form with live validation
- Project category filter, scroll-reveal animations, animated skill bars
- Icons from Lucide React

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Personalise it

All content lives in **`data/portfolio.js`**. Replace the placeholder name, links,
projects, experience, skills and achievements there. Nothing else needs editing.

Also update the resume link (`resumeUrl`) and the contact form submit handler
in `components/ContactForm.js` (see the comment there for a Formspree example).

## Project structure

```
app/
  layout.js            Root layout, theme script, navbar + footer
  globals.css          Design tokens, themes and responsive styles
  page.js              Home
  about/ projects/ experience/ skills/ achievements/ contact/
components/            Reusable UI components
data/portfolio.js      All portfolio content
```

## Deploy to GitHub and Vercel

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

Then go to https://vercel.com, choose **Add New → Project**, import the GitHub
repository and click **Deploy**. Vercel detects Next.js automatically. Every push
to `main` redeploys the site.
