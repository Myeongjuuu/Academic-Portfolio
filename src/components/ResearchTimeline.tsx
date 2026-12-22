import { useState } from 'react';
import { portfolio } from '../data/portfolio';
import { site, sectionHeading } from '../config/site';
import { ui } from '../config/ui';
import { t } from '../i18n';
import type { ResearchPhase } from '../types';

const phases: ResearchPhase[] = portfolio.researchPhases;

function projectHrefById(id: string) {
  return `projects/${id.replace(/^project-/, '')}.html`;
}

type ProjectMap = Record<string, { name: ResearchPhase['label'] }>;

/** The year / project / description rows shared by the layouts. */
function PhaseEntries({ phase, projectMap }: { phase: ResearchPhase; projectMap: ProjectMap }) {
  if (phase.entries.length === 0) return null;
  return (
    <div className="rt-nf-entries">
      {phase.entries.map((entry, i) => {
        const project = projectMap[entry.projectId];
        return (
          <div key={i} className="rt-nf-entry">
            <span className="rt-nf-year">{entry.year}</span>
            <span className="rt-nf-tick" aria-hidden="true" />
            <div className="rt-nf-entry-content">
              {project
                ? <a href={projectHrefById(entry.projectId)} className="rt-nf-proj-link">{t(project.name)}</a>
                : <span className="rt-nf-proj-name">{entry.projectId}</span>}
              <span className="rt-nf-desc">{t(entry.desc)}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Keywords({ items }: { items: ResearchPhase['keywords'] }) {
  return (
    <div className="rt-keywords">
      {items.map(keyword => <span key={t(keyword)} className="rt-keyword">{t(keyword)}</span>)}
    </div>
  );
}

/* ── Feed layout (accordion, future directions inline) ───────────────────── */
function FeedLayout({ projectMap }: { projectMap: ProjectMap }) {
  const [open, setOpen] = useState<Record<string, boolean>>(
    Object.fromEntries(phases.map(phase => [phase.num, true]))
  );
  const toggle = (num: string) => setOpen(prev => ({ ...prev, [num]: !prev[num] }));

  return (
    <div className="rt-nf-feed">
      {phases.map(phase => (
        <div key={phase.num} className="rt-nf-phase">
          <button
            className="rt-nf-phase-hd"
            onClick={() => toggle(phase.num)}
            aria-expanded={open[phase.num]}
            aria-controls={`rt-nf-body-${phase.num}`}
          >
            <span className="rt-dir-num">{phase.num}</span>
            <span className="rt-dir-label">{t(phase.label)}</span>
            <span className="rt-dir-sublabel">{t(phase.sublabel)}</span>
            <span className="rt-nf-period">{t(phase.period)}</span>
            <span className="rt-nf-chevron" aria-hidden="true">{open[phase.num] ? '▾' : '▸'}</span>
          </button>
          {open[phase.num] && (
            <div id={`rt-nf-body-${phase.num}`} className="rt-nf-body">
              <p className="rt-nf-question">{t(phase.question)}</p>
              <PhaseEntries phase={phase} projectMap={projectMap} />
              <Keywords items={phase.keywords} />
            </div>
          )}
        </div>
      ))}

      {portfolio.futureDirections.length > 0 && (
        <div className="rt-nf-future-divider" aria-hidden="true">
          <span className="rt-nf-future-divider-label">→ {t(ui.futureDirections)}</span>
        </div>
      )}
      {portfolio.futureDirections.map((dir, i) => (
        <div key={dir.label} className="rt-nf-phase rt-nf-phase--future rt-nf-phase--dir">
          <div className="rt-nf-phase-hd rt-nf-dir-hd">
            <span className="rt-dir-num">{String(phases.length + i + 1).padStart(2, '0')}</span>
            <span className="rt-dir-sublabel">{t(dir.title)}</span>
            <span className="rt-upcoming-badge">{t(ui.futureBadge)}</span>
          </div>
          <div className="rt-nf-body">
            <p className="rt-nf-question">{t(dir.description)}</p>
            <Keywords items={dir.tags} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Phases layout (cards plus a detail panel) ───────────────────────────── */
function PhasesLayout({ projectMap }: { projectMap: ProjectMap }) {
  const hasFuture = portfolio.futureDirections.length > 0;
  const cardCount = phases.length + (hasFuture ? 1 : 0);
  const [selected, setSelected] = useState(0);
  const index = Math.min(selected, Math.max(0, cardCount - 1));
  const isFuture = hasFuture && index === phases.length;
  const phase = isFuture ? null : phases[index];

  return (
    <>
      <div className="rt-phase-cards" role="tablist" aria-label={t(ui.researchPhases)}>
        {phases.map((item, i) => (
          <button
            key={item.num}
            className={`rt-phase-card${i === index ? ' rt-phase-card--active' : ''}`}
            role="tab"
            aria-selected={i === index}
            aria-controls="rt-detail-panel"
            onClick={() => setSelected(i)}
            onMouseEnter={() => setSelected(i)}
          >
            <div className="rt-phase-card-top">
              <span className="rt-dir-num">{item.num}</span>
              <span className="rt-dir-label">{t(item.label)}</span>
            </div>
            <p className="rt-dir-sublabel">{t(item.sublabel)}</p>
            <span className="rt-phase-card-period">{t(item.period)}</span>
          </button>
        ))}
        {hasFuture && (
          <button
            className={`rt-phase-card rt-phase-card--future${isFuture ? ' rt-phase-card--active' : ''}`}
            role="tab"
            aria-selected={isFuture}
            aria-controls="rt-detail-panel"
            onClick={() => setSelected(phases.length)}
            onMouseEnter={() => setSelected(phases.length)}
          >
            <div className="rt-phase-card-top">
              <span className="rt-dir-num">{String(phases.length + 1).padStart(2, '0')}</span>
              <span className="rt-upcoming-badge">{t(ui.futureBadge)}</span>
            </div>
            <p className="rt-dir-sublabel">{t(ui.futureDirections)}</p>
          </button>
        )}
      </div>

      <div
        id="rt-detail-panel"
        key={index}
        className={`rt-detail-panel${isFuture ? ' rt-detail-panel--future' : ''}`}
        role="tabpanel"
        aria-label={`${isFuture ? t(ui.futureDirections) : t(phase!.label)} ${t(ui.phaseDetails)}`}
      >
        {isFuture ? (
          <div className="rt-future-block">
            {portfolio.futureDirections.map(dir => (
              <div key={dir.label} className="rt-future-block-item">
                <p className="rt-future-block-title">{t(dir.title)}</p>
                <p className="rt-detail-question">{t(dir.description)}</p>
                <Keywords items={dir.tags} />
              </div>
            ))}
          </div>
        ) : (
          <>
            <p className="rt-detail-question">{t(phase!.question)}</p>
            <PhaseEntries phase={phase!} projectMap={projectMap} />
            <Keywords items={phase!.keywords} />
          </>
        )}
      </div>
    </>
  );
}

/* ── Timeline layout (year axis) ─────────────────────────────────────────── */
function SpineLayout({ projectMap }: { projectMap: ProjectMap }) {
  return (
    <div className="rt-tl-wrap">
      <div className="rt-tl-body">
        <div className="rt-tl-axis" aria-hidden="true" />

        {phases.map(phase => (
          <div key={phase.num} className="rt-tl-phase">
            <div className="rt-tl-phase-hd">
              <span className="rt-tl-phase-num">{phase.num}</span>
              <span className="rt-tl-phase-label">{t(phase.label)}</span>
              <span className="rt-tl-phase-sub">· {t(phase.sublabel)}</span>
              <span className="rt-tl-phase-period">{t(phase.period)}</span>
            </div>
            <p className="rt-tl-phase-q">{t(phase.question)}</p>

            <div className="rt-tl-entries">
              {phase.entries.map((entry, i) => {
                const project = projectMap[entry.projectId];
                return (
                  <div key={i} className="rt-tl-entry">
                    <span className="rt-tl-year">{entry.year}</span>
                    <div className="rt-tl-dot" aria-hidden="true" />
                    <div className="rt-tl-entry-body">
                      {project
                        ? <a href={projectHrefById(entry.projectId)} className="rt-tl-proj">{t(project.name)}</a>
                        : <span className="rt-tl-proj">{entry.projectId}</span>}
                      <span className="rt-tl-desc">{t(entry.desc)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <Keywords items={phase.keywords} />
          </div>
        ))}

        {portfolio.futureDirections.length > 0 && (
          <div className="rt-tl-phase rt-tl-phase--future">
            <div className="rt-tl-phase-hd">
              <span className="rt-tl-phase-label">{t(ui.futureDirections)}</span>
              <span className="rt-upcoming-badge">{t(ui.futureBadge)}</span>
            </div>
            <div className="rt-tl-entries">
              {portfolio.futureDirections.map(dir => (
                <div key={dir.label} className="rt-tl-entry rt-tl-entry--future">
                  <span className="rt-tl-year">→</span>
                  <div className="rt-tl-dot rt-tl-dot--future" aria-hidden="true" />
                  <div className="rt-tl-entry-body">
                    <span className="rt-tl-proj">{t(dir.title)}</span>
                    <span className="rt-tl-desc">{t(dir.description)}</span>
                    <Keywords items={dir.tags} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ResearchTimeline() {
  const [layout, setLayout] = useState<'feed' | 'phases' | 'spine'>('feed');
  const projectMap: ProjectMap = Object.fromEntries(portfolio.projects.map(p => [p.id, { name: p.name }]));

  const layoutTab = (value: typeof layout, label: string) => (
    <button
      className={`rt-layout-tab${layout === value ? ' rt-layout-tab--active' : ''}`}
      onClick={() => setLayout(value)}
      aria-pressed={layout === value}
    >{label}</button>
  );

  return (
    <section id="research-trajectory" className="research-timeline" aria-labelledby="rt-heading">
      <div className="rt-header-row">
        <h2 id="rt-heading">{t(sectionHeading('researchTrajectory'))}</h2>
        <div className="rt-layout-tabs" role="group" aria-label={t(ui.layoutStyle)}>
          {layoutTab('feed', t(ui.layoutFeed))}
          {layoutTab('phases', t(ui.layoutPhases))}
          {layoutTab('spine', t(ui.layoutTimeline))}
        </div>
      </div>

      {site.researchSummary && (
        <div className="research-summary">
          <span className="rt-hub-eyebrow">{t(ui.researchProgression)}</span>
          <p className="rt-hub-question">{t(site.researchSummary)}</p>
        </div>
      )}

      {layout === 'feed' && <FeedLayout projectMap={projectMap} />}
      {layout === 'phases' && <PhasesLayout projectMap={projectMap} />}
      {layout === 'spine' && <SpineLayout projectMap={projectMap} />}
    </section>
  );
}
