/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE FIRST.
 *
 *  Everything that identifies you — name, contact details, bio, site URL and
 *  which sections appear — lives here. Your CV content (publications, projects,
 *  awards, …) lives in `src/data/portfolio.ts`.
 *
 *  Any user-visible string can be written once, or once per language:
 *
 *      position: 'Ph.D. Student'
 *      position: 'Ph.D. Student'
 *
 *  A missing translation falls back to the default language.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { Localized } from '../i18n';

/* ── Languages ────────────────────────────────────────────────────────────── */

/**
 * Languages the site is published in. One entry means one set of pages and
 * no language switcher, which is what this template ships with.
 *
 * To add a second language, say Korean: put `'ko'` here, add it to `htmlLang`
 * in `src/i18n.ts` and `localeNames` below, then write `{ en: '…', ko: '…' }`
 * wherever you want a translation. It is served from `/ko/`.
 * See `docs/translations.md`.
 */
export const locales = ['en'] as const;
export const defaultLocale = 'en';

/** Name of each language, shown in the language switcher, in that language. */
export const localeNames: Record<(typeof locales)[number], string> = { en: 'EN' };

/* ── Sections ─────────────────────────────────────────────────────────────── */

/** Every section the template can render, in the order it appears on the page. */
export type SectionId =
  | 'hero'
  | 'about'
  | 'researchInterests'
  | 'researchTrajectory'
  | 'competencies'
  | 'news'
  | 'experience'
  | 'education'
  | 'skills'
  | 'githubActivity'
  | 'publications'
  | 'presentations'
  | 'projects'
  | 'awards'
  | 'patents'
  | 'activities';

export interface SectionSetting {
  /** `false` removes the section from the page, the navigation and the tests. */
  enabled: boolean;
  /** Short text used in the navigation bars. */
  label: Localized<string>;
  /** Heading above the section. Defaults to `label` when omitted. */
  heading?: Localized<string>;
  /** Show in the sticky navigation at the top of the page. */
  inTopNav: boolean;
  /** Show in the floating dot navigation that follows the "about" area. */
  inFloatingNav: boolean;
}

/** Sections the CV page can show; each one is a list of records. */
export type CVSectionId =
  | 'education' | 'experience' | 'publications' | 'presentations'
  | 'awards' | 'patents' | 'activities' | 'skills';

export interface ProfileLink {
  label: Localized<string>;
  href: string;
  /** Filename in `public/assets/icons/`. Omit for a generic link glyph. */
  icon?: string;
  /**
   * Set for a mark that is a single near-black colour, such as GitHub or X.
   * Those are lightened in dark mode; coloured marks are left alone.
   */
  monochrome?: boolean;
}

