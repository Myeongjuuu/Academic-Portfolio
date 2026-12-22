import { useEffect, useState } from 'react';
import type { Project } from '../types';
import { portfolio } from '../data/portfolio';
import { ExternalLink, SiteFooter, projectSiblingHref } from './Content';
import { CustomCursor } from './CustomCursor';
import { LanguageSwitcher } from './LanguageSwitcher';
import { site } from '../config/site';
import { ui, fill } from '../config/ui';
import { t, asset } from '../i18n';
import { Moon, Sun } from 'lucide-react';
import { ResultTables } from './ResultTables';

/** A project detail page sits one level below its language root. */
const HOME = '../index.html';

export function ProjectPage({ project: p }: { project: Project }) {
  // Only projects with a page of their own can be previous/next neighbours;
  // projects with an external `url` are never prerendered.
  const pages = portfolio.projects.filter(project => !project.url);
  const index = pages.findIndex(project => project.id === p.id);
  const next = pages.length > 1 ? pages[(index + 1) % pages.length] : null;
  const previous = pages.length > 1 ? pages[(index - 1 + pages.length) % pages.length] : null;
  const slug = p.id.replace(/^project-/, '');

  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
  }, [dark]);

  return <><CustomCursor /><main className="project-page">
    <nav className="project-page-nav" aria-label={t(ui.projectNavigation)}>
      <a className="detail-site-name" href={`${HOME}#about`}>{t(site.name)}</a>
      <div className="project-page-nav-right">
        <a href={`${HOME}#${p.id}`}>{t(ui.allProjects)}</a>
        <LanguageSwitcher isProjectPage projectSlug={slug} />
        <button className="theme-toggle" onClick={() => setDark(d => !d)} aria-label={dark ? t(ui.toLightMode) : t(ui.toDarkMode)}>
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </nav>

    <header className="project-page-hero">
      <div className="project-page-meta"><span>{t(p.category)}</span>{p.date && <span>{t(p.date)}</span>}</div>
      <h1>{t(p.name)}</h1>
      <p className="project-page-subtitle">{t(p.subtitle)}</p>
      <p className="project-page-lead">{t(p.teaser)}</p>
      <div className="detail-resources">
        {p.liveUrl && <ExternalLink href={p.liveUrl}>{t(ui.visitSite)}</ExternalLink>}
        {p.code && <ExternalLink href={p.code}>{t(ui.viewCode)}</ExternalLink>}
        {p.relatedPublication && (p.relatedPublication.url
          ? <ExternalLink href={p.relatedPublication.url}>{t(ui.readPaper)}</ExternalLink>
          : <a href={`${HOME}#publications`}>{t(ui.jumpToPaper)}</a>)}
      </div>
    </header>

    {p.heroImages ? (
      <div className="project-hero-images">{p.heroImages.map(img =>
        <figure key={img.src} className="project-hero-img">
          <img src={asset(img.src)} alt={t(img.alt)} />
          {img.caption && <figcaption>{t(img.caption)}</figcaption>}
        </figure>
      )}</div>
    ) : p.image ? (
      <figure className="project-page-figure">
        <div><img src={asset(p.image.src)} alt={t(p.image.alt)} /></div>
        {p.image.caption && <figcaption>{t(p.image.caption)}</figcaption>}
      </figure>
    ) : null}

    <div className="project-page-layout">
      <aside className="project-page-aside" aria-label={t(ui.onThisPage)}>
        <p>{t(ui.onThisPage)}</p>
        <a href="#overview">{t(ui.overview)}</a>
        {p.contributions && p.contributions.length > 0 && <a href="#contributions">{t(p.contributionLabel ?? ui.projectHighlights)}</a>}
        <a href="#approach">{t(ui.approach)}</a>
        {p.studyFindings && <a href="#findings">{t(ui.keyFindings)}</a>}
        {p.datasetExperience && <a href="#datasets">{t(ui.datasetsShort)}</a>}
        {p.experimentalExperience && <a href="#experiments">{t(p.experimentalExperienceLabel ?? ui.experimentalExperience)}</a>}
        {p.screenshots && <a href="#screenshots">{t(p.screenshotsLabel ?? ui.screenshots)}</a>}
        {(p.modelComparison || p.resultTables) && <a href="#results">{t(ui.results)}</a>}
        {p.stack.length > 0 && <a href="#technology">{t(ui.technology)}</a>}
        {p.relatedPublication && <a href="#publication">{t(ui.publication)}</a>}
      </aside>

      <div className="project-page-body">
        <section id="overview">
          <h2>{t(ui.overview)}</h2>
          {t(p.goal).split('\n\n').map((para, i) => <p key={i}>{para}</p>)}
        </section>

        {p.contributions && p.contributions.length > 0 && (
          <section id="contributions">
            <h2>{t(p.contributionLabel ?? ui.projectHighlights)}</h2>
            <ul>{p.contributions.map(entry => <li key={t(entry)}>{t(entry)}</li>)}</ul>
          </section>
        )}

        <section id="approach">
          <h2>{t(ui.approach)}</h2>
          <ol>{p.steps.map(step => <li key={t(step)}>{t(step)}</li>)}</ol>
        </section>

        {p.studyFindings && (
          <section id="findings">
            <h2>{t(ui.keyFindings)}</h2>
            <ul>{p.studyFindings.highlights.map(entry => <li key={t(entry)}>{t(entry)}</li>)}</ul>
            <div className="study-scope">
              <h3>{t(ui.evaluationScope)}</h3>
              <p>{t(p.studyFindings.scope)}</p>
            </div>
            <p className="dataset-source">
              <ExternalLink href={p.studyFindings.source.href}>{t(p.studyFindings.source.label)} ↗</ExternalLink>
            </p>
          </section>
        )}

        {p.datasetExperience && (
          <section id="datasets">
            <h2>{t(ui.datasets)}</h2>
            {p.datasetExperience.map(group => (
              <div className="dataset-group" key={t(group.title)}>
                <h3>{t(group.title)}</h3>
                <p>{t(group.description)}</p>
                <table className="dataset-table">
                  <caption className="sr-only">{t(group.title)}</caption>
                  <thead><tr><th scope="col">{t(ui.datasetColumn)}</th><th scope="col">{t(ui.datasetTaskColumn)}</th></tr></thead>
                  <tbody>{group.datasets.map(dataset => (
                    <tr key={t(dataset.name)}><th scope="row">{t(dataset.name)}</th><td>{t(dataset.task)}</td></tr>
                  ))}</tbody>
                </table>
                {group.source && (
                  <p className="dataset-source">
                    <ExternalLink href={group.source.href}>{t(group.source.label)} ↗</ExternalLink>
                  </p>
                )}
              </div>
            ))}
          </section>
        )}

        {p.experimentalExperience && (
          <section id="experiments">
            <h2>{t(p.experimentalExperienceLabel ?? ui.experimentalExperience)}</h2>
            <dl className="experiment-list">{p.experimentalExperience.map(experiment => (
              <div key={t(experiment.title)} className={experiment.image ? 'experiment-with-image' : undefined}>
                <dt>{t(experiment.title)}</dt>
                <dd>{t(experiment.description)}</dd>
                {experiment.image && <dd className="experiment-image"><img src={asset(experiment.image.src)} alt={t(experiment.image.alt)} /></dd>}
              </div>
            ))}</dl>
          </section>
        )}

        {p.screenshots && (
          <section id="screenshots">
            <h2>{t(p.screenshotsLabel ?? ui.screenshots)}</h2>
            <div className="screenshot-gallery">{p.screenshots.map((s, i) => (
              <figure key={`${s.src}-${i}`} className="screenshot-item">
                <div className="screenshot-meta">
                  {s.caption && <strong>{t(s.caption)}</strong>}
                  {s.description && <p>{t(s.description)}</p>}
                </div>
                <img src={asset(s.src)} alt={t(s.alt)} />
              </figure>
            ))}</div>
          </section>
        )}

        {p.modelComparison && (
          <section id="results">
            <h2>{t(ui.results)}</h2>
            <table className="dataset-table model-comparison-table">
              <thead><tr>{p.modelComparison.columns.map(c => <th scope="col" key={t(c)}>{t(c)}</th>)}</tr></thead>
              <tbody>{p.modelComparison.rows.map((row, i) => (
                <tr key={i} className={row.highlight ? 'model-row-highlight' : ''}>
                  {row.cells.map((cell, j) => j === 0
                    ? <th scope="row" key={j}>{t(cell)}</th>
                    : <td key={j}>{t(cell)}</td>)}
                </tr>
              ))}</tbody>
            </table>
          </section>
        )}

        {p.resultTables && <ResultTables tables={p.resultTables} note={p.resultsNote} />}

        {p.relatedExperience && (
          <section id="dataset-context">
            <h2>{t(ui.relatedProject)}</h2>
            <a href={p.relatedExperience.href}>{t(p.relatedExperience.label)}</a>
          </section>
        )}

        {p.stack.length > 0 && (
          <section id="technology">
            <h2>{t(ui.technology)}</h2>
            <ul className="detail-technology">{p.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </section>
        )}

        {p.relatedPublication && (
          <section id="publication">
            <h2>{t(ui.relatedPublication)}</h2>
            <p className="detail-paper-title">{t(p.relatedPublication.title)}</p>
            <p className="detail-paper-venue">{t(p.relatedPublication.venue)}</p>
            {p.relatedPublication.url
              ? <ExternalLink href={p.relatedPublication.url}>{t(ui.readThePaper)}</ExternalLink>
              : <a href={`${HOME}#publications`}>{t(ui.viewPublicationEntry)}</a>}
          </section>
        )}
      </div>
    </div>

    <div className="project-page-bottom">
      <a href={`${HOME}#${p.id}`}>{t(ui.backToProjects)}</a>
      {(previous || next) && (
        <nav className="project-page-neighbors" aria-label={t(ui.neighbourNavigation)}>
          {previous && <a href={projectSiblingHref(previous)} rel="prev">{fill(t(ui.previousProject), { name: t(previous.name) })}</a>}
          {next && <a href={projectSiblingHref(next)} rel="next">{fill(t(ui.nextProject), { name: t(next.name) })}</a>}
        </nav>
      )}
    </div>

    <SiteFooter />
  </main></>;
}
