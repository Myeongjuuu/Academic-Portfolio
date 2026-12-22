# Publishing in more than one language

The template ships in one language. Nothing below is needed until you want a
second one — every field is an ordinary string until you make it otherwise.

Add a language and each one is prerendered to pages of its own, so search
engines index them all and readers without JavaScript get the right one.

## Adding a language

1. Add its code to `locales` in `src/config/site.ts`, and a short display name
   to `localeNames` beside it.
2. Add it to `htmlLang` in `src/i18n.ts`.
3. Add the key to every entry in `src/config/ui.ts` — that is the wording of
   buttons, filters and built-in headings. `npm test` fails until they are all
   there, and names the ones you missed.
4. Translate as much of `site.ts` and `portfolio.ts` as you want. Anything you
   skip falls back to the default language, so the site is never half-blank.

A switcher appears in the navigation bar as soon as there is more than one.

## How the pages are laid out

The first language in `locales` is the default and lives at the site root.
Every other language gets a folder:

```
dist/index.html                  →  /            (en, default)
dist/projects/alpha.html         →  /projects/alpha.html
dist/ko/index.html               →  /ko/
dist/ko/projects/alpha.html      →  /ko/projects/alpha.html
```

Because each language repeats the same structure, links *inside* a language are
written once and work in all of them. The language switcher is the only place
that crosses between them, and it keeps you on the same page.

Each page carries `<html lang>`, a canonical URL, and `hreflang` links pairing
the languages up.

## Writing a translated string

Any user-visible field takes either one string or one per language:

```ts
name: 'Project Alpha',                              // same in every language
name: { en: 'Project Alpha', ko: '알파 프로젝트' },   // translated
```

A missing translation falls back to the default language, so you can translate
gradually — the site never shows a blank.

Fields typed as plain `string` in `src/types.ts` are **not** translated. Those
are identifiers, file paths, URLs and product names: project `id`s, image
`src`s, `tags` (which are filter keys), and `stack` entries.

To give a tag different display text per language, use `tagLabels`:

```ts
tags: ['Benchmark'],
tagLabels: { Benchmark: { en: 'Benchmark', ko: '벤치마크' } },
```

## Where each kind of text lives

| Text | File |
| --- | --- |
| Your name, bio, section headings | `src/config/site.ts` |
| Your CV content | `src/data/portfolio.ts` |
| Buttons, filter labels, "On this page", … | `src/config/ui.ts` |

## Going back to one language

Cut `locales` down to a single entry:

```ts
export const locales = ['en'] as const;
export const defaultLocale = 'en';
```

The switcher disappears and one set of pages is built. Translation keys left
in your data are ignored, so you can delete them at your leisure.

## Dates and sorting

Activities are sorted newest first. The date is read from the **default**
language, so the order is identical in every language even when the formats
differ. `monthIndex` in `src/i18n.ts` understands `Mar. 2025`, `2025. 3.` and
`2025년 3월`; a date it cannot read sorts last rather than throwing.

## What is not translated

- **Author lists.** `site.authorNames` matches your name literally so it can be
  emboldened. List every spelling you use, in every script.
- **Publication titles**, in the sample data, are left as published. Translate
  them if you prefer — nothing stops you.
- **The 404 page.** GitHub Pages serves its own; the template does not add one.
