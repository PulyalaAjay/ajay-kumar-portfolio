import { Award } from 'lucide-react';
import { FaAws, FaSalesforce } from 'react-icons/fa';
import { SiCisco } from 'react-icons/si';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Certifications.css';

const CERT_ICONS = {
  aws: FaAws,
  salesforce: FaSalesforce,
  cisco: SiCisco,
};

export function Certifications() {
  const revealRef = useReveal();

  return (
    <section id="certifications" className="section section--alt">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">Certifications</span>
          <h2 className="section__title">Credentials &amp; Training</h2>
          <p className="section__subtitle">
            Verified cloud, platform development, and networking credentials.
          </p>
        </header>

        <div className="certs__grid">
          {CERTIFICATIONS.map((cert) => {
            const Icon = CERT_ICONS[cert.iconKey] || Award;
            return (
              <article key={cert.id} className="cert-card">
                <div
                  className={`cert-card__icon cert-card__icon--${cert.iconKey}`}
                  aria-hidden="true"
                >
                  <Icon size={24} />
                </div>
                <div className="cert-card__body">
                  <span className="cert-card__issuer">{cert.issuer}</span>
                  <h3 className="cert-card__title">{cert.title}</h3>
                  {cert.status ? (
                    <span
                      className={`cert-card__status ${
                        cert.status === 'In Progress' ? 'cert-card__status--progress' : ''
                      }`}
                    >
                      {cert.status}
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
