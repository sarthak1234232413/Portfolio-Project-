# Sarthak Chavan — Portfolio

A premium, dark-themed React (Vite) portfolio with glassmorphism, an aurora background,
scroll animations, and a live GitHub stats section.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Before you deploy — a few things to finish

1. **Resume** — drop your resume PDF into `public/resume.pdf`. The "Resume" button in the
   Hero section links to `/resume.pdf`.

2. **EmailJS (Contact form)** — the contact form uses [EmailJS](https://www.emailjs.com) so
   messages land straight in your inbox with no backend. Create a free account, then in
   `src/components/Contact/Contact.jsx` replace:
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`
   - `EMAILJS_PUBLIC_KEY`

   with the values from your EmailJS dashboard. Your EmailJS template should expect these
   fields: `user_name`, `user_email`, `subject`, `message`.

3. **LinkedIn / email links** — search the project for `linkedin.com` and
   `sarthak@example.com` and swap in your real links.

4. **GitHub stats** — the GitHub section (`src/components/GitHub/GitHub.jsx`) pulls live data
   from the public GitHub REST API for the username `sarthak1234232413`. No key needed, but
   the public API is rate-limited (60 requests/hour per IP), so avoid refreshing it constantly
   while developing.

## Project structure

```
src/
├── assets/images/       → profile photo
├── components/          → one folder per section (Hero, About, Skills, Projects, ...)
├── data/                → editable content: skills.js, projects.js, content.js
├── hooks/                → useActiveSection (nav scroll-spy)
└── App.jsx, main.jsx, index.css
```

Most copy (About text, skill levels, project descriptions, testimonials, services) lives in
`src/data/` so you can update content without touching component code.

## Tech stack

React 18 · Vite · Framer Motion · React Icons · React Scroll · React Type Animation ·
React CountUp · EmailJS

## Deploying

This is a static Vite app, so it deploys cleanly to **Vercel**, **Netlify**, or **GitHub Pages**:

```bash
npm run build
```

Upload the generated `dist/` folder, or connect your GitHub repo directly to Vercel/Netlify
for automatic deploys.
