# Vinodhini S: AI Engineer Portfolio

React + Vite portfolio, ready for GitHub Pages.

## Go-live checklist (AI Engineer job search)
Placeholders marked `draft: true` in `src/data.js` are **hidden on the live site**, so nothing invented is shown to recruiters.
- [ ] Add `email`, `github`, `linkedin` in `profile`
- [ ] Add `resume.pdf` to `public/` and set `resume: "resume.pdf"`
- [ ] Replace the template project with 2 to 4 real projects (problem, approach, measured result, GitHub link), then delete `draft: true`
- [ ] Fill in the Maincrafts dates and 2 or 3 real bullet points
- [ ] Add education, certifications and your Rotaract role, then delete `draft: true`
- [ ] Check every skill listed is one you can discuss in an interview

## 1. Add your real details
Edit **`src/data.js`** (name, email, links, projects, education, certifications, Rotaract).
Put your resume PDF in **`public/resume.pdf`**. Swap the photo by replacing **`public/profile.png`**.

## 2. Run locally
```bash
npm install
npm run dev
```

## 3. Host on GitHub Pages
1. Create a repo on GitHub and push this folder to the `main` branch.
2. Go to **Settings > Pages > Build and deployment > Source** and choose **GitHub Actions**.
3. Push any change. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
Your site appears at `https://<username>.github.io/<repo>/`.

## Contact form
GitHub Pages has no server. By default the form opens the visitor's email app with the message filled in.
For direct delivery, create a free form at formspree.io and paste its URL into `formEndpoint` in `src/data.js`.
