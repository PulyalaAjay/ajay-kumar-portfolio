import { Globe } from 'lucide-react';
import { FaCss3Alt, FaDatabase } from 'react-icons/fa';
import {
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiPython,
  SiReact,
  SiSqlite,
  SiStreamlit,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Skills.css';

const SKILL_ICONS = {
  python: SiPython,
  javascript: SiJavascript,
  sql: FaDatabase,
  react: SiReact,
  html5: SiHtml5,
  css3: FaCss3Alt,
  fastapi: SiFastapi,
  rest: Globe,
  sqlite: SiSqlite,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  streamlit: SiStreamlit,
  vercel: SiVercel,
};

export function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="section">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">Technical Skills</span>
          <h2 className="section__title">Core Stack &amp; Development Tools</h2>
          <p className="section__subtitle">
            Technologies and platforms I use across frontend interfaces, Python applications, databases, and deployment workflows.
          </p>
        </header>

        <div className="skills__groups">
          {SKILL_CATEGORIES.map((category) => {
            const isWide = category.skills.length >= 4;
            return (
              <div
                key={category.id}
                className={`skills__group ${isWide ? 'skills__group--wide' : ''}`}
              >
                <h3 className="skills__group-title">{category.title}</h3>
                <ul className="skills__grid">
                  {category.skills.map((skill) => {
                    const Icon = SKILL_ICONS[skill.iconKey] || Globe;
                    const displayName = skill.badge
                      ? skill.name.replace(` (${skill.badge})`, '')
                      : skill.name;

                    return (
                      <li key={`${category.id}-${skill.name}`} className="skill-card">
                        <span
                          className={`skill-card__icon skill-card__icon--${skill.iconKey}`}
                          aria-hidden="true"
                        >
                          <Icon size={18} />
                        </span>
                        <div className="skill-card__info">
                          <span className="skill-card__name">{displayName}</span>
                          {skill.badge ? (
                            <span className="skill-card__badge">{skill.badge}</span>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
