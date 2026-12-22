/**
 * A printable CV at /cv.html.
 *
 * Every row here is read from `src/data/portfolio.ts` — the same records the
 * home page shows. Nothing is duplicated: add a publication once and it
 * appears in both places. The narrative sections (about, research interests,
 * projects, news) are deliberately left out; a CV is a record, not a pitch.
 */
import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { site, sectionHeading, sectionLabel } from '../config/site';
import type { CVSectionId } from '../config/site';
import { ui } from '../config/ui';
import { t, asset } from '../i18n';
import { Authors, ResourceButtons, SiteFooter } from './Content';
import { CustomCursor } from './CustomCursor';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Moon, Sun } from 'lucide-react';

/** The CV sits beside index.html, so links to it need no prefix. */
const HOME = 'index.html';

/** One record: a date on the left, the entry on the right. */
function Row({ aside, children }: { aside?: string; children: React.ReactNode }) {
  return (
    <div className="cv-row">
      <div className="cv-row-aside">{aside}</div>
      <div className="cv-row-body">{children}</div>
    </div>
  );
}

function Education() {
  return <>{portfolio.education.map(entry => (
    <Row key={t(entry.title)} aside={t(entry.date)}>
      <p className="cv-row-title">{t(entry.title)}</p>
      <p className="cv-row-detail">
        {t(entry.description)}
        {entry.location && <span className="cv-row-where"> · {t(entry.location)}</span>}
      </p>
    </Row>
  ))}</>;
}

function Experience() {
  return <>{portfolio.experience.map(entry => (
    <Row key={t(entry.title)} aside={t(entry.date)}>
      <p className="cv-row-title">
        {entry.url
          ? <a href={entry.url} target="_blank" rel="noopener noreferrer">{t(entry.title)}</a>
          : t(entry.title)}
      </p>
      <p className="cv-row-detail">
        {t(entry.description)}
        {entry.location && <span className="cv-row-where"> · {t(entry.location)}</span>}
      </p>
    </Row>
  ))}</>;
}

function PublicationRows() {
  // Numbered from the bottom up, so the newest paper keeps the highest number
  // even after you add another one.
  const total = portfolio.publications.length;
  return <>{portfolio.publications.map((publication, index) => (
    <Row key={t(publication.title)} aside={`P${total - index}`}>
      <p className="cv-row-title">{t(publication.title)}</p>
      <p className="cv-row-detail"><Authors>{publication.authors}</Authors></p>
      <p className="cv-row-venue">{t(publication.venue)}</p>
      <ResourceButtons item={publication} compact />
    </Row>
  ))}</>;
}

function PresentationRows() {
  return <>{portfolio.presentations.map(presentation => (
    <Row key={t(presentation.title) + t(presentation.status)} aside={t(presentation.status)}>
      <p className="cv-row-title">{t(presentation.title)}</p>
      <p className="cv-row-detail"><Authors>{presentation.authors}</Authors></p>
      <p className="cv-row-venue">{t(presentation.venue)} · {t(presentation.location)}</p>
      <ResourceButtons item={presentation} compact />
    </Row>
  ))}</>;
}

function AwardRows() {
  return <>{portfolio.awards.map(award => (
    <Row key={t(award.title)} aside={t(award.date)}>
      <p className="cv-row-title">{t(award.title)}</p>
      <p className="cv-row-detail">
        {t(award.organization)}
        {award.detail && <span className="cv-row-where"> · {t(award.detail)}</span>}
      </p>
    </Row>
  ))}</>;
}

function PatentRows() {
  return <>{portfolio.patents.map(patent => (
    <Row key={patent.number} aside={t(patent.date)}>
      <p className="cv-row-title">{t(patent.title)}</p>
      <p className="cv-row-detail">
        {patent.inventors.map((inventor, index) => (
          <span key={inventor}>
            {index > 0 && ', '}
            {site.authorNames.includes(inventor) ? <strong>{inventor}</strong> : inventor}
          </span>
        ))}
      </p>
      <p className="cv-row-venue">{patent.number} · {t(patent.status)}</p>
    </Row>
  ))}</>;
}

function ActivityRows() {
  return <>{portfolio.activities.map(activity => (
    <Row key={t(activity.title)} aside={activity.date ? t(activity.date) : undefined}>
      <p className="cv-row-title">
        {activity.url
          ? <a href={activity.url} target="_blank" rel="noopener noreferrer">{t(activity.title)}</a>
          : t(activity.title)}
      </p>
      <p className="cv-row-detail">{t(activity.role)} · {t(activity.description)}</p>
    </Row>
  ))}</>;
}

function SkillRows() {
  return <>{portfolio.technicalSkills.map(group => (
    <Row key={t(group.category)} aside={t(group.category)}>
      <p className="cv-row-detail cv-skills">{group.skills.join(' · ')}</p>
    </Row>
  ))}</>;
}

const renderers: Record<CVSectionId, () => React.ReactElement> = {
  education: Education,
  experience: Experience,
  publications: PublicationRows,
  presentations: PresentationRows,
  awards: AwardRows,
  patents: PatentRows,
  activities: ActivityRows,
  skills: SkillRows,
};

/** How many records each section holds; empty sections are skipped. */
const counts: Record<CVSectionId, () => number> = {
  education: () => portfolio.education.length,
  experience: () => portfolio.experience.length,
  publications: () => portfolio.publications.length,
  presentations: () => portfolio.presentations.length,
  awards: () => portfolio.awards.length,
  patents: () => portfolio.patents.length,
  activities: () => portfolio.activities.length,
  skills: () => portfolio.technicalSkills.length,
};

export function CVPage() {
  const sections = site.cv.sections.filter(id => counts[id]() > 0);

  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);

  return <><CustomCursor /><main className="cv-page">
    <nav className="project-page-nav" aria-label={t(ui.pageSections)}>
      <a className="detail-site-name" href={HOME}>{t(site.name)}</a>
      <div className="project-page-nav-right">
        <a href={HOME}>{t(ui.cvBackHome)}</a>
        <LanguageSwitcher />
        <button className="theme-toggle" onClick={() => setDark(d => !d)} aria-label={dark ? t(ui.toLightMode) : t(ui.toDarkMode)}>
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </nav>

    <header className="cv-hero">
      <p className="cv-eyebrow">{t(ui.cvEyebrow)}</p>
      <h1>{t(ui.cvHeading)}</h1>
      {site.cv.intro && <p className="cv-intro">{t(site.cv.intro)}</p>}
      <div className="cv-actions">
        {site.cv.pdf && (
          <a className="cv-btn cv-btn--primary" href={asset(site.cv.pdf)} download>{t(ui.cvDownload)}</a>
        )}
        {site.email && <a className="cv-btn" href={`mailto:${site.email}`}>{t(ui.cvEmail)}</a>}
      </div>
    </header>

    {sections.length > 1 && (
      <nav className="cv-toc" aria-label={t(ui.cvOnThisPage)}>
        {sections.map(id => (
          <a key={id} href={`#cv-${id}`}>{t(sectionLabel(id))}</a>
        ))}
      </nav>
    )}

    {sections.map((id, index) => {
      const Section = renderers[id];
      return (
        <section key={id} id={`cv-${id}`} className="cv-section">
          <h2>
            <span className="cv-section-num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {t(sectionHeading(id))}
          </h2>
          <Section />
        </section>
      );
    })}

    <SiteFooter />
  </main></>;
}
