import { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, FolderGit2, Loader2 } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './Projects.css';

const FEATURED_SLUGS = new Set([
  'zomato-tasty-kitchens',
  'waste-classification-ml',
  'real-time-drowsiness-detection',
]);

export function Projects() {
  const revealRef = useReveal();
  const [expanded, setExpanded] = useState(false);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [hasLoaded, setHasLoaded] = useState(false);

  const handleToggleMore = async () => {
    const nextState = !expanded;
    setExpanded(nextState);

    if (nextState && !hasLoaded && !loading) {
      setLoading(true);
      setFetchError('');
      try {
        const res = await fetch(
          `https://api.github.com/users/${PORTFOLIO_CONFIG.githubUsername}/repos?sort=updated&per_page=12`
        );
        if (!res.ok) {
          throw new Error(`GitHub API responded with ${res.status}`);
        }
        const data = await res.json();
        const extra = Array.isArray(data)
          ? data.filter((repo) => !repo.fork && !FEATURED_SLUGS.has(repo.name.toLowerCase()))
          : [];
        setRepos(extra.slice(0, 6));
        setHasLoaded(true);
      } catch {
        setFetchError('Unable to load additional GitHub repositories right now.');
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <section id="projects" className="section section--alt">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">Projects</span>
          <h2 className="section__title">Featured Work</h2>
          <p className="section__subtitle">
            Practical applications across responsive React.js web interfaces, machine learning classification, and real-time computer vision.
          </p>
        </header>

        <div className="projects__grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="project-card__image"
                  width="800"
                  height="450"
                  loading="lazy"
                />
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>
              </div>

              <ul className="project-card__tags" aria-label={`Technologies used in ${project.title}`}>
                {project.techStack.map((tech) => (
                  <li key={tech} className="project-card__tag">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card__actions">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary project-card__btn"
                  aria-label={`View ${project.title} source code on GitHub`}
                >
                  <FaGithub size={16} aria-hidden="true" />
                  GitHub
                </a>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary project-card__btn"
                    aria-label={`Open ${project.title} live deployment`}
                  >
                    <ExternalLink size={16} aria-hidden="true" />
                    Live Demo
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>

        <div className="projects__more-wrap">
          <button
            type="button"
            className="btn btn--secondary"
            aria-expanded={expanded}
            aria-controls="more-projects-panel"
            onClick={handleToggleMore}
          >
            {expanded ? (
              <>
                <ChevronUp size={17} aria-hidden="true" />
                Hide Additional Repositories
              </>
            ) : (
              <>
                <ChevronDown size={17} aria-hidden="true" />
                View More Projects
              </>
            )}
          </button>
        </div>

        {expanded ? (
          <div id="more-projects-panel" className="projects__drawer">
            <div className="projects__drawer-header">
              <div>
                <h3 className="projects__drawer-title">More on GitHub</h3>
                <p className="projects__drawer-subtitle">
                  Public repositories directly from @{PORTFOLIO_CONFIG.githubUsername}
                </p>
              </div>
              <a
                href={`${PERSONAL_INFO.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost"
              >
                <FolderGit2 size={16} aria-hidden="true" />
                All Repositories
              </a>
            </div>

            {loading ? (
              <div className="projects__drawer-state" role="status">
                <Loader2 size={18} className="spin" aria-hidden="true" />
                <span>Fetching public repositories from GitHub...</span>
              </div>
            ) : fetchError ? (
              <div className="projects__drawer-state">
                <p>{fetchError}</p>
                <a
                  href={`${PERSONAL_INFO.github}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Browse Repositories on GitHub
                </a>
              </div>
            ) : repos.length > 0 ? (
              <div className="projects__repo-list">
                {repos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-mini-card"
                  >
                    <div className="repo-mini-card__top">
                      <span className="repo-mini-card__name">{repo.name}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </div>
                    <p className="repo-mini-card__desc">
                      {repo.description || 'Public repository on GitHub.'}
                    </p>
                    {repo.language ? (
                      <span className="repo-mini-card__lang">{repo.language}</span>
                    ) : null}
                  </a>
                ))}
              </div>
            ) : (
              <div className="projects__drawer-state">
                <p>
                  No additional featured repositories are listed yet. Visit GitHub to follow upcoming projects and updates.
                </p>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
