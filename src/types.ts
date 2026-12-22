/**
 * Shapes used by `src/data/portfolio.ts`.
 *
 * `Localized<string>` means the field takes either a plain string, used in
 * every language, or one string per language: `{ en: '…', ko: '…' }`.
 *
 * Fields typed as plain `string` are identifiers, paths, URLs or product names
 * that must stay the same in every language.
 */
import type { Localized } from './i18n';

export interface ResourceLink { label: Localized<string>; href: string }

/**
 * Buttons shown under a publication or a talk. Every field is optional, and
 * each one that is set becomes one button, in the order listed here. Give a
 * URL, or a path under `public/` such as `/files/paper.pdf`.
 */
export interface Resources {
  /**
   * Id of a project in `projects`, e.g. `project-alpha`. Becomes a
   * "Project page" button pointing at that project's detail page, so the
   * link keeps working if the project is renamed.
   */
  projectId?: string;
  /** The paper itself: a PDF, or the publisher's page. */
  paper?: string;
  /** Bare DOI such as `10.1000/example`; linked through doi.org. */
  doi?: string;
  code?: string;
  dataset?: string;
  slides?: string;
  poster?: string;
  /** Recording of the talk. */
  video?: string;
  /** Raw BibTeX. Shown in an expandable block, ready to copy. */
  bibtex?: string;
  /** Anything the fields above do not cover. */
  links?: ResourceLink[];
}

export interface Publication extends Resources {
  title: Localized<string>;
  /** Author list as printed. Your own spellings are emboldened automatically. */
  authors: Localized<string>;
  venue: Localized<string>;
  /** Shown behind an "Abstract" toggle. Omit to leave the toggle out. */
  abstract?: Localized<string>;
  /** Path under `public/`, e.g. `/assets/images/figure.png`. `null` for text-only. */
  image: string | null;
  imageAlt: Localized<string> | null;
  /** Intrinsic pixel size of the figure; prevents layout shift while loading. */
  imageWidth?: number; imageHeight?: number;
}

export interface Presentation extends Resources {
  status: Localized<string>;
  title: Localized<string>;
  authors: Localized<string>;
  venue: Localized<string>;
  location: Localized<string>;
  /** Shown behind an "Abstract" toggle. Omit to leave the toggle out. */
  abstract?: Localized<string>;
}

export interface Project {
  /** Must start with `project-`; the rest becomes the detail-page filename. */
  id: string;
  type?: 'Research' | 'Development';
  /** External URL to use instead of generating a detail page. */
  url?: string;
  liveUrl?: string;
  category: Localized<string>;
  name: Localized<string>;
  subtitle: Localized<string>;
  date: Localized<string>;
  teaser: Localized<string>;
  /** Filter keys, shared across languages. Translate them with `tagLabels`. */
  tags: string[];
  goal: Localized<string>;
  contributionLabel?: Localized<string>;
  cardHighlights?: Localized<string>[];
  contributions?: Localized<string>[];
  steps: Localized<string>[];
  /** Phrase inside the first card highlight to show in bold. */
  cardEmphasis?: Localized<string>;
  code: string | null;
  relatedPublication: { title: Localized<string>; venue: Localized<string>; url?: string } | null;
  datasetExperience?: {
    title: Localized<string>; description: Localized<string>; source?: ResourceLink;
    datasets: { name: Localized<string>; task: Localized<string> }[];
  }[];
  experimentalExperience?: { title: Localized<string>; description: Localized<string>; image?: { src: string; alt: Localized<string> } }[];
  experimentalExperienceLabel?: Localized<string>;
  heroImages?: { src: string; alt: Localized<string>; caption?: Localized<string> }[];
  screenshots?: { src: string; alt: Localized<string>; caption?: Localized<string>; description?: Localized<string> }[];
  screenshotsLabel?: Localized<string>;
  modelComparison?: { columns: Localized<string>[]; rows: { cells: Localized<string>[]; highlight?: boolean }[] };
  resultsNote?: Localized<string>;
  resultTables?: {
    title: Localized<string>; description: Localized<string>; collapsed?: boolean;
    columns: Localized<string>[];
    groups: { label: Localized<string>; rows: { cells: Localized<string>[]; highlight?: boolean }[] }[];
  }[];
  relatedExperience?: ResourceLink;
  studyFindings?: { highlights: Localized<string>[]; scope: Localized<string>; source: ResourceLink };
  /** Tool names, shown as-is and matched against the skill icons. */
  stack: string[];
  image: { src: string; alt: Localized<string>; caption?: Localized<string> } | null;
  cardImage?: { src: string; alt: Localized<string>; caption?: Localized<string> };
  cardImages?: { src: string; alt: Localized<string> }[];
}

export interface Award {
  date: Localized<string>;
  title: Localized<string>;
  organization: Localized<string>;
  detail: Localized<string> | null;
}

export interface TimelineEntry {
  title: Localized<string>;
  description: Localized<string>;
  date: Localized<string>;
  location?: Localized<string>;
  url?: string;
}

export type NewsCategory = 'Paper' | 'Award' | 'Career' | 'Education' | 'Activity';
export interface NewsItem {
  /** Must read like `Mon. YYYY` in every language so entries sort correctly. */
  date: Localized<string>;
  category: NewsCategory;
  title: Localized<string>;
  detail?: Localized<string>;
}

export interface Competency {
  title: Localized<string>;
  description: Localized<string>;
  methods: Localized<string>[];
  /** Project ids. */
  projects?: string[];
}

export interface FutureDirection {
  label: string;
  title: Localized<string>;
  description: Localized<string>;
  tags: Localized<string>[];
}

/** One stage of the research-trajectory timeline. */
export interface ResearchPhase {
  /** Two-digit ordinal shown on the card, e.g. `'01'`. */
  num: string;
  /** Short uppercase name, e.g. `'FOUNDATIONS'`. */
  label: Localized<string>;
  /** Longer name shown beside the label. */
  sublabel: Localized<string>;
  period: Localized<string>;
  /** The question this stage of your work was asking. */
  question: Localized<string>;
  /** Projects in this stage; `projectId` must match a project's `id`. */
  entries: { year: string; projectId: string; desc: Localized<string> }[];
  keywords: Localized<string>[];
}

export interface PortfolioData {
  researchInterests: { title: Localized<string>; description: Localized<string>; raisedQuestion?: Localized<string> }[];
  researchPhases: ResearchPhase[];
  futureDirections: FutureDirection[];
  technicalSkills: { category: Localized<string>; skills: string[] }[];
  activities: {
    title: Localized<string>; role: Localized<string>;
    date: Localized<string> | null; description: Localized<string>; url?: string;
  }[];
  patents: {
    title: Localized<string>; inventors: string[];
    date: Localized<string>; number: string; status: Localized<string>;
  }[];
  publications: Publication[];
  presentations: Presentation[];
  projects: Project[];
  awards: Award[];
  education: TimelineEntry[];
  experience: TimelineEntry[];
  news: NewsItem[];
  competencies: Competency[];
  /** Optional homepage links for skill badges, keyed by skill name. */
  skillUrls?: Record<string, string>;
  /** Project tags listed first in the filter bar; the rest are sorted A–Z. */
  tagOrder?: string[];
  /** Display text for project tags, keyed by the tag used in `Project.tags`. */
  tagLabels?: Record<string, Localized<string>>;
}
