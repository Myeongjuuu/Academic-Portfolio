# Academic Portfolio

A prerendered academic homepage for researchers and graduate students —
publications, presentations, projects with their own detail pages, a research
trajectory, a news feed, awards and a skills grid. Built with React, TypeScript and
Vite, and deployed to GitHub Pages by a workflow that ships with the repository.

Every page is rendered to static HTML at build time, so your publication list is
readable by search engines, by people with JavaScript disabled, and by anyone who
opens a project link directly.

![A tour of the template that scrolls through it rather than cutting between screenshots, with a caption under each stop naming the file you edit: the home page, the sample-content panel, publications, an abstract folded open with its resource links, a project page, the CV page and the records it shares with the home page, and the switch to dark mode](docs/images/tour.gif)

**[→ See it live](https://openprojectarchive.github.io/Academic-Portfolio/)** · [the CV page](https://openprojectarchive.github.io/Academic-Portfolio/cv.html)

<!--
  The tour above is docs/images/tour.gif. To replace it with a recording of
  your own site, either overwrite that file, or drag an .mp4 into the README
  editor on github.com — GitHub uploads it to its attachment CDN and turns it
  into a player. A video file committed to the repository will NOT play: the
  README sanitizer strips the tag, which is why this is a GIF.
-->

---

## What you get

- **One config file for everything personal** — `src/config/site.ts` holds your name,
  contact details, bio and which sections appear. Nothing about you is hard-coded in
  a component.
- **More than one language, if you want it.** Add a language code and the site is
  prerendered again under `/<code>/`, with a switcher and `hreflang` metadata, so
  every language is indexed. One language by default.
- **One data file for your CV** — `src/data/portfolio.ts` holds publications, projects,
  awards, education, experience and the rest.
- **Sixteen sections you can switch on and off** individually. Disabled sections vanish
  from the page, from both navigation bars and from the tests.
- **Project detail pages**, generated automatically at `projects/<slug>.html`, with
  datasets, results tables, screenshots and an "on this page" sidebar.
- **A CV page** at `cv.html`, built from the same records — so it can never drift out
  of step with the home page. Attach your own PDF, or let readers print it.
- **Abstract toggles and resource buttons** on publications and talks: project page,
  paper, DOI, code, dataset, slides, poster, video, BibTeX.
- **Light and dark themes**, remembered between visits.
- **Tests that check structure, not content** — they keep passing after you replace
  the sample data, and they catch broken image paths and dangling project references.

## Quick start

1. Click **Use this template** at the top of the repository (or fork it). Name the new
   repository `<your-username>.github.io` for a personal site, or anything you like for
   a project site.

2. Install and run it:

   ```sh
   npm ci
   npm run dev
   ```

   Open http://127.0.0.1:5173.

3. Edit `src/config/site.ts`. Start with `name`, `position`, `email`, `links`, `bio`
   and `url`. The page reloads as you save.

   Set `copyrightHolder` too — the footer credits this template until you do.

4. Replace the sample content in `src/data/portfolio.ts` with your own. Every field is
   documented in `src/types.ts`, and the sample data shows each one in use.

   The panel at the top of the About section explains this on the page itself;
   remove it with `templateNotice: false` once you are done.

5. Drop your portrait and figures into `public/assets/images/`, then point at them from
   the config and data files. Delete the three `placeholder-*.svg` files when you no
   longer need them.

6. Commit and push to `main`. The included workflow builds the site and publishes it.
   In **Settings → Pages**, set the source to **GitHub Actions** once.

## Where things live

| File | What it controls |
| --- | --- |
| `src/config/site.ts` | Your name, contact details, bio, site URL, languages, footer credit, and which sections appear |
| `src/data/portfolio.ts` | Publications, presentations, projects, awards, education, experience, news, skills |
| `src/config/ui.ts` | Wording of buttons, filters and built-in headings, per language |
| `src/types.ts` | Field-by-field documentation of every shape used in the data file |
| `src/styles/portfolio.css` | Homepage layout and typography |
| `src/styles/project-detail.css` | Project detail pages |
| `src/components/SkillIcon.tsx` | Which skills get which icon |
| `public/assets/images/` | Your portrait, publication figures, project screenshots |
| `public/assets/icons/` | Brand marks for the skills grid |

### Turning sections on and off

In `src/config/site.ts`:

```ts
sections: {
  publications: { enabled: true,  label: 'Publications', inTopNav: true,  inFloatingNav: false },
  patents:      { enabled: false, label: 'Patents',      inTopNav: true,  inFloatingNav: false },
  // …
}
```

- `enabled` — render the section at all.
- `inTopNav` — list it in the sticky bar at the top of the page.
- `inFloatingNav` — list it in the dot navigation that follows the long "about" area.

A section whose data array is empty is skipped even when enabled, so you can leave
`enabled: true` and simply not write any entries yet.

### Publications and talks

Each entry can carry an abstract and a row of resource buttons. Every field is
optional, and each one you fill in adds one button, always in the same order:

```ts
{
  title: 'A Representative Title',
  authors: 'Y. Name, A. Coauthor, and B. Advisor',
  venue: 'Example Conference 2027 · Under review',
  abstract: 'Shown behind an "Abstract" toggle, collapsed by default.',

  projectId: 'project-alpha',        // → "Project page", linked to that project
  paper: '/files/paper.pdf',         // a file in public/, or any URL
  doi: '10.1000/example',            // bare DOI; linked through doi.org
  code: 'https://github.com/you/repo',
  dataset: '…', slides: '…', poster: '…', video: '…',
  bibtex: `@inproceedings{…}`,       // expands into a copyable block
  links: [{ label: 'Reviews', href: '…' }],   // anything else
}
```

Talks in `presentations` take the same fields — attach a poster PDF with
`poster`, slides with `slides`, and a recording with `video`.

`projectId` points at an entry in `projects` rather than at a URL, so the
button keeps working when you rename the project. Put PDFs in `public/files/`
and they are served at `/files/<name>.pdf`.

### The CV page

`/cv.html` is built from the records already in `src/data/portfolio.ts` —
education, experience, publications, talks, awards, patents, activities and
skills. Nothing is written twice: add a paper once and it appears on both the
home page and the CV. The narrative sections stay on the home page.

```ts
cv: {
  enabled: true,                 // adds the "CV" link to the navigation
  pdf: '/files/cv.pdf',          // the Download button; null hides it
  sections: ['education', 'experience', 'publications', …],   // order
},
```

Overwrite `public/files/cv.pdf` with your own file. The page also has print
styles, so **Ctrl+P** gives a clean PDF with the site chrome stripped out and
link targets spelled in full — useful if you would rather not keep a separate
document up to date.

### Adding a project

Add an entry to `portfolio.projects`. The `id` must start with `project-`; the rest
becomes the filename, so `project-alpha` is published at `projects/alpha.html`.

Only `id`, `category`, `name`, `subtitle`, `date`, `teaser`, `tags`, `goal`, `steps`,
`stack`, `code`, `relatedPublication` and `image` are required — everything else
(`datasetExperience`, `resultTables`, `screenshots`, `studyFindings`, …) renders only
when you provide it.

Set `url` instead, and the card links straight out to that address with no detail
page built.

### Adding a skill icon

Brand marks come from [Simple Icons](https://simpleicons.org/). Add the skill to
`scripts/generate-skill-icons.mjs`, run `node scripts/generate-skill-icons.mjs`, then
map the skill name to the file in `src/components/SkillIcon.tsx`. Skills with no mark
fall back to a neutral glyph, so nothing breaks if you skip this.

### Languages

The site ships in one language, and nothing about writing it asks you to think
about translation — every field is a plain string.

If you want a second language, add its code to `locales` in
`src/config/site.ts`. Each language is then prerendered separately — the
default at the site root, the rest in a folder of their own — and a switcher
appears in the navigation bar:

```
/                       /projects/alpha.html        (default)
/ko/                    /ko/projects/alpha.html     (added language)
```

Any field then takes either one string or one per language, and a missing
translation falls back to the default:

```ts
name: 'Project Alpha',                             // every language
name: { en: 'Project Alpha', ko: '알파 프로젝트' },  // translated
```

See [docs/translations.md](docs/translations.md) for the full walkthrough.

## Commands

```sh
npm run dev      # development server with hot reload
npm run check    # TypeScript only
npm test         # structural tests
npm run build    # type-check, bundle, and prerender into dist/
npm run preview  # serve the production build
```

`dist/` and `node_modules/` are generated. Do not commit them.

## Deployment

The workflow in `.github/workflows/deploy.yml` runs on every push to `main`: it
installs locked dependencies, runs the tests, builds, and deploys `dist/`. No secrets
or API keys are needed.

One-time setup: in **Settings → Pages**, set **Source** to **GitHub Actions**.

The build writes one set of pages per language, each with the right relative asset
paths, plus `.nojekyll` so GitHub Pages serves the folders as they are.

Both layouts work: `username.github.io` and `username.github.io/<repo>/`. Write the
paths in your data files from the site root as the samples do — `/assets/images/x.svg`,
`/files/cv.pdf` — and the build rewrites each one relative to the page it lands on, so
nothing has to know the subpath. If you add an `<img>` to a component of your own, put
its path through `asset()` from `src/i18n.ts` and it will follow the same rule.

## Accessibility and performance

The template ships with skip links, visible focus styles, `aria-current` on the active
section, labelled regions, and a `prefers-reduced-motion` guard on the scroll
animations. Figures take `imageWidth` and `imageHeight` so the page does not shift as
they load. Keep writing real `alt` text — the sample data shows where it goes.

## Credits and licence

The visual layout descends from
[Jon Barron's personal website](https://jonbarron.info/), widely adapted across
academic homepages, and was rebuilt here in React.

Icons are third-party marks under their own licences, included alongside them in
`public/assets/icons/`: [Simple Icons](https://simpleicons.org/) (CC0),
[Lucide](https://lucide.dev/) (ISC) and [Bootstrap Icons](https://icons.getbootstrap.com/) (MIT,
for the LinkedIn mark only).
Brand marks remain the property of their respective owners and are used here to
identify the tools, not as endorsements.

The template itself is MIT licensed — see [LICENSE](LICENSE). You do not need to
credit it, though a link back is always welcome.

**The sample content is fictional.** Replace it before publishing; it exists only to
show how each field is used.
