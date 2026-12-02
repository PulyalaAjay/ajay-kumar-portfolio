# Pulyala Ajay Kumar — Developer Portfolio

Personal developer portfolio for **Pulyala Ajay Kumar** (Full-Stack Developer | Python Developer | React.js Developer) built with React.js, JavaScript, HTML5, CSS3, Lucide React, and React Icons, configured for Vercel deployment.

## Project Structure

- `src/config/portfolioConfig.js` — Configurable resume links, profile image path, GitHub username, and contact endpoint
- `src/data/portfolioData.js` — Verified personal info, education timeline, skills, projects, certifications, and achievements
- `src/components/` — Modular section components (`Navbar`, `Hero`, `About`, `Skills`, `Projects`, `GitHubStats`, `Certifications`, `Achievements`, `ResumeSection`, `Contact`, `Footer`)
- `api/contact.js` — Vercel Serverless Function for contact form email delivery via `RESEND_API_KEY`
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
2. Configure optional environment variables in **Vercel Project Settings -> Environment Variables**:
   - `VITE_RESUME_DRIVE_URL`: Your Google Drive PDF view link (e.g. `https://drive.google.com/file/d/.../view`). When unset, **View Resume** opens the bundled PDF in a new tab.
   - `RESEND_API_KEY`: Server-side Resend API key for `api/contact.js` (never exposed to frontend code).
   - `VITE_CONTACT_ENDPOINT`: Optional alternative endpoint (e.g. a Formspree URL) if preferred over `/api/contact`.
3. Replace `public/images/profile-photo.jpg` and `public/resume/Pulyala_Ajay_Kumar_Resume.pdf` with your final files whenever ready.
