/**
 * Renders every page to static HTML, once per language.
 *
 *   en (default) → dist/index.html,     dist/projects/<slug>.html
 *   ko           → dist/ko/index.html,  dist/ko/projects/<slug>.html
 *
 * Each language repeats the same structure, so links inside a language are
 * identical in every language. Only the asset URLs differ, and those are
 * rewritten per directory depth below.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { portfolio } from '../src/data/portfolio';
import { site, locales, defaultLocale } from '../src/config/site';
import { ui } from '../src/config/ui';
import { setLocale, setPageDepth, t, localeRoot, pageDepth, htmlLang } from '../src/i18n';
import type { Locale } from '../src/i18n';

let template = readFileSync('dist/index.html', 'utf8');
if (!template.includes('<div id="root"></div>')) throw new Error('Missing prerender mount');

// Use stable entry paths to avoid a cached HTML page requesting a deleted
// content-hashed file after a GitHub Pages deployment. A content revision
// still lets fresh HTML bypass cached CSS and JS. Fail the build if either
// resource is missing or Vite's generated HTML does not reference it.
for (const [attribute, filename] of [['src', 'portfolio.js'], ['href', 'portfolio.css']] as const) {
  const path = `./assets/${filename}`;
  const reference = `${attribute}="${path}"`;
  if (!template.includes(reference)) throw new Error(`Missing entry reference: ${reference}`);
  const bytes = readFileSync(`dist/assets/${filename}`);
  if (!bytes.length) throw new Error(`Empty entry resource: ${filename}`);
  const revision = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  template = template.replaceAll(reference, `${attribute}="${path}?v=${revision}"`);
}

function escapeAttribute(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Rewrites `./assets/…` for a page that sits `depth` directories down. */
function atDepth(html: string, depth: number) {
  if (depth === 0) return html;
  return html.replace(/(src|href)="\.\//g, `$1="${'../'.repeat(depth)}`);
}

function withHead(html: string, extra: string) {
  return html.replace('</head>', `${extra}</head>`);
}

function withBody(html: string, markup: string) {
  return html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
}

const absolute = (path: string) => new URL(path.replace(/(^|\/)index\.html$/, '$1'), site.url).href;

/** `hreflang` links so search engines pair the languages up. */
function alternateLinks(pagePath: string) {
  if (locales.length < 2) return '';
  const links = locales.map(locale =>
    `    <link rel="alternate" hreflang="${htmlLang[locale]}" href="${escapeAttribute(absolute(localeRoot(locale) + pagePath))}" />`
  );
  links.push(`    <link rel="alternate" hreflang="x-default" href="${escapeAttribute(absolute(localeRoot(defaultLocale) + pagePath))}" />`);
  return `\n${links.join('\n')}\n  `;
}

function homeMetadata(locale: Locale) {
  const name = escapeAttribute(t(site.name));
  const description = escapeAttribute(t(site.description));
  const url = escapeAttribute(absolute(localeRoot(locale)));
  const preview = site.previewImage ? absolute(site.previewImage.replace(/^\//, '')) : null;
  return `
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${htmlLang[locale]}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${name}" />
    <meta property="og:description" content="${description}" />${preview ? `
    <meta property="og:image" content="${escapeAttribute(preview)}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${name}" />
    <meta name="twitter:card" content="summary_large_image" />` : `
    <meta name="twitter:card" content="summary" />`}${alternateLinks('index.html')}`;
}

/** Applies the per-language head: `lang`, title, description. */
function localized(html: string, locale: Locale, title: string) {
  return html
    .replace(/<html lang="[^"]*"/, `<html lang="${htmlLang[locale]}"`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeAttribute(title)}</title>`)
    .replace(
      /<meta name="author" content="[^"]*" \/>/,
      `<meta name="author" content="${escapeAttribute(t(site.name))}" />`
    )
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${escapeAttribute(t(site.description))}" />`
    );
}

// Projects with an external `url` link straight out and get no page of their own.
const detailProjects = portfolio.projects.filter(p => !p.url);
let pageCount = 0;

for (const locale of locales) {
  setLocale(locale);
  const root = localeRoot(locale);
  const name = t(site.name);

  if (root) mkdirSync(`dist/${root}`, { recursive: true });
  mkdirSync(`dist/${root}projects`, { recursive: true });

  setPageDepth(pageDepth(locale, false));
  const home = atDepth(localized(template, locale, name), pageDepth(locale, false));
  writeFileSync(`dist/${root}index.html`, withBody(withHead(home, homeMetadata(locale)), renderToString(<App />)));
  pageCount++;

  if (site.cv.enabled) {
    setPageDepth(pageDepth(locale, false));
    const page = atDepth(
      localized(template, locale, `${t(ui.cvNav)} | ${name}`),
      pageDepth(locale, false)
    );
    writeFileSync(
      `dist/${root}cv.html`,
      withBody(withHead(page, alternateLinks('cv.html')), renderToString(<App page="cv" />))
    );
    pageCount++;
  }

  setPageDepth(pageDepth(locale, true));
  for (const project of detailProjects) {
    const slug = project.id.replace(/^project-/, '');
    const page = atDepth(
      localized(template, locale, `${t(project.name)} | ${name}`),
      pageDepth(locale, true)
    );
    writeFileSync(
      `dist/${root}projects/${slug}.html`,
      withBody(withHead(page, alternateLinks(`projects/${slug}.html`)), renderToString(<App projectId={project.id} />))
    );
    pageCount++;
  }
}

setLocale(defaultLocale);
writeFileSync('dist/.nojekyll', '');
console.log(`Generated ${pageCount} static pages across ${locales.length} language(s).`);
