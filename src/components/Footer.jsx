import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__identity">
            <span className="footer__logo" aria-hidden="true">
              AK
            </span>
            <div>
              <p className="footer__name">{PERSONAL_INFO.name}</p>
              <p className="footer__title">{PERSONAL_INFO.title}</p>
            </div>
          </div>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="footer__email">
            <Mail size={15} aria-hidden="true" />
            {PERSONAL_INFO.email}
          </a>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <ul className="footer__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="footer__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__social">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <FaGithub size={18} className="footer__brand-icon footer__brand-icon--github" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <FaLinkedinIn size={18} className="footer__brand-icon footer__brand-icon--linkedin" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="footer__social-link"
            aria-label={`Email ${PERSONAL_INFO.name}`}
          >
            <Mail size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__copyright">
          &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
