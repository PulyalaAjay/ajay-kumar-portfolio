import { useCallback, useEffect, useMemo, useState } from 'react';
import { Calendar, ExternalLink, FolderGit2, GitFork, RefreshCw, Star, Users } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import './GitHubStats.css';

const LEVEL_COLORS = [
  '#162033', // 0 contributions
  'rgba(56, 189, 248, 0.25)',
  'rgba(56, 189, 248, 0.48)',
  'rgba(56, 189, 248, 0.72)',
  '#38BDF8',
];

function computeStreaksAndActiveDays(contributions) {
  let activeDays = 0;
  let longestStreak = 0;
  let current = 0;

  for (const day of contributions) {
    if (day.count > 0) {
      activeDays += 1;
      current += 1;
      if (current > longestStreak) longestStreak = current;
    } else {
      current = 0;
    }
  }
  return { activeDays, longestStreak };
}

function groupIntoWeeks(contributions) {
  if (!contributions.length) return [];
  const weeks = [];
  let currentWeek = [];

  const firstDate = new Date(`${contributions[0].date}T00:00:00`);
  const firstDayOfWeek = firstDate.getDay();
  for (let i = 0; i < firstDayOfWeek; i += 1) {
    currentWeek.push(null);
  }

  for (const entry of contributions) {
    currentWeek.push(entry);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }
  return weeks;
}