export const site = {
  /* ── Who you are ──────────────────────────────────────────────────────── */

  /** Shown in the navigation bar, the hero, the footer and the page title. */
  name: 'Your Name' as Localized<string>,
  /** Short role line, e.g. "Ph.D. Student @ Example University". */
  position: 'Ph.D. Student @ Example University' as Localized<string>,
  /**
   * Two or three words on what drives your work. Rendered large under your
   * name. Use `\n` to control the line break.
   */
  tagline: 'A One-Line Statement of\nWhat Your Research Is About' as Localized<string>,
  /** One sentence for the hero, below the tagline. Set to `null` to hide. */
  heroBlurb: 'A sentence summarising your experience and what you are working towards.' as Localized<string> | null,
  location: 'City, Country' as Localized<string>,
  email: 'you@example.com',

  /**
   * Portrait in `public/assets/images/`. Set to `null` for a text-only
   * profile — the layout adapts.
   */
  portrait: null as string | null,

  /**
   * Links beside your portrait and in the hero footer. These point at each
   * service's front page until you replace them with your own profiles,
   * e.g. `https://github.com/your-username`. Delete any you do not use.
   */
  links: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'contact-github.svg', monochrome: true },
    { label: 'Google Scholar', href: 'https://scholar.google.com/', icon: 'contact-googlescholar.svg' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'contact-linkedin.svg' },
    { label: 'X', href: 'https://x.com/', icon: 'contact-x.svg', monochrome: true },
    // { label: 'ORCID', href: 'https://orcid.org/', icon: 'contact-orcid.svg' },
  ] satisfies ProfileLink[],

  /**
   * GitHub handle for the contribution-graph card. `null` hides the card even
   * if the `githubActivity` section is enabled.
   */
  githubUsername: null as string | null,

  /**
   * Paragraphs of your introduction. `**bold**` and `[text](https://url)` are
   * rendered; everything else is plain text.
   */
  bio: [
    'I am a Ph.D. student at Example University, working in the Example Lab under Prof. Example Advisor. Two or three paragraphs is plenty — a visitor should know who you are in ten seconds.',
    'Say what you work on and why. Name the methods you use, the questions you ask, and the two or three areas you want to be remembered for.',
    'Close with where you are heading and why it matters. These paragraphs accept **bold** text and links.',
  ] as Localized<string>[],

  /* ── Section copy ─────────────────────────────────────────────────────── */

  /** Framing question above the research-interests grid. `null` hides it. */
  coreQuestion: 'What is the single question your research is trying to answer?' as Localized<string> | null,
  /** One paragraph describing how your work has progressed over time. */
  researchSummary: 'A short paragraph on how your research has evolved — the thread that connects your early work to what you do now.' as Localized<string> | null,
  /** Introduction under the "Projects" heading. */
  projectsIntro: 'Research and applied work.' as Localized<string> | null,
  /** Footnote under the "Publications" heading. `null` hides it. */
  publicationsNote: '* Equal contribution · † Corresponding author' as Localized<string> | null,

  /**
   * Your name as it appears in author lists, so it can be shown in bold.
   * Add every spelling you use, e.g. `['J. Doe', 'Jane Doe', 'Doe, J.']`.
   * These are matched literally and are not translated.
   */
  authorNames: ['Y. Name', '○○○'],

  /* ── Deployment ───────────────────────────────────────────────────────── */

  /** Canonical URL, used for social-preview metadata. Keep the trailing slash. */
  url: 'https://your-username.github.io/',
  /** `<meta name="description">` and the social-preview description. */
  description: 'Academic portfolio — publications, presentations, and projects.' as Localized<string>,
  /** 1200×630 image in `public/assets/images/`. `null` omits the preview. */
  previewImage: null as string | null,
  /**
   * Shows the "how to edit this" panel at the top of the About section.
   * Turn it off once you have replaced the sample content — that panel is
   * the only thing on the page that is about the template rather than you.
   */
  templateNotice: true,

  /* ── CV page ──────────────────────────────────────────────────────────── */

  /**
   * A printable CV at /cv.html, built from the records already in
   * `src/data/portfolio.ts`. Nothing is written twice: edit a publication or
   * a job once and both the home page and the CV follow.
   */
  cv: {
    /** Adds a "CV" link to the navigation and builds the page. */
    enabled: true,
    /** One line under the heading. */
    intro: 'Education, experience, publications, talks and awards. The same records as the home page, laid out to read and to print.' as Localized<string>,
    /**
     * Your own CV file, for the "Download PDF" button. Overwrite
     * `public/files/cv.pdf` with yours, or point this at another path.
     * Set it to `null` and the button disappears — the page still prints
     * cleanly with Ctrl+P either way.
     */
    pdf: '/files/cv.pdf' as string | null,
    /**
     * Which records appear, and in what order. Only the factual sections
     * belong here; the narrative ones (about, research interests, projects)
     * stay on the home page rather than being repeated.
     */
    sections: [
      'education',
      'experience',
      'publications',
      'presentations',
      'awards',
      'patents',
      'activities',
      'skills',
    ] as CVSectionId[],
  },

  /** Year shown in the footer. */
  copyrightYear: new Date().getFullYear(),
  /**
   * Name on the copyright line. Defaults to the template project rather than
   * to you, so an untouched copy claims nobody's work — put your own name
   * here when you publish.
   */
  copyrightHolder: 'Open Project Archive' as Localized<string>,
  /** Rights notice after the copyright line. `null` leaves it off. */
  rightsNotice: 'All rights reserved.' as Localized<string> | null,

  /* ── Sections ─────────────────────────────────────────────────────────── */

  sections: {
    hero: {
      enabled: true, inTopNav: false, inFloatingNav: false,
      label: 'Home',
    },
    about: {
      enabled: true, inTopNav: true, inFloatingNav: true,
      label: 'About',
    },
    researchInterests: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Research Interests',
    },
    researchTrajectory: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Research Trajectory',
    },
    competencies: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Competencies',
      heading: 'Competencies & Strengths',
    },
    news: {
      enabled: true, inTopNav: false, inFloatingNav: false,
      label: 'News',
    },
    experience: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Experience',
    },
    education: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Education',
    },
    skills: {
      enabled: true, inTopNav: false, inFloatingNav: true,
      label: 'Skills',
      heading: 'Technical Skills',
    },
    githubActivity: {
      enabled: false, inTopNav: false, inFloatingNav: false,
      label: 'GitHub',
      heading: 'GitHub Activity',
    },
    publications: {
      enabled: true, inTopNav: true, inFloatingNav: false,
      label: 'Publications',
    },
    presentations: {
      enabled: true, inTopNav: true, inFloatingNav: false,
      label: 'Presentations',
    },
    projects: {
      enabled: true, inTopNav: true, inFloatingNav: false,
      label: 'Projects',
    },
    awards: {
      enabled: true, inTopNav: true, inFloatingNav: false,
      label: 'Awards',
      heading: 'Honors and Awards',
    },
    patents: {
      enabled: false, inTopNav: true, inFloatingNav: false,
      label: 'Patents',
    },
    activities: {
      enabled: true, inTopNav: true, inFloatingNav: false,
      label: 'Activities',
      heading: 'Extracurricular Activities',
    },
  } satisfies Record<SectionId, SectionSetting>,
};

/** `true` when a section should be rendered. */
export function isEnabled(id: SectionId): boolean {
  return site.sections[id].enabled;
}

/** Enabled sections, in page order, that appear in the given navigation. */
export function navSections(nav: 'inTopNav' | 'inFloatingNav'): [SectionId, Localized<string>][] {
  return (Object.entries(site.sections) as [SectionId, SectionSetting][])
    .filter(([, setting]) => setting.enabled && setting[nav])
    .map(([id, setting]) => [id, setting.label]);
}

/** Short navigation label for a section — "Awards", not "Honors and Awards". */
export function sectionLabel(id: SectionId): Localized<string> {
  const setting: SectionSetting = site.sections[id];
  return setting.label;
}

/** Heading text for a section, falling back to its navigation label. */
export function sectionHeading(id: SectionId): Localized<string> {
  const setting: SectionSetting = site.sections[id];
  return setting.heading ?? setting.label;
}

/** DOM id for a section, used for anchors and scroll tracking. */
export const sectionDomId: Record<SectionId, string> = {
  hero: 'hero',
  about: 'about',
  researchInterests: 'research-interests',
  researchTrajectory: 'research-trajectory',
  competencies: 'competencies',
  news: 'news',
  experience: 'experience',
  education: 'education',
  skills: 'skills',
  githubActivity: 'github-activity',
  publications: 'publications',
  presentations: 'presentations',
  projects: 'projects',
  awards: 'awards',
  patents: 'patents',
  activities: 'activities',
};
