/**
 * A printable CV at /cv.html.
 *
 * Every row here is read from `src/data/portfolio.ts` — the same records the
 * home page shows. Nothing is duplicated: add a publication once and it
 * appears in both places. The narrative sections (about, research interests,
 * projects, news) are deliberately left out; a CV is a record, not a pitch.
 */
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { site, sectionHeading, sectionLabel } from '../config/site';
import type { CVSectionId } from '../config/site';
import { ui } from '../config/ui';
import { t, asset } from '../i18n';
import { Authors, ExternalLink, ProfileLinkIcon, ResourceButtons, SiteFooter } from './Content';
import { CustomCursor } from './CustomCursor';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Download, Mail, Moon, Sun } from 'lucide-react';

/** Use the locale's canonical directory URL, not a separately cached index.html. */
const HOME = './';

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

const sections = site.cv.sections.filter(id => counts[id]() > 0);

/** Track the section below the sticky index, including direct hash links. */
function useCVNavigation() {
  const [active, setActive] = useState<CVSectionId | null>(null);
  const tocRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const toc = tocRef.current;
      const readingLine = (toc?.getBoundingClientRect().height ?? 0) + 40;
      let current: CVSectionId | null = null;
      for (const id of sections) {
        const section = document.getElementById(`cv-${id}`);
        if (section && section.getBoundingClientRect().top <= readingLine) current = id;
      }
      // A short final section may never reach the reading line.
      const last = sections[sections.length - 1];
      if (last && window.scrollY > 0 &&
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = last;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, []);

  useEffect(() => {
    const toc = tocRef.current;
    const link = toc?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!toc || !link) return;
    // Keep the current tab in view on narrow screens without scrolling the page.
    const bounds = toc.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) {
      toc.scrollLeft += item.left - bounds.left - (bounds.width - item.width) / 2;
    }
  }, [active]);

  return { active, tocRef };
}

export function CVPage() {
  const { active, tocRef } = useCVNavigation();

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
      <div className="cv-hero-copy">
        <p className="cv-eyebrow">{t(ui.cvEyebrow)}</p>
        <h1>{t(ui.cvHeading)}</h1>
        {site.cv.intro && <p className="cv-intro">{t(site.cv.intro)}</p>}
      </div>
      {(site.cv.pdf || site.email || site.links.length > 0) && <div className="cv-actions">
        {site.cv.pdf && (
          <a className="cv-btn cv-btn--primary" href={asset(site.cv.pdf)} download>
            <Download size={17} aria-hidden="true" />
            {t(ui.cvDownload)}
          </a>
        )}
        {(site.email || site.links.length > 0) && (
          <ul className="cv-profile-links" aria-label={t(ui.profileAndContact)}>
            {site.email && <li>
              <a href={`mailto:${site.email}`}>
                <Mail size={17} aria-hidden="true" />
                <span>{t(ui.cvEmail)}</span>
              </a>
            </li>}
            {site.links.map(link => (
              <li key={link.href}>
                <ExternalLink href={link.href}>
                  <ProfileLinkIcon icon={link.icon} monochrome={link.monochrome} />
                  <span>{t(link.label)}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>}
    </header>

    {sections.length > 1 && (
      <nav ref={tocRef} className="cv-toc" aria-label={t(ui.cvOnThisPage)}>
        {sections.map(id => (
          <a key={id} href={`#cv-${id}`} aria-current={active === id ? 'location' : undefined}>
            {t(sectionLabel(id))}
          </a>
        ))}
      </nav>
    )}

    {sections.map(id => {
      const Section = renderers[id];
      return (
        <section key={id} id={`cv-${id}`} className="cv-section">
          <h2>{t(sectionHeading(id))}</h2>
          <Section />
        </section>
      );
    })}

    <SiteFooter />
  </main></>;
}
