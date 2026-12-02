import { useEffect, useState } from 'react';
import { Download, ExternalLink, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { PERSONAL_INFO } from '../data/portfolioData';
import './Hero.css';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.heroRoles.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  const viewResumeHref = PORTFOLIO_CONFIG.resumeDriveUrl || PORTFOLIO_CONFIG.resumePdfPath;

  return (
    <section id="home" className="hero section">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__meta">
            <span className="hero__location">
              <MapPin size={14} aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
            <span className="hero__role-pill" aria-live="off">
              <span className="hero__role-dot" aria-hidden="true" />
              <span key={roleIndex} className="hero__role-animated">
                {PERSONAL_INFO.heroRoles[roleIndex]}
              </span>
            </span>
          </div>

          <h1 className="hero__name">{PERSONAL_INFO.name}</h1>

          <p className="hero__headline">Full-Stack Developer | Python | React.js</p>

          <p className="hero__intro">{PERSONAL_INFO.intro}</p>

          <div className="hero__resume-actions" aria-label="Resume actions">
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

          <div className="hero__social-actions">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <FaGithub size={17} className="hero__brand-icon hero__brand-icon--github" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <FaLinkedinIn size={17} className="hero__brand-icon hero__brand-icon--linkedin" aria-hidden="true" />
              LinkedIn
            </a>
            <a href="#contact" className="btn btn--ghost">
              <Mail size={17} aria-hidden="true" />
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar-frame">
            <img
              src={PORTFOLIO_CONFIG.profileImagePath}
              alt={`${PERSONAL_INFO.name} — Full-Stack Developer`}
              className="hero__avatar"
              width="340"
              height="340"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
