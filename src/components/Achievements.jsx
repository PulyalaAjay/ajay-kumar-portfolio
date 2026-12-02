import { Award, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Achievements.css';

const ACHIEVEMENT_ICONS = {
  trophy: Trophy,
  award: Award,
};

export function Achievements() {
  const revealRef = useReveal();

  return (
    <section id="achievements" className="section">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">Achievements</span>
          <h2 className="section__title">Competitions &amp; Recognition</h2>
          <p className="section__subtitle">
            Highlights from national hackathons and competitive Python problem solving.
          </p>
        </header>

        <div className="achievements__grid">
          {ACHIEVEMENTS.map((item) => {
            const Icon = ACHIEVEMENT_ICONS[item.iconKey] || Trophy;
            return (
              <article key={item.id} className="achievement-card">
                <div className="achievement-card__icon" aria-hidden="true">
                  <Icon size={24} />
                </div>
                <div className="achievement-card__content">
                  <h3 className="achievement-card__title">{item.title}</h3>
                  <p className="achievement-card__desc">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
