/**
 * Structural tests. They check that the site holds together for whatever
 * content is in `src/data/portfolio.ts` — they do not assert on the content
 * itself, so they keep passing after you replace the sample data.
 *
 * Everything that renders is checked in every configured language.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import { portfolio } from '../src/data/portfolio';
import { isEnabled, sectionDomId, site, locales, defaultLocale } from '../src/config/site';
import type { SectionId, SectionSetting } from '../src/config/site';
import { ui } from '../src/config/ui';
import { setLocale, t, alternateHref, localeFromPath, projectSlugFromPath, monthIndex, setPageDepth } from '../src/i18n';
import { Authors, ProjectCard, projectHref } from '../src/components/Content';

const sectionIds = Object.keys(site.sections) as SectionId[];

/** Sections that render even with no data; the rest are skipped when empty. */
const dataFor: Partial<Record<SectionId, unknown[]>> = {
  publications: portfolio.publications,
  presentations: portfolio.presentations,
  projects: portfolio.projects,
  awards: portfolio.awards,
  patents: portfolio.patents,
  activities: portfolio.activities,
  news: portfolio.news,
  experience: portfolio.experience,
  education: portfolio.education,
  researchInterests: portfolio.researchInterests,
  competencies: portfolio.competencies,
};

/** Runs `body` once per language, leaving the default language selected. */
function inEveryLocale(body: (locale: (typeof locales)[number]) => void) {
  for (const locale of locales) {
    setLocale(locale);
    body(locale);
  }
  setLocale(defaultLocale);
}

test('every enabled section renders, and disabled sections do not', () => {
  inEveryLocale(locale => {
    const html = renderToStaticMarkup(<App />);
    for (const id of sectionIds) {
      const domId = sectionDomId[id];
      const rows = dataFor[id];
      if (isEnabled(id)) {
        if (rows && rows.length === 0) continue;
        if (id === 'githubActivity' && !site.githubUsername) continue;
        assert.ok(html.includes(`id="${domId}"`), `[${locale}] enabled section "${id}" did not render`);
      } else {
        assert.ok(!html.includes(`id="${domId}"`), `[${locale}] disabled section "${id}" still rendered`);
      }
    }
  });
});

test('project ids are unique and shaped for permalinks', () => {
  const seen = new Set<string>();
  for (const project of portfolio.projects) {
    assert.match(project.id, /^project-[a-z0-9-]+$/, `bad project id: ${project.id}`);
    assert.ok(!seen.has(project.id), `duplicate project id: ${project.id}`);
    seen.add(project.id);
  }
});

test('project cards link to their destination, in every language', () => {
  inEveryLocale(locale => {
    for (const project of portfolio.projects) {
      const html = renderToStaticMarkup(<ProjectCard project={project} navigate={() => {}} />);
      assert.ok(html.includes(`href="${projectHref(project)}"`), `[${locale}] ${project.id} has no link`);
    }
  });
});

