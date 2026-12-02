import { GraduationCap } from 'lucide-react';
import { ABOUT_PARAGRAPHS, EDUCATION_TIMELINE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="section section--alt">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">About Me</span>
          <h2 className="section__title">Engineering practical software across web and AI/ML</h2>
          <p className="section__subtitle">
            Academic foundation in Artificial Intelligence and Machine Learning paired with hands-on full-stack development.
          </p>
        </header>

        <div className="about__layout">
          <div className="about__bio-card">
            <h3 className="about__subheading">Background &amp; Focus</h3>
            <div className="about__paragraphs">
              {ABOUT_PARAGRAPHS.map((text, idx) => (
                <p key={idx} className="about__paragraph">
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="about__timeline-wrap">
            <h3 className="about__subheading">Education Timeline</h3>
            <ol className="timeline">
              {EDUCATION_TIMELINE.map((item) => (
                <li key={item.id} className="timeline__item">
                  <div className="timeline__marker" aria-hidden="true">
                    <GraduationCap size={18} />
                  </div>
                  <article className="timeline__card">
                    <div className="timeline__top">
                      <span className="timeline__period">{item.period}</span>
                      <span className="timeline__score">
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </div>
                    <h4 className="timeline__degree">{item.degree}</h4>
                    <p className="timeline__institution">{item.institution}</p>
                    <p className="timeline__details">{item.details}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
