/**
 * Centralized portfolio configuration for deploy-time environment overrides
 * and easy maintenance without touching component logic.
 */
export const PORTFOLIO_CONFIG = {
  // Set VITE_RESUME_DRIVE_URL in Vercel or .env when your Google Drive link is ready
  // Example: "https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing"
  resumeDriveUrl: import.meta.env.VITE_RESUME_DRIVE_URL || '',

  // Local PDF path inside public/ used for Download Resume (and View fallback until Drive URL is set)
  resumePdfPath: '/resume/Pulyala_Ajay_Kumar_Resume.pdf',
  resumeDownloadFilename: 'Pulyala_Ajay_Kumar_Resume.pdf',

  // Profile image path inside public/
  profileImagePath: '/images/profile-photo.jpg',

  // Contact endpoint: defaults to the Vercel Serverless Function at /api/contact.
  // Can be overridden with VITE_CONTACT_ENDPOINT (e.g., Formspree URL) in .env / Vercel settings.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact',

  // GitHub username for live stats & contribution calendar
  githubUsername: 'PulyalaAjay',
};
