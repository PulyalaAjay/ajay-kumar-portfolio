/**
 * Centralized portfolio configuration for deploy-time environment overrides
 * and easy maintenance without touching component logic.
 */
export const PORTFOLIO_CONFIG = {
  // Both View Resume and Download Resume use this same bundled PDF.
  resumePdfPath: '/resume/Pulyala_Ajay_Kumar_Resume.pdf',
  resumeDownloadFilename: 'Pulyala_Ajay_Kumar_Resume.pdf',

  // Profile image path inside public/
  profileImagePath: '/images/profile-photo.png',

  // Contact endpoint: defaults to the Vercel Serverless Function at /api/contact.
  // Can be overridden with VITE_CONTACT_ENDPOINT (e.g., Formspree URL) in .env / Vercel settings.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact',

  // GitHub username for live stats & contribution calendar
  githubUsername: 'PulyalaAjay',
};
