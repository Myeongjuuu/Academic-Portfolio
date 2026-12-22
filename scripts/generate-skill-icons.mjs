/**
 * Writes the brand marks used by the skills grid and the profile links into
 * public/assets/icons/.
 *
 * Add a `[filename, slug]` pair below, run `node scripts/generate-skill-icons.mjs`,
 * then map the skill to the generated file in src/components/SkillIcon.tsx.
 * Slugs are the `si…` export names from https://simpleicons.org/ — not every
 * product has one, and those that do not fall back to a neutral glyph.
 * See docs/skill-icons.md.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import * as icons from 'simple-icons';

/** [file written to public/assets/icons/<file>.svg, Simple Icons export suffix] */
const marks = [
  ['python', 'Python'],
  ['c', 'C'],
  ['gnubash', 'Gnubash'],
  ['pytorch', 'Pytorch'],
  ['tensorflow', 'Tensorflow'],
  ['scikitlearn', 'Scikitlearn'],
  ['huggingface', 'Huggingface'],
  ['nvidia', 'Nvidia'],
  ['mysql', 'Mysql'],
  ['weightsandbiases', 'Weightsandbiases'],
  ['git', 'Git'],
  ['linux', 'Linux'],
  ['docker', 'Docker'],
  ['anaconda', 'Anaconda'],
  ['latex', 'Latex'],
  ['javascript', 'Javascript'],
  ['typescript', 'Typescript'],
  ['react', 'React'],
  ['html5', 'Html5'],
  ['css3', 'Css'],
];

/**
 * Profile links in the sidebar. Same pairs, written with a `contact-` prefix
 * so they are easy to tell apart from the skills grid. Add a line for any
 * other profile you link to — `Researchgate` and `Bluesky` both exist.
 *
 * LinkedIn is absent: Simple Icons dropped it over trademark concerns, so
 * `contact-linkedin.svg` comes from Bootstrap Icons (MIT) and is not written
 * by this script. Do not delete it.
 */
const contactMarks = [
  ['github', 'Github'],
  ['googlescholar', 'Googlescholar'],
  ['x', 'X'],
  ['orcid', 'Orcid'],
];

// Some brand colours are too light to read on white; these are darkened.
// Github and X are the opposite — near-black, so they are lifted to the same
// ink the rest of the sidebar uses. See `monochrome` in src/config/site.ts for
// how they are kept legible in dark mode.
const overrides = {
  Anaconda: '398329',
  Nvidia: '528700',
  Huggingface: 'B98700',
  C: '56677F',
  Linux: '27232A',
  Weightsandbiases: 'B77900',
  Github: '303943',
  X: '303943',
};

function write(file, slug) {
  const icon = icons[`si${slug}`];
  if (!icon) throw new Error(`No Simple Icons entry "si${slug}" — check https://simpleicons.org/`);
  const color = overrides[slug] ?? icon.hex;
  return writeFile(
    `public/assets/icons/${file}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#${color}"><path d="${icon.path}"/></svg>\n`
  );
}

await mkdir('public/assets/icons', { recursive: true });
for (const [file, slug] of marks) await write(file, slug);
for (const [file, slug] of contactMarks) await write(`contact-${file}`, slug);
console.log(
  `Wrote ${marks.length} skill marks and ${contactMarks.length} contact marks to public/assets/icons/.`
);