test('every detail page renders its content and a way back', () => {
  inEveryLocale(locale => {
    for (const project of portfolio.projects.filter(p => !p.url)) {
      const html = renderToStaticMarkup(<App projectId={project.id} />);
      assert.ok(html.includes('href="../index.html#'), `[${locale}] ${project.id} has no return link`);
      assert.ok(html.includes('id="overview"'), `[${locale}] ${project.id} has no overview`);
      assert.ok(html.includes('id="approach"'), `[${locale}] ${project.id} has no approach`);
      if (project.contributions?.length) assert.ok(html.includes('id="contributions"'));
      // A detail page must never link out through an unresolvable relative path.
      assert.ok(!/href="\.\.\/https?:/.test(html), `[${locale}] ${project.id} has a malformed neighbour link`);
    }
  });
});

test('cross-references point at projects that exist', () => {
  const ids = new Set(portfolio.projects.map(p => p.id));
  for (const competency of portfolio.competencies) {
    for (const id of competency.projects ?? []) {
      assert.ok(ids.has(id), `competency "${t(competency.title)}" references unknown project "${id}"`);
    }
  }
  for (const phase of portfolio.researchPhases) {
    for (const entry of phase.entries) {
      assert.ok(ids.has(entry.projectId), `phase ${phase.num} references unknown project "${entry.projectId}"`);
    }
  }
  // A bad projectId on a publication or talk would silently drop the button.
  for (const item of [...portfolio.publications, ...portfolio.presentations]) {
    if (!item.projectId) continue;
    assert.ok(ids.has(item.projectId), `"${t(item.title)}" references unknown project "${item.projectId}"`);
  }
});

test('resource buttons point somewhere usable', () => {
  const fields = ['paper', 'code', 'dataset', 'slides', 'poster', 'video'] as const;
  for (const item of [...portfolio.publications, ...portfolio.presentations]) {
    const where = t(item.title);
    for (const field of fields) {
      const href = item[field];
      if (!href) continue;
      assert.ok(
        /^(https?:\/\/|\/)/.test(href),
        `${where}: ${field} must be a URL or a path under public/, got "${href}"`
      );
      // A local file has to exist, or the button 404s.
      if (href.startsWith('/')) assert.ok(existsSync(`public${href}`), `${where}: missing public${href}`);
    }
    for (const link of item.links ?? []) {
      assert.match(link.href, /^(https?:\/\/|\/|#)/, `${where}: bad link "${link.href}"`);
    }
    // A bare DOI, not a doi.org URL: the template adds the prefix.
    if (item.doi) assert.match(item.doi, /^10\.\d{4,9}\//, `${where}: doi should look like 10.1000/example`);
  }
});

test('every local image referenced in the data exists', () => {
  const paths: string[] = [];
  if (site.portrait) paths.push(site.portrait);
  if (site.previewImage) paths.push(site.previewImage);
  for (const publication of portfolio.publications) if (publication.image) paths.push(publication.image);
  for (const project of portfolio.projects) {
    if (project.image) paths.push(project.image.src);
    if (project.cardImage) paths.push(project.cardImage.src);
    for (const image of project.cardImages ?? []) paths.push(image.src);
    for (const image of project.heroImages ?? []) paths.push(image.src);
    for (const shot of project.screenshots ?? []) paths.push(shot.src);
    for (const experiment of project.experimentalExperience ?? []) {
      if (experiment.image) paths.push(experiment.image.src);
    }
  }
  for (const path of paths) {
    if (path.startsWith('http')) continue;
    assert.ok(existsSync(`public${path}`), `missing image: public${path}`);
  }
});

test('your own name is highlighted in author lists', () => {
  const [first] = site.authorNames;
  if (!first) return;
  const html = renderToStaticMarkup(<Authors>{`A. Other, ${first}, and B. Third`}</Authors>);
  assert.ok(html.includes(`<strong>${first}</strong>`), 'author name was not emphasised');
});

test('the CV page renders its sections and nothing is empty', () => {
  if (!site.cv.enabled) return;
  const html = renderToStaticMarkup(<App page="cv" />);
  for (const id of site.cv.sections) {
    const rows = {
      education: portfolio.education, experience: portfolio.experience,
      publications: portfolio.publications, presentations: portfolio.presentations,
      awards: portfolio.awards, patents: portfolio.patents,
      activities: portfolio.activities, skills: portfolio.technicalSkills,
    }[id];
    // An empty section is skipped rather than rendered as a bare heading.
    assert.equal(
      html.includes(`id="cv-${id}"`), rows.length > 0,
      `cv section "${id}" should ${rows.length > 0 ? '' : 'not '}render`
    );
    if (site.cv.sections.filter(section => html.includes(`id="cv-${section}"`)).length > 1) {
      assert.equal(html.includes(`href="#cv-${id}"`), rows.length > 0,
        `CV section "${id}" should have a matching direct navigation link`);
    }
  }
  // The CV must stay reachable from the home page and lead back to it.
  assert.ok(html.includes('href="./"'), 'the CV must link back to its locale home directory');
  assert.ok(renderToStaticMarkup(<App />).includes('href="cv.html"'), 'no CV link in the navigation');
});

test('the CV includes the configured profile and contact links', () => {
  if (!site.cv.enabled) return;
  const html = renderToStaticMarkup(<App page="cv" />);
  const links = html.match(/<ul class="cv-profile-links"[^>]*>.*?<\/ul>/)?.[0] ?? '';
  assert.equal(Boolean(links), Boolean(site.email || site.links.length));
  // Render the expected attribute through React to handle escaped URL characters.
  const hrefAttribute = (href: string) => renderToStaticMarkup(<a href={href} />).match(/href="[^"]*"/)?.[0] ?? '';
  if (site.email) assert.ok(links.includes(hrefAttribute(`mailto:${site.email}`)));
  for (const link of site.links) {
    assert.ok(links.includes(hrefAttribute(link.href)), `missing CV profile link: ${link.href}`);
  }
});

test('the CV download points at a file that exists', () => {
  const pdf = site.cv.pdf;
  if (!pdf) return;
  if (pdf.startsWith('http')) return;
  assert.ok(pdf.startsWith('/'), `cv.pdf should be a path under public/, got "${pdf}"`);
  assert.ok(existsSync(`public${pdf}`), `missing public${pdf}`);
});

test('assets are linked relative to the page, not from the site root', () => {
  // A root-absolute path misses the repository segment when the site is
  // served from a subpath, which is what GitHub Pages does by default:
  // <user>.github.io/<repo>/ would look for the file at <user>.github.io/.
  const pages: [string, string][] = [
    ['home', renderToStaticMarkup(<App />)],
    ...(site.cv.enabled ? [['cv', renderToStaticMarkup(<App page="cv" />)] as [string, string]] : []),
  ];
  setPageDepth(1);
  pages.push(['project page', renderToStaticMarkup(<App projectId={portfolio.projects[0].id} />)]);
  setPageDepth(0);

  for (const [name, html] of pages) {
    const rooted = html.match(/(?:src|href)="\/(?:assets|files)[^"]*"/g);
    assert.equal(rooted, null, `${name} links an asset from the site root: ${rooted?.join(', ')}`);
  }
});

test('a project page reaches assets one level up', () => {
  setPageDepth(1);
  const html = renderToStaticMarkup(<App projectId={portfolio.projects[0].id} />);
  setPageDepth(0);
  for (const src of html.match(/src="[^"]*(?:assets|files)\/[^"]*"/g) ?? []) {
    assert.ok(src.includes('src="../'), `a project page should reach up for ${src}`);
  }
});

test('the site URL is usable for social-preview metadata', () => {
  assert.match(site.url, /^https?:\/\//, 'site.url must be absolute');
  assert.ok(site.url.endsWith('/'), 'site.url must end with a slash');
});

/* ── Translation ─────────────────────────────────────────────────────────── */

test('every interface string is translated into every language', () => {
  const missing: string[] = [];
  const check = (key: string, value: unknown) => {
    if (typeof value === 'string') return;
    const map = value as Record<string, string | undefined>;
    for (const locale of locales) {
      if (!map[locale]) missing.push(`${key}.${locale}`);
    }
  };
  for (const [key, value] of Object.entries(ui)) {
    if (value && typeof value === 'object' && !locales.some(l => l in value)) {
      // A group of strings, such as newsCategories.
      for (const [inner, innerValue] of Object.entries(value)) check(`${key}.${inner}`, innerValue);
    } else {
      check(key, value);
    }
  }
  assert.deepEqual(missing, [], `untranslated interface strings: ${missing.join(', ')}`);
});

test('every section label is translated into every language', () => {
  const missing: string[] = [];
  for (const id of sectionIds) {
    const setting: SectionSetting = site.sections[id];
    for (const field of ['label', 'heading'] as const) {
      const value = setting[field];
      if (value === undefined || typeof value === 'string') continue;
      for (const locale of locales) {
        if (!(value as Record<string, string | undefined>)[locale]) missing.push(`${id}.${field}.${locale}`);
      }
    }
  }
  assert.deepEqual(missing, [], `untranslated section labels: ${missing.join(', ')}`);
});

test('the language switcher links to a sibling page, not off the site', () => {
  if (locales.length < 2) return;
  const other = locales.find(locale => locale !== defaultLocale)!;

  setLocale(defaultLocale);
  assert.equal(alternateHref(other, false), `${other}/index.html`);
  assert.equal(alternateHref(other, true, 'alpha'), `../${other}/projects/alpha.html`);

  setLocale(other);
  assert.equal(alternateHref(defaultLocale, false), '../index.html');
  assert.equal(alternateHref(defaultLocale, true, 'alpha'), '../../projects/alpha.html');

  setLocale(defaultLocale);
});

test('a page URL maps back to its language and project', () => {
  const other = locales.find(locale => locale !== defaultLocale);
  assert.equal(localeFromPath('/'), defaultLocale);
  assert.equal(localeFromPath('/projects/alpha.html'), defaultLocale);
  assert.equal(projectSlugFromPath('/projects/alpha.html'), 'alpha');
  assert.equal(projectSlugFromPath('/'), undefined);
  if (other) {
    assert.equal(localeFromPath(`/${other}/`), other);
    assert.equal(localeFromPath(`/${other}/projects/alpha.html`), other);
    assert.equal(projectSlugFromPath(`/${other}/projects/alpha.html`), 'alpha');
  }
});

test('activity dates sort newest first in every language', () => {
  assert.ok(monthIndex('Mar. 2025 – Present') > monthIndex('Jun. 2024 – Aug. 2024'));
  assert.ok(monthIndex('2025. 3. – 현재') > monthIndex('2024. 6. – 2024. 8.'));
  assert.equal(monthIndex('Mar. 2025'), monthIndex('2025. 3.'));
  assert.equal(monthIndex('no date here'), 0);
});

test('language switching changes what the page says', () => {
  if (locales.length < 2) return;
  const rendered = locales.map(locale => {
    setLocale(locale);
    return renderToStaticMarkup(<App />);
  });
  setLocale(defaultLocale);
  const unique = new Set(rendered);
  assert.equal(unique.size, rendered.length, 'two languages rendered identical pages');
});
