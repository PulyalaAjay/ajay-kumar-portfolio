import { Download, ExternalLink, FileText } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { useReveal } from '../hooks/useReveal';
import './ResumeSection.css';

export function ResumeSection() {
  const revealRef = useReveal();
  const viewResumeHref = PORTFOLIO_CONFIG.resumeDriveUrl || PORTFOLIO_CONFIG.resumePdfPath;

  return (
    <section id="resume" className="section section--alt">
      <div className="container reveal" ref={revealRef}>
        <div className="resume-banner">
          <div className="resume-banner__info">
            <span className="section__eyebrow">Resume</span>
            <h2 className="resume-banner__title">Curriculum Vitae — Pulyala Ajay Kumar</h2>
            <p className="resume-banner__desc">
              Review my complete academic record, technical stack, project deliverables, certifications, and hackathon achievements in PDF format.
            </p>
          </div>

          <div className="resume-banner__actions">
            <a
              href={viewResumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <ExternalLink size={17} aria-hidden="true" />
              View Resume
            </a>
            <a
              href={PORTFOLIO_CONFIG.resumePdfPath}
              download={PORTFOLIO_CONFIG.resumeDownloadFilename}
              className="btn btn--secondary"
            >
              <Download size={17} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="resume-banner__note">
            <FileText size={15} aria-hidden="true" />
            <span>
              {PORTFOLIO_CONFIG.resumeDriveUrl
                ? 'Opens Google Drive PDF view in a new tab or downloads the PDF directly.'
                : 'Opens PDF preview in a new tab or downloads directly. Google Drive URL is configurable via VITE_RESUME_DRIVE_URL.'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
