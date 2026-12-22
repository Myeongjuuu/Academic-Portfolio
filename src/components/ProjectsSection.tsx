import { useState } from 'react';
import { portfolio } from '../data/portfolio';
import { ProjectCard, tagLabel } from './Content';
import type { Navigate } from './Content';
import { site, sectionHeading } from '../config/site';
import { ui } from '../config/ui';
import { t } from '../i18n';

type ProjectType = 'Research' | 'Development';

export function ProjectsSection({ navigate }: { navigate: Navigate }) {
  const [activeType, setActiveType] = useState<ProjectType | null>('Research');
  const [active, setActive] = useState<string | null>(null);

  const typeFiltered = activeType
    ? portfolio.projects.filter(p => p.type === activeType)
    : portfolio.projects;

  const tagOrder = portfolio.tagOrder ?? [];
  const projectTags = new Set(typeFiltered.flatMap(p => p.tags));
  const allTags = [
    ...tagOrder.filter(tag => projectTags.has(tag)),
    ...[...projectTags].filter(tag => !tagOrder.includes(tag)).sort(),
  ];

  const filtered = active
    ? typeFiltered.filter(p => p.tags.includes(active))
    : typeFiltered;

  const handleTypeChange = (type: ProjectType | null) => {
    setActiveType(type);
    setActive(null);
  };

  const countOf = (type: ProjectType) => portfolio.projects.filter(p => p.type === type).length;

  return (
    <section id="projects">
      <div className="projects-heading">
        <div className="projects-heading-top">
          <h2>{t(sectionHeading('projects'))}</h2>
          <div className="projects-type-filter" role="group" aria-label={t(ui.filterByType)}>
            <button
              className={`projects-type-btn${activeType === null ? ' active' : ''}`}
              onClick={() => handleTypeChange(null)}
              aria-pressed={activeType === null}
            >{t(ui.all)} <span className="projects-type-count">{portfolio.projects.length}</span></button>
            {(['Research', 'Development'] as ProjectType[]).map(type => (
              <button
                key={type}
                className={`projects-type-btn${activeType === type ? ' active' : ''}`}
                onClick={() => handleTypeChange(type)}
                aria-pressed={activeType === type}
              >{t(ui.projectTypes[type])} <span className="projects-type-count">{countOf(type)}</span></button>
            ))}
          </div>
        </div>
        {site.projectsIntro && <p>{t(site.projectsIntro)}</p>}
      </div>
      <div className="projects-filter" role="group" aria-label={t(ui.filterByKeyword)}>
        <button
          className={`projects-filter-btn${active === null ? ' active' : ''}`}
          onClick={() => setActive(null)}
          aria-pressed={active === null}
        >{t(ui.all)}</button>
        {allTags.map(tag => (
          <button
            key={tag}
            className={`projects-filter-btn${active === tag ? ' active' : ''}`}
            onClick={() => setActive(current => current === tag ? null : tag)}
            aria-pressed={active === tag}
          >{tagLabel(tag)}</button>
        ))}
      </div>
      <div className="project-grid">
        {filtered.map(project => (
          <ProjectCard key={project.id} project={project} navigate={navigate} />
        ))}
      </div>
    </section>
  );
}
