import { ExternalLink, FileText } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { useReveal } from '../hooks/useReveal';
import './ResumeSection.css';

export function ResumeSection() {
  const revealRef = useReveal();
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
              href={PORTFOLIO_CONFIG.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <ExternalLink size={17} aria-hidden="true" />
              View Resume
            </a>
            <a
              href={PORTFOLIO_CONFIG.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
              aria-label="Open resume PDF in a new tab"
            >
              <ExternalLink size={17} aria-hidden="true" />
              Open Resume PDF
            </a>
          </div>

          <div className="resume-banner__note">
            <FileText size={15} aria-hidden="true" />
            <span>
              Opens the same resume PDF in a new tab. Use the PDF viewer controls to save a copy.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
