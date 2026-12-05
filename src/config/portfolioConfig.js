/**
 * Centralized portfolio configuration for deploy-time environment overrides
 * and easy maintenance without touching component logic.
 */
export const PORTFOLIO_CONFIG = {
  // Both resume buttons open this same bundled PDF.
  resumePdfPath: '/resume/Ajaykumar_Resume_Main.pdf',

  // Profile image path inside public/
  profileImagePath: '/images/profile-photo.png',

  // Contact messages are sent through the portfolio's Vercel Serverless Function.
  contactEndpoint: '/api/contact',

  // GitHub username for live stats & contribution calendar
  githubUsername: 'PulyalaAjay',
};
