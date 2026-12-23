import type { MouseEvent, ReactNode } from 'react';
import { portfolio } from '../data/portfolio';
import { site, sectionHeading } from '../config/site';
import { ui, fill } from '../config/ui';
import { t, tDefault, monthIndex, asset } from '../i18n';
import type { Localized } from '../i18n';
import type { Project, Resources, TimelineEntry } from '../types';
import { SkillIcon } from './SkillIcon';
import { RichText, MultilineText } from './RichText';
import { Mail, MapPin, Link as LinkIcon } from 'lucide-react';

export type Navigate = (event: MouseEvent<HTMLAnchorElement>, id: string) => void;

function escapeForRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Matches your own name in an author list, longest spelling first so that
 * 'Jane Doe' wins over 'J. Doe'. An optional trailing '*' is kept in the bold
 * run, since equal-contribution markers belong with the name.
 */
const authorPattern = site.authorNames.length > 0
  ? new RegExp(
      `(${[...site.authorNames]
        .sort((a, b) => b.length - a.length)
        .map(escapeForRegExp)
        .join('|')}\\*?)`
    )
  : null;

/** Renders an author list with your own name in bold. */
export function Authors({ children }: { children: Localized<string> }) {
  const text = t(children);
  if (!authorPattern) return <>{text}</>;
  return <>{text.split(authorPattern).map((part, index) =>
    site.authorNames.some(name => part.startsWith(name))
      ? <strong key={index}>{part}</strong>
      : part)}</>;
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export function ProfileLinkIcon({ icon, monochrome }: { icon?: string; monochrome?: boolean }) {
  if (!icon) return <LinkIcon size={17} aria-hidden="true" />;
  return (
    <img
      src={asset(`/assets/icons/${icon}`)}
      alt=""
      aria-hidden="true"
      className={monochrome ? 'profile-icon--mono' : undefined}
    />
  );
}

/** `© <year> <holder>. <rights>` — the rights notice is optional. */
export function SiteFooter() {
  return (
    <footer>
      <p>
        © {site.copyrightYear} {t(site.copyrightHolder)}
        {site.rightsNotice && `. ${t(site.rightsNotice)}`}
      </p>
    </footer>
  );
}

/**
 * A short orientation panel for people who have just forked the template.
 * Switched off with `templateNotice: false` in src/config/site.ts.
 */
function TemplateNotice() {
  if (!site.templateNotice) return null;
  return (
    <aside className="template-notice" aria-label="How to use this template">
      <p className="template-notice-title">You are looking at sample content.</p>
      <p>
        Every word on this page comes from two files.{' '}
        <code>src/config/site.ts</code> holds who you are, your links and which
        sections appear; <code>src/data/portfolio.ts</code> holds your
        publications, projects, awards and the rest. Both are commented
        field by field.
      </p>
      <p>
        Sections you leave empty disappear on their own, and any section can be
        switched off in <code>site.ts</code>. When you are done, set{' '}
        <code>templateNotice: false</code> to remove this panel.
      </p>
    </aside>
  );
}

export function About() {
  const name = t(site.name);
  return (
    <section id="about">
      <TemplateNotice />
      <div className="intro">
        <aside className="profile-sidebar" aria-label={t(ui.profileAndContact)}>
          {site.portrait && <img className="portrait" src={asset(site.portrait)} alt={name} />}
          <ul className="profile-links">
            {site.location && (
              <li className="profile-location"><MapPin size={17} aria-hidden="true" /><span>{t(site.location)}</span></li>
            )}
            {site.email && (
              <li><a href={`mailto:${site.email}`}><Mail size={17} aria-hidden="true" /><span>{t(ui.email)}</span></a></li>
            )}
            {site.links.map(link => (
              <li key={link.href}>
                <ExternalLink href={link.href}><ProfileLinkIcon icon={link.icon} monochrome={link.monochrome} /><span>{t(link.label)}</span></ExternalLink>
              </li>
            ))}
          </ul>
        </aside>
        <div className="bio">
          <h1 className="name">{name}</h1>
          <p className="intro-role">
            <span className="researcher-position">{t(site.position)}</span>
            <span className="research-vision"><MultilineText>{t(site.tagline)}</MultilineText></span>
          </p>
          {site.bio.map((paragraph, index) => <p key={index}><RichText>{t(paragraph)}</RichText></p>)}
        </div>
      </div>
    </section>
  );
}

export function ResearchInterests() {
  return (
    <section id="research-interests" className="research-interests" aria-labelledby="research-interests-heading">
      <h2 id="research-interests-heading">{t(sectionHeading('researchInterests'))}</h2>
      {site.coreQuestion && (
        <div className="research-summary">
          <span className="rt-hub-eyebrow">{t(ui.coreQuestion)}</span>
          <p className="rt-hub-question">{t(site.coreQuestion)}</p>
        </div>
      )}
      <div className="research-interests-list">{portfolio.researchInterests.map(interest =>
        <div className="research-interest" key={t(interest.title)}>
          <h3>{t(interest.title)}</h3>
          {interest.raisedQuestion && <p className="research-interest-question">{t(interest.raisedQuestion)}</p>}
          <p>{t(interest.description)}</p>
        </div>
      )}</div>
    </section>
  );
}

export function Competencies() {
  const projectMap = Object.fromEntries(portfolio.projects.map(p => [p.id, p]));
  return (
    <section id="competencies" className="competencies-section" aria-labelledby="competencies-heading">
      <h2 id="competencies-heading">{t(sectionHeading('competencies'))}</h2>
      <div className="cs-spine-wrap">
        <div className="cs-spine-line" aria-hidden="true" />
        {portfolio.competencies.map((c, i) => (
          <div key={t(c.title)} className="cs-item">
            <div className="cs-dot-col" aria-hidden="true">
              <span className="cs-num">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="cs-body">
              <h3 className="cs-title">{t(c.title)}</h3>
              <p className="cs-desc">{t(c.description)}</p>
              <div className="cs-methods">
                {c.methods.map(m => <span key={t(m)} className="cs-method-tag">{t(m)}</span>)}
              </div>
              {c.projects && c.projects.length > 0 && (
                <div className="cs-projects">
                  <span className="cs-projects-label">{t(ui.relatedProjects)}</span>
                  {c.projects.map(pid => {
                    const p = projectMap[pid];
                    if (!p) return null;
                    return (
                      <a key={pid} href={projectHref(p)} className="cs-project-link">
                        {t(p.name)} <span aria-hidden="true">→</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Contribution graph from ghchart.rshah.org. Hidden when no handle is set. */
export function GitHubCard() {
  const handle = site.githubUsername;
  if (!handle) return null;
  return <section id="github-activity" className="github-activity-section" aria-labelledby="github-activity-heading">
    <h2 id="github-activity-heading">{t(sectionHeading('githubActivity'))}</h2>
    <div className="github-card">
      <div className="github-card-header">
        <ExternalLink href={`https://github.com/${handle}`} className="github-card-link">
          <img src={asset('/assets/icons/contact-github.svg')} alt="" aria-hidden="true" className="github-card-icon" />
          <span>{handle}</span>
          <span className="github-card-arrow">↗</span>
        </ExternalLink>
      </div>
      <div className="github-chart-wrap">
        <img
          src={`https://ghchart.rshah.org/4f46e5/${handle}`}
          alt={`${handle}’s GitHub contribution graph`}
          className="github-chart"
          loading="lazy"
        />
      </div>
    </div>
  </section>;
}

export function TechnicalSkills() {
  const skillUrls = portfolio.skillUrls ?? {};
  return <section id="skills" className="technical-skills" aria-labelledby="technical-skills-heading">
    <h2 id="technical-skills-heading">{t(sectionHeading('skills'))}</h2>
    <dl className="skills-list">{portfolio.technicalSkills.map(group =>
      <div className="skills-group" key={t(group.category)}><dt>{t(group.category)}</dt><dd><ul>{group.skills.map(skill => {
        const url = skillUrls[skill];
        const inner = <><SkillIcon skill={skill} /><span>{skill}</span></>;
        return <li key={skill}>{url ? <a href={url} target="_blank" rel="noopener noreferrer" className="skill-link">{inner}</a> : inner}</li>;
      })}</ul></dd></div>
    )}</dl>
  </section>;
}

/**
 * The buttons under a publication or a talk. Built from whichever fields of
 * `Resources` are set, always in the same order, so entries line up.
 */
export function ResourceButtons({ item, compact }: { item: Resources; compact?: boolean }) {
  const buttons: { key: string; label: string; href: string }[] = [];
  const add = (key: string, label: Localized<string>, href?: string) => {
    if (href) buttons.push({ key, label: t(label), href });
  };

  if (item.projectId) {
    const project = portfolio.projects.find(p => p.id === item.projectId);
    // A project with an external `url` has no detail page of its own.
    if (project) add('project', ui.resourceProjectPage, project.url ?? projectHref(project));
  }
  add('paper', ui.resourcePaper, item.paper);
  add('doi', ui.resourceDoi, item.doi && `https://doi.org/${item.doi}`);
  add('code', ui.resourceCode, item.code);
  add('dataset', ui.resourceDataset, item.dataset);
  add('slides', ui.resourceSlides, item.slides);
  add('poster', ui.resourcePoster, item.poster);
  add('video', ui.resourceVideo, item.video);
  for (const link of item.links ?? []) add(link.href, link.label, link.href);

  if (buttons.length === 0 && !item.bibtex) return null;

  return (
    <div className={`resource-links${compact ? ' resource-links--compact' : ''}`}>
      {buttons.map(button => (
        <a
          key={button.key}
          className="resource-btn"
          href={button.href}
          {...(button.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {button.label}
        </a>
      ))}
      {item.bibtex && !compact && (
        <details className="resource-bibtex">
          <summary className="resource-btn">{t(ui.resourceBibtex)}</summary>
          <pre>{item.bibtex.trim()}</pre>
        </details>
      )}
    </div>
  );
}

/** The "Abstract" toggle. Renders nothing when there is no abstract. */
export function AbstractToggle({ abstract }: { abstract?: Localized<string> }) {
  if (!abstract) return null;
  return (
    <details className="abstract-toggle">
      <summary>{t(ui.abstract)}</summary>
      <p>{t(abstract)}</p>
    </details>
  );
}

export function Publications() {
  return <section id="publications"><h2>{t(sectionHeading('publications'))}</h2>
    {site.publicationsNote && <p className="contribution">{t(site.publicationsNote)}</p>}
    <div className="publication-list">{portfolio.publications.map(p => {
      const title = t(p.title);
      const venue = t(p.venue);
      return (
        <article className={`mj-paper${p.image ? '' : ' mj-without-image'}`} key={title}>
          {p.image && <figure className="mj-figure"><div className="mj-real-figure"><img
            src={asset(p.image)} alt={p.imageAlt ? t(p.imageAlt) : title}
            width={p.imageWidth} height={p.imageHeight}
          /></div></figure>}
          <div className="mj-paper-copy">
            <h2>{title}</h2>
            <p className="mj-authors"><Authors>{p.authors}</Authors></p>
            <p className="mj-venue">
              <span className="venue-name">{venue.split(' · ')[0]}</span>
              {venue.includes(' · ') && <span className="venue-status">{` · ${venue.split(' · ').slice(1).join(' · ')}`}</span>}
            </p>
            <AbstractToggle abstract={p.abstract} />
            <ResourceButtons item={p} />
          </div>
        </article>
      );
    })}</div>
  </section>;
}

export function Presentations() {
  return <section id="presentations"><h2>{t(sectionHeading('presentations'))}</h2>
    <div className="presentation-list">{portfolio.presentations.map(p =>
      <article className="presentation-entry" key={t(p.title) + t(p.status)}>
        <div className="presentation-meta"><span>{t(p.status)}</span><span>{t(p.location)}</span></div>
        <h3>{t(p.title)}</h3>
        <p className="presentation-authors"><Authors>{p.authors}</Authors></p>
        <p className="presentation-venue">{t(p.venue)}</p>
        <AbstractToggle abstract={p.abstract} />
        <ResourceButtons item={p} />
      </article>
    )}</div>
  </section>;
}

export function Patents() {
  return <section id="patents"><h2>{t(sectionHeading('patents'))}</h2><div className="patent-list">{portfolio.patents.map(patent =>
    <article className="patent-entry" key={patent.number}>
      <div className="patent-meta"><span>{t(patent.status)}</span><span>{t(patent.date)}</span></div>
      <h3>{t(patent.title)}</h3>
      <p className="patent-inventors">{patent.inventors.map((inventor, index) => <span key={inventor}>{index > 0 && ', '}{site.authorNames.includes(inventor) ? <strong>{inventor}</strong> : inventor}</span>)}</p>
      <p className="patent-number">{t(ui.applicationNumber)} {patent.number}</p>
    </article>
  )}</div></section>;
}

export function Activities() {
  // Sorted on the default language so the order is the same in every language.
  const startedAt = (date: TimelineEntry['date'] | null) => (date ? monthIndex(tDefault(date)) : 0);
  const sorted = [...portfolio.activities].sort((a, b) => startedAt(b.date) - startedAt(a.date));

  return (
    <section id="activities">
      <h2>{t(sectionHeading('activities'))}</h2>
      <div className="act-alt-wrap">
        <div className="act-alt-spine" />
        {sorted.map((a, i) => {
          const isRight = i % 2 === 0;
          const parts = t(a.title).split(' · ');
          const badge = parts[0];
          const subtitle = parts.length > 1 ? parts[parts.length - 1] : null;
          const content = (
            <div className="act-alt-content">
              <div className="act-alt-head">
                <span className="act-alt-badge">{badge}</span>
                <span className="act-alt-date">{a.date && t(a.date)}</span>
              </div>
              {subtitle && <div className="act-alt-sub">{subtitle}</div>}
              <div className="act-alt-role">{t(a.role)}</div>
              {a.description && <p className="act-alt-desc">{t(a.description)}</p>}
              {a.url && <div>
                <ExternalLink href={a.url} className="act-alt-link">
                  {t(ui.website)}<span className="sr-only"> {fill(t(ui.websiteFor), { name: badge })}</span>
                </ExternalLink>
              </div>}
            </div>
          );
          return (
            <div key={i} className={`act-alt-item${isRight ? ' act-alt-r' : ' act-alt-l'}`}>
              <div className="act-alt-left">{!isRight && content}</div>
              <div className="act-alt-dot-col"><div className="act-alt-dot" /></div>
              <div className="act-alt-right">{isRight && content}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Shows `emphasis` in bold where it appears in `text`. */
function ProjectContribution({ text, emphasis }: { text: string; emphasis?: string }) {
  if (!emphasis || !text.includes(emphasis)) return <>{text}</>;
  const start = text.indexOf(emphasis);
  return <>{text.slice(0, start)}<strong>{emphasis}</strong>{text.slice(start + emphasis.length)}</>;
}

/** Link to a project from the homepage. */
export function projectHref(project: Project) {
  if (project.url) return project.url;
  return `projects/${project.id.replace(/^project-/, '')}.html`;
}

/** Link to a project from another project's page, which sits beside it. */
export function projectSiblingHref(project: Project) {
  if (project.url) return project.url;
  return `${project.id.replace(/^project-/, '')}.html`;
}

/** Display text for a project tag. */
export function tagLabel(tag: string) {
  const label = portfolio.tagLabels?.[tag];
  return label ? t(label) : tag;
}

export function ProjectCard({ project: p, navigate }: { project: Project; navigate: Navigate }) {
  const highlights = p.cardHighlights ?? p.contributions;
  const emphasis = p.cardEmphasis ? t(p.cardEmphasis) : undefined;
  return <article className="project-card" id={p.id} aria-labelledby={`${p.id}-title`}>
    <div className="project-topline">
      <span className="project-category">{t(p.category)}</span>
      <div className="project-topline-right">
        {p.type && <span className={`project-type-badge project-type-badge--${p.type.toLowerCase()}`}>{t(ui.projectTypes[p.type])}</span>}
        {p.date && <span className="project-date">{t(p.date)}</span>}
      </div>
    </div>
    <h3 id={`${p.id}-title`} className="project-title"><a className="project-title-link" href={projectHref(p)}><span className="project-name">{t(p.name)}</span><span className="project-subtitle">{t(p.subtitle)}</span></a></h3>
    <div className={`project-preview${(p.cardImages || (p.cardImage ?? p.image)) ? ' has-image' : ''}`}>
      <div className="project-copy">
        <p className="project-teaser">{t(p.teaser)}</p>
        {highlights && <ul className="project-highlights" aria-label={t(p.contributionLabel ?? ui.projectHighlights)}>{highlights.slice(0, 2).map(entry => {
          const text = t(entry);
          return <li key={text}><ProjectContribution text={text} emphasis={emphasis} /></li>;
        })}</ul>}
        {p.stack.length > 0 && <p className="project-stack"><span className="project-stack-label">{t(ui.stack)}</span>{p.stack.join(' · ')}</p>}
      </div>
      {p.cardImages ? (
        <div className="project-visual project-visual-gallery">{p.cardImages.map(img => <img key={img.src} src={asset(img.src)} alt={t(img.alt)} loading="lazy" />)}</div>
      ) : (p.cardImage ?? p.image) && (() => { const img = p.cardImage ?? p.image!; return <figure className="project-visual project-visual-image">
        <img src={asset(img.src)} alt={t(img.alt)} loading="lazy" />
        {img.caption && <figcaption>{t(img.caption)}</figcaption>}
      </figure>; })()}
    </div>
    <div className="project-card-footer">
      <span className="project-read-more" aria-hidden="true">{t(ui.viewProject)} <span>→</span></span>
      <div className="project-resources">
        {p.liveUrl && <ExternalLink href={p.liveUrl}>{t(ui.visitSite)}</ExternalLink>}
        {p.code && <ExternalLink href={p.code}>{t(ui.viewCode)}</ExternalLink>}
        {p.relatedPublication && (p.relatedPublication.url
          ? <ExternalLink href={p.relatedPublication.url}>{t(ui.readPaper)}</ExternalLink>
          : <a href="#publications" onClick={e => navigate(e, 'publications')}>{t(ui.jumpToPaper)}</a>)}
      </div>
    </div>
  </article>;
}

export function Awards() {
  return (
    <section id="awards">
      <h2>{t(sectionHeading('awards'))}</h2>
      <ul className="award-list">
        {portfolio.awards.map(award => (
          <li key={t(award.title)} className="award-entry">
            <span className="award-date">{t(award.date)}</span>
            <div className="award-body">
              <p className="award-title">{t(award.title)}</p>
              <p className="award-org">{t(award.organization)}</p>
              {award.detail && <p className="award-detail">{t(award.detail)}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Timeline({ id, title, entries, supervisor }: { id: string; title: Localized<string>; entries: TimelineEntry[]; supervisor?: boolean }) {
  return <section id={id}><h2>{t(title)}</h2><table className="timeline"><tbody>{entries.map(entry => {
    const entryTitle = t(entry.title);
    const description = t(entry.description);
    const parts = supervisor ? description.split(' · ') : null;
    return <tr key={entryTitle}><td>
      <h3>{entry.url
        ? (() => {
            const split = entryTitle.lastIndexOf(' · ');
            return split >= 0
              ? <>{entryTitle.slice(0, split)} · <a href={entry.url} target="_blank" rel="noopener noreferrer" className="timeline-lab-link">{entryTitle.slice(split + 3)}</a></>
              : <a href={entry.url} target="_blank" rel="noopener noreferrer" className="timeline-lab-link">{entryTitle}</a>;
          })()
        : entryTitle}</h3>
      {parts && parts.length > 1
        ? <><p>{parts[0]}</p><p className="timeline-supervisor"><span>{t(ui.supervisor)}</span> {parts.slice(1).join(' · ')}</p></>
        : <p>{description}</p>}
    </td><td><div className="timeline-meta">{t(entry.date)}{entry.location && <span className="timeline-location">{t(entry.location)}</span>}</div></td></tr>;
  })}</tbody></table></section>;
}
