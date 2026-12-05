# Pulyala Ajay Kumar — Developer Portfolio

Personal developer portfolio for **Pulyala Ajay Kumar** (Full-Stack Developer | Python Developer | React.js Developer) built with React.js, JavaScript, HTML5, CSS3, Lucide React, and React Icons, configured for Vercel deployment.

## Project Structure

- `src/config/portfolioConfig.js` — Resume links, profile image path, and GitHub username
- `src/data/portfolioData.js` — Verified personal info, education timeline, skills, projects, certifications, and achievements
- `src/components/` — Modular section components (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `GitHubStats`, `Certifications`, `Achievements`, `Contact`, `Footer`)
- `api/contact.js` — Vercel Serverless Function that delivers contact form messages directly through Resend
- `public/images/` — Profile portrait and project showcase visuals
- `public/resume/` — Downloadable resume PDF (`Pulyala_Ajay_Kumar_Resume.pdf`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Vercel Deployment & Configuration

1. Push this directory to a GitHub repository and import it in [Vercel](https://vercel.com).
2. Configure environment variables in **Vercel Project Settings -> Environment Variables**:
   - `RESEND_API_KEY`: Server-side Resend API key for `api/contact.js` (never exposed to frontend code).
   - `CONTACT_TO_EMAIL`: Optional recipient address (defaults to `ajaytrpx@gmail.com`).
   - `CONTACT_FROM_EMAIL`: Optional verified sender address (defaults to Resend's onboarding sender).
3. Replace `public/images/profile-photo.png` and `public/resume/Ajaykumar_Resume_Main.pdf` with your final files whenever ready. The resume buttons open this bundled PDF in a new tab; use the PDF viewer controls to save a copy.
