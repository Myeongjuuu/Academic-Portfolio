/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Interface wording — buttons, labels and headings the template supplies.
 *
 *  Your own headings come from `sections[].label` / `sections[].heading` in
 *  `src/config/site.ts`; everything here is chrome.
 *
 *  Adding a language: add it to `locales` in `src/config/site.ts`, then add the
 *  matching key to every entry below. TypeScript will list what is missing.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Localized } from '../i18n';
import type { NewsCategory } from '../types';

export const ui = {
  /* Resource buttons under publications and talks */
  resourceProjectPage: 'Project page',
  resourcePaper: 'Paper',
  resourceDoi: 'DOI',
  resourceCode: 'Code',
  resourceDataset: 'Dataset',
  resourceSlides: 'Slides',
  resourcePoster: 'Poster',
  resourceVideo: 'Video',
  resourceBibtex: 'BibTeX',
  abstract: 'Abstract',

  /* CV page */
  cvNav: 'CV',
  cvEyebrow: 'Curriculum Vitae',
  cvHeading: 'CV.',
  cvDownload: 'Download CV (PDF)',
  cvEmail: 'Email',
  cvPrint: 'Print',
  cvOnThisPage: 'CV sections',
  cvBackHome: 'Home',

  /* Navigation and chrome */
  skipToContent: 'Skip to content',
  home: 'Home',
  pageSections: 'Page sections',
  openMenu: 'Menu',
  closeMenu: 'Close menu',
  toLightMode: 'Switch to light mode',
  toDarkMode: 'Switch to dark mode',
  languageLabel: 'Language',

  /* Hero */
  introduction: 'Introduction',
  explore: 'Explore my work',
  scroll: 'scroll',
  goToIntroduction: 'Go to the introduction',

  /* Profile */
  profileAndContact: 'Profile and contact',
  email: 'Email',
  coreQuestion: 'Core Research Question',

  /* Competencies */
  relatedProjects: 'Related projects',

  /* News */
  filterByCategory: 'Filter by category',
  showLess: 'Show less',
  /** `{count}` is replaced with the number of hidden entries. */
  showMore: 'Show {count} more',
  newsCategories: {
    All: 'All',
    Paper: 'Paper',
    Award: 'Award',
    Career: 'Career',
    Education: 'Education',
    Activity: 'Activity',
  } as Record<NewsCategory | 'All', Localized<string>>,

  /* Research trajectory */
  researchProgression: 'Research Progression',
  layoutStyle: 'Layout style',
  layoutFeed: 'Feed',
  layoutPhases: 'Phases',
  layoutTimeline: 'Timeline',
  researchPhases: 'Research phases',
  futureDirections: 'Future Directions',
  futureBadge: 'Future',
  direction: 'Direction',
  phaseDetails: 'details',

  /* Projects */
  filterByType: 'Filter by type',
  filterByKeyword: 'Filter by keyword',
  all: 'All',
  projectTypes: {
    Research: 'Research',
    Development: 'Development',
  } as Record<'Research' | 'Development', Localized<string>>,
  projectHighlights: 'Project highlights',
  stack: 'Stack',
  viewProject: 'View project',
  visitSite: 'Visit site ↗',
  viewCode: 'GitHub ↗',
  readPaper: 'Paper ↗',
  jumpToPaper: 'Paper ↑',

  /* Project detail pages */
  projectNavigation: 'Project navigation',
  allProjects: '← All projects',
  onThisPage: 'On this page',
  overview: 'Overview',
  approach: 'Approach',
  keyFindings: 'Key findings',
  datasets: 'Datasets & Benchmarks',
  datasetsShort: 'Datasets',
  datasetColumn: 'Dataset',
  datasetTaskColumn: 'Task / use',
  evaluationScope: 'Evaluation scope',
  experimentalExperience: 'Experimental experience',
  screenshots: 'Screenshots',
  results: 'Results',
  resultsDefaultNote: 'Mean ± standard deviation across runs. Higher is better for all metrics.',
  technology: 'Technology',
  relatedPublication: 'Related publication',
  publication: 'Publication',
  relatedProject: 'Related project',
  readThePaper: 'Read the paper ↗',
  viewPublicationEntry: 'View publication entry ↑',
  backToProjects: '← Back to projects',
  neighbourNavigation: 'Previous and next projects',
  /** `{name}` is replaced with the project name. */
  previousProject: '← Previous project: {name}',
  nextProject: 'Next project: {name} →',

  /* Misc */
  website: 'Website ↗',
  /** `{name}` is replaced with the entry's title, for screen readers. */
  websiteFor: 'Website for {name}',
  supervisor: 'Supervisor:',
  applicationNumber: 'Application No.',
} satisfies Record<string, Localized<string> | Record<string, Localized<string>>>;

/** Substitutes `{key}` placeholders in a resolved UI string. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
