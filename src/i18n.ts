/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Translation plumbing.
 *
 *  The languages themselves are configured in `src/config/site.ts`; the UI
 *  wording lives in `src/config/ui.ts`. You rarely need to change this file.
 *
 *  Any user-visible string can be written in two ways:
 *
 *      title: 'Same in every language'
 *      title: { en: 'Publications', ko: '논문' }
 *
 *  A missing translation falls back to the default language, so you can add
 *  a second language gradually.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { locales, defaultLocale } from './config/site';

export type Locale = (typeof locales)[number];

/** A value that may be written once, or once per language. */
export type Localized<T = string> = T | Partial<Record<Locale, T>>;

/**
 * The language the page is being rendered in. Set once at startup (in the
 * browser) or once per page (while prerendering), and constant during a render,
 * so components can read it without threading a context through the tree.
 */
let currentLocale: Locale = defaultLocale;

export function setLocale(locale: Locale) {
  currentLocale = locale;
}

export function getLocale(): Locale {
  return currentLocale;
}

function isLocaleMap(value: unknown): value is Partial<Record<Locale, unknown>> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every(key => (locales as readonly string[]).includes(key));
}

/**
 * Resolves a possibly-translated value for the current language, falling back
 * to the default language and then to whichever translation exists.
 */
export function t<T>(value: Localized<T>): T {
  if (!isLocaleMap(value)) return value as T;
  const map = value as Partial<Record<Locale, T>>;
  const resolved = map[currentLocale] ?? map[defaultLocale];
  if (resolved !== undefined) return resolved;
  for (const locale of locales) {
    const fallback = map[locale];
    if (fallback !== undefined) return fallback;
  }
  // An empty translation map; callers treat this as an empty value.
  return '' as unknown as T;
}

/** Resolves every entry of a list of possibly-translated values. */
export function tAll<T>(values: Localized<T>[]): T[] {
  return values.map(value => t(value));
}

/**
 * Resolves against the default language, whatever is being rendered. Used for
 * sorting, so that a list keeps the same order in every language.
 */
export function tDefault<T>(value: Localized<T>): T {
  if (!isLocaleMap(value)) return value as T;
  const map = value as Partial<Record<Locale, T>>;
  const resolved = map[defaultLocale];
  if (resolved !== undefined) return resolved;
  for (const locale of locales) {
    const fallback = map[locale];
    if (fallback !== undefined) return fallback;
  }
  return '' as unknown as T;
}

const MONTH_ABBREVIATIONS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/**
 * Turns the start of a date string into a sortable number of months.
 * Understands `Mar. 2025`, `2025. 3.` and `2025년 3월`; a string with no
 * recognisable year sorts last.
 */
export function monthIndex(date: string): number {
  const start = date.split(/–|-|~/)[0];
  const year = start.match(/\d{4}/);
  if (!year) return 0;
  const abbreviation = start.match(/[A-Za-z]{3}/)?.[0].toLowerCase();
  let month = abbreviation ? MONTH_ABBREVIATIONS.indexOf(abbreviation) : -1;
  if (month < 0) {
    // A number that is not part of the year, e.g. the 3 in `2025. 3.`
    const numeric = start.replace(year[0], ' ').match(/\d{1,2}/);
    month = numeric ? Math.min(11, Math.max(0, parseInt(numeric[0], 10) - 1)) : 0;
  }
  return parseInt(year[0], 10) * 12 + month;
}

/* ── Where each language's pages live ─────────────────────────────────────── */

/**
 * Directory prefix for a language, relative to the site root. The default
 * language sits at the root; every other language gets a folder of its own:
 *
 *   en (default) → ''      → /index.html, /projects/alpha.html
 *   ko           → 'ko/'   → /ko/index.html, /ko/projects/alpha.html
 *
 * Because each language repeats the same structure, links *within* a language
 * are identical in every language and need no prefix.
 */
export function localeRoot(locale: Locale): string {
  return locale === defaultLocale ? '' : `${locale}/`;
}

/** How many directories deep a page sits, relative to the site root. */
export function pageDepth(locale: Locale, isProjectPage: boolean): number {
  return (locale === defaultLocale ? 0 : 1) + (isProjectPage ? 1 : 0);
}

/**
 * How deep the page being rendered sits. Set once per page, beside the
 * locale, so `asset()` can work out how far up to reach.
 */
let currentDepth = 0;

export function setPageDepth(depth: number): void {
  currentDepth = depth;
}

export function getPageDepth(): number {
  return currentDepth;
}

/**
 * Rewrites a path to a file in `public/` so it is relative to the page being
 * rendered. Write these paths from the site root in your config and data
 * files — `/assets/images/figure.svg`, `/files/cv.pdf` — and this turns them
 * into `assets/...` on a top-level page and `../assets/...` on a project
 * page. Without it the site only works when it is served from the root of a
 * domain: on GitHub Pages under `<user>.github.io/<repo>/`, every root path
 * would miss the repository segment and 404. URLs are left alone.
 */
export function asset(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return '../'.repeat(currentDepth) + path.slice(1);
}

/** Link from the page being rendered to the same page in another language. */
export function alternateHref(target: Locale, isProjectPage: boolean, projectSlug?: string): string {
  const up = '../'.repeat(pageDepth(currentLocale, isProjectPage));
  const page = isProjectPage && projectSlug ? `projects/${projectSlug}.html` : 'index.html';
  return `${up}${localeRoot(target)}${page}`;
}

/** Reads the language out of a pathname such as `/ko/projects/alpha.html`. */
export function localeFromPath(pathname: string): Locale {
  const segment = pathname.split('/').filter(Boolean)[0];
  return (locales as readonly string[]).includes(segment ?? '') ? (segment as Locale) : defaultLocale;
}

/** Reads the project slug out of a pathname, or `undefined` on the homepage. */
export function projectSlugFromPath(pathname: string): string | undefined {
  return pathname.match(/\/projects\/([a-z0-9-]+)\.html$/)?.[1];
}

/** `lang` attribute and `hreflang` value for a language. */
export const htmlLang: Record<Locale, string> = { en: 'en' };