export function GitHubStats() {
  const revealRef = useReveal();
  const username = PORTFOLIO_CONFIG.githubUsername;

  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [calendarData, setCalendarData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorState, setErrorState] = useState({ profile: false, calendar: false });
  const [hoveredDay, setHoveredDay] = useState(null);

  const loadGitHubData = useCallback(async () => {
    setLoading(true);
    setErrorState({ profile: false, calendar: false });

    const [profileRes, reposRes, calendarRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${username}`),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`),
      fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
    ]);

    let profileFailed = false;
    let calendarFailed = false;

    if (profileRes.status === 'fulfilled' && profileRes.value.ok) {
      const pJson = await profileRes.value.json();
      setProfile(pJson);
    } else {
      profileFailed = true;
    }

    if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
      const rJson = await reposRes.value.json();
      if (Array.isArray(rJson)) {
        setRepos(rJson);
      }
    }

    if (calendarRes.status === 'fulfilled' && calendarRes.value.ok) {
      const cJson = await calendarRes.value.json();
      if (cJson && Array.isArray(cJson.contributions)) {
        setCalendarData(cJson);
      } else {
        calendarFailed = true;
      }
    } else {
      calendarFailed = true;
    }

    setErrorState({ profile: profileFailed, calendar: calendarFailed });
    setLoading(false);
  }, [username]);

  useEffect(() => {
    loadGitHubData();
  }, [loadGitHubData]);

  const repoStats = useMemo(() => {
    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
    const totalForks = ownRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

    const langCounts = {};
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }
    const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
    const topLanguages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        percent: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
      }));

    return {
      ownRepoCount: ownRepos.length,
      totalStars,
      totalForks,
      topLanguages,
    };
  }, [repos]);

  const calendarStats = useMemo(() => {
    if (!calendarData?.contributions?.length) return null;
    const totalLastYear =
      calendarData.total?.lastYear ??
      calendarData.contributions.reduce((acc, d) => acc + d.count, 0);
    const { activeDays, longestStreak } = computeStreaksAndActiveDays(calendarData.contributions);
    const weeks = groupIntoWeeks(calendarData.contributions);
    return { totalLastYear, activeDays, longestStreak, weeks };
  }, [calendarData]);

  return (
    <section id="github" className="section">
      <div className="container reveal" ref={revealRef}>
        <header className="section__header">
          <span className="section__eyebrow">GitHub Activity</span>
          <h2 className="section__title">Open Source &amp; Contribution Overview</h2>
          <p className="section__subtitle">
            Live profile metrics, repository breakdown, and contribution calendar fetched directly for @{username}.
          </p>
        </header>

        <div className="gh__layout">
          {/* Profile & Repo Summary Card */}
          <div className="gh__card">
            <div className="gh__card-head">
              <div className="gh__identity">
                <span className="gh__icon-wrap gh__icon-wrap--github" aria-hidden="true">
                  <FaGithub size={22} />
                </span>
                <div>
                  <h3 className="gh__handle">@{username}</h3>
                  <p className="gh__sub">
                    {profile?.name || PERSONAL_INFO.name}
                    {profile?.created_at
                      ? ` • Joined ${new Date(profile.created_at).getFullYear()}`
                      : ''}
                  </p>
                </div>
              </div>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary gh__profile-btn"
              >
                Visit Profile
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>

            {loading ? (
              <div className="gh__skeleton-grid" aria-label="Loading GitHub profile statistics">
                <div className="gh__skeleton-box" />
                <div className="gh__skeleton-box" />
                <div className="gh__skeleton-box" />
                <div className="gh__skeleton-box" />
              </div>
            ) : errorState.profile ? (
              <div className="gh__fallback">
                <p className="gh__fallback-text">
                  Live GitHub profile metrics are temporarily unavailable (API limit or offline mode).
                </p>
                <div className="gh__fallback-actions">
                  <button type="button" className="btn btn--ghost" onClick={loadGitHubData}>
                    <RefreshCw size={15} aria-hidden="true" />
                    Retry
                  </button>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary"
                  >
                    Open GitHub Profile
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="gh__metrics">
                  <div className="gh__metric">
                    <FolderGit2 size={16} className="gh__metric-icon" aria-hidden="true" />
                    <span className="gh__metric-value">{profile?.public_repos ?? repoStats.ownRepoCount}</span>
                    <span className="gh__metric-label">Public Repos</span>
                  </div>
                  <div className="gh__metric">
                    <Star size={16} className="gh__metric-icon" aria-hidden="true" />
                    <span className="gh__metric-value">{repoStats.totalStars}</span>
                    <span className="gh__metric-label">Total Stars</span>
                  </div>
                  <div className="gh__metric">
                    <GitFork size={16} className="gh__metric-icon" aria-hidden="true" />
                    <span className="gh__metric-value">{repoStats.totalForks}</span>
                    <span className="gh__metric-label">Total Forks</span>
                  </div>
                  <div className="gh__metric">
                    <Users size={16} className="gh__metric-icon" aria-hidden="true" />
                    <span className="gh__metric-value">{profile?.followers ?? 0}</span>
                    <span className="gh__metric-label">Followers</span>
                  </div>
                </div>

                {repoStats.topLanguages.length > 0 ? (
                  <div className="gh__languages">
                    <h4 className="gh__section-label">Most-Used Languages (by repository)</h4>
                    <div className="gh__lang-bar" aria-hidden="true">
                      {repoStats.topLanguages.map((lang, idx) => (
                        <span
                          key={lang.name}
                          className={`gh__lang-segment gh__lang-segment--${idx}`}
                          style={{ width: `${Math.max(lang.percent, 6)}%` }}
                        />
                      ))}
                    </div>
                    <ul className="gh__lang-list">
                      {repoStats.topLanguages.map((lang, idx) => (
                        <li key={lang.name} className="gh__lang-item">
                          <span className={`gh__lang-dot gh__lang-dot--${idx}`} aria-hidden="true" />
                          <span className="gh__lang-name">{lang.name}</span>
                          <span className="gh__lang-pct">{lang.percent}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </>
            )}
          </div>

          {/* Contribution Calendar Card */}
          <div className="gh__card">
            <div className="gh__card-head">
              <div className="gh__identity">
                <span className="gh__icon-wrap" aria-hidden="true">
                  <Calendar size={20} />
                </span>
                <div>
                  <h3 className="gh__handle">Contribution Calendar</h3>
                  <p className="gh__sub">Rolling 12-month commit &amp; activity history</p>
                </div>
              </div>
              {calendarStats ? (
                <div className="gh__contrib-pills">
                  <span className="gh__pill">{calendarStats.totalLastYear} contributions</span>
                  <span className="gh__pill">{calendarStats.activeDays} active days</span>
                  <span className="gh__pill">{calendarStats.longestStreak}d longest streak</span>
                </div>
              ) : null}
            </div>

            {loading ? (
              <div className="gh__skeleton-calendar" aria-label="Loading GitHub contribution calendar" />
            ) : errorState.calendar || !calendarStats ? (
              <div className="gh__fallback">
                <p className="gh__fallback-text">
                  Contribution calendar data is temporarily unavailable. You can view the full contribution graph directly on GitHub.
                </p>
                <div className="gh__fallback-actions">
                  <button type="button" className="btn btn--ghost" onClick={loadGitHubData}>
                    <RefreshCw size={15} aria-hidden="true" />
                    Retry
                  </button>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                  >
                    View Graph on GitHub
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="gh__calendar-wrap">
                <div
                  className="gh__calendar-scroll"
                  role="region"
                  aria-label="GitHub contribution heatmap for the past year"
                >
                  <div className="gh__calendar-grid">
                    {calendarStats.weeks.map((week, weekIdx) => (
                      <div key={weekIdx} className="gh__calendar-col">
                        {week.map((day, dayIdx) =>
                          day ? (
                            <span
                              key={day.date}
                              className="gh__day"
                              style={{ backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0] }}
                              title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                            />
                          ) : (
                            <span key={`empty-${weekIdx}-${dayIdx}`} className="gh__day gh__day--empty" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="gh__calendar-footer">
                  <span className="gh__hover-readout" aria-live="polite">
                    {hoveredDay
                      ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                      : 'Hover over any square to inspect daily contributions'}
                  </span>
                  <div className="gh__legend" aria-hidden="true">
                    <span>Less</span>
                    {LEVEL_COLORS.map((color, idx) => (
                      <span key={idx} className="gh__day" style={{ backgroundColor: color }} />
                    ))}
                    <span>More</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
