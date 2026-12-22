/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  YOUR CV CONTENT.
 *
 *  Everything below is fictional sample data, written to show how each field is
 *  used. Replace it with your own; delete any array you do not need and switch
 *  the matching section off in `src/config/site.ts`.
 *
 *  Any user-visible string can be written once, or once per language:
 *
 *      name: 'Project Alpha'
 *      name: 'Project Alpha'
 *
 *  A missing translation falls back to the default language, so a site that is
 *  only ever in one language can use plain strings throughout.
 *
 *  Field-by-field documentation lives in `src/types.ts`.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { PortfolioData } from '../types';

export const portfolio: PortfolioData = {
  /* ── Research interests ───────────────────────────────────────────────── */
  // Rendered as a grid of cards. The first card spans the full width.
  researchInterests: [
    {
      title: 'First Research Area',
      description: 'One or two sentences on what you study in this area and which methods you bring to it. Name the concrete techniques a reader should associate with you.',
    },
    {
      title: 'Second Research Area',
      description: 'Keep each description to a similar length so the grid stays balanced.',
    },
    {
      title: 'Third Research Area',
      description: 'Describe the problem rather than the project — projects go in their own section further down the page.',
    },
    {
      title: 'Fourth Research Area',
      description: 'Three to five areas works well. Fewer than three leaves the grid looking sparse.',
    },
  ],

  /* ── Research trajectory ──────────────────────────────────────────────── */
  // Stages of your work over time. `projectId` links an entry to a project
  // below; an id with no matching project renders as plain text.
  researchPhases: [
    {
      num: '01',
      label: 'FOUNDATIONS',
      sublabel: 'Early Work',
      period: '2021 – 2023',
      question: 'What question got you started?',
      entries: [
        {
          year: '2022', projectId: 'project-gamma',
          desc: 'The first study you ran end to end',
        },
        {
          year: '2023', projectId: 'project-beta',
          desc: 'Where you took the idea next',
        },
      ],
      keywords: [
        'Keyword One',
        'Keyword Two',
        'Keyword Three',
      ],
    },
    {
      num: '02',
      label: 'METHODS',
      sublabel: 'Method Development',
      period: '2023 – 2025',
      question: 'Which limitation of the earlier work did you set out to fix?',
      entries: [
        {
          year: '2024', projectId: 'project-alpha',
          desc: 'The method you built to address it',
        },
      ],
      keywords: [
        'Keyword Four',
        'Keyword Five',
      ],
    },
    {
      num: '03',
      label: 'APPLICATION',
      sublabel: 'Applied Work',
      period: '2025 – Present',
      question: 'How is the method being used now, and what does that reveal?',
      entries: [
        {
          year: '2025', projectId: 'project-delta',
          desc: 'Putting the work in front of real users',
        },
      ],
      keywords: [
        'Keyword Six',
        'Keyword Seven',
      ],
    },
  ],

  /* ── Future directions ────────────────────────────────────────────────── */
  futureDirections: [
    {
      label: 'A',
      title: 'First Direction You Want to Pursue',
      description: 'What you would work on next and why it follows from what you have done. This is the section prospective supervisors and collaborators read most closely, so be specific.',
      tags: [
        'Direction Tag',
        'Another Tag',
        'A Third Tag',
      ],
    },
    {
      label: 'B',
      title: 'Second Direction You Want to Pursue',
      description: 'A second, genuinely different direction. Two is usually enough; more starts to read as unfocused.',
      tags: [
        'Direction Tag',
        'Another Tag',
      ],
    },
  ],

  /* ── Competencies ─────────────────────────────────────────────────────── */
  // `projects` holds project ids, which become links to those projects.
  competencies: [
    {
      title: 'A Thing You Are Genuinely Good At',
      description: 'What you can do, at what scale, and how you know. Point to the work that demonstrates it rather than asserting it.',
      methods: [
        'Method',
        'Technique',
        'Tool',
      ],
      projects: ['project-alpha', 'project-beta'],
    },
    {
      title: 'A Second Strength',
      description: 'Pick strengths that distinguish you from others with the same degree. "Wrote Python" does not; "maintained a 40-person shared compute cluster" does.',
      methods: [
        'Method',
        'Technique',
      ],
      projects: ['project-delta'],
    },
    {
      title: 'A Third Strength',
      description: 'Three to five entries keeps this section readable.',
      methods: [
        'Method',
        'Technique',
        'Tool',
        'Framework',
      ],
    },
  ],

  /* ── Technical skills ─────────────────────────────────────────────────── */
  // Skill names stay the same in every language; only the category is
  // translated. Skills with an icon in `public/assets/icons/` get one
  // automatically — see `src/components/SkillIcon.tsx`.
  technicalSkills: [
    { category: 'Programming Languages', skills: ['Python', 'C', 'SQL', 'Bash', 'MATLAB'] },
    { category: 'Frameworks & Libraries', skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Hugging Face'] },
    { category: 'Experiment Tracking & Data', skills: ['Weights & Biases', 'TensorBoard', 'MySQL'] },
    { category: 'Development Tools', skills: ['Git', 'Linux', 'Docker', 'LaTeX'] },
    { category: 'Web Development', skills: ['JavaScript', 'TypeScript', 'React', 'HTML', 'CSS'] },
    { category: 'Languages', skills: ['English', 'Korean'] },
  ],

  // Optional homepage links for skill badges. Unlisted skills are not links.
  skillUrls: {
    Python: 'https://www.python.org/',
    C: 'https://en.cppreference.com/w/c',
    SQL: 'https://www.iso.org/standard/76583.html',
    Bash: 'https://www.gnu.org/software/bash/',
    MATLAB: 'https://www.mathworks.com/products/matlab.html',
    PyTorch: 'https://pytorch.org/',
    TensorFlow: 'https://www.tensorflow.org/',
    'Scikit-learn': 'https://scikit-learn.org/',
    'Hugging Face': 'https://huggingface.co/',
    'Weights & Biases': 'https://wandb.ai/',
    TensorBoard: 'https://www.tensorflow.org/tensorboard',
    MySQL: 'https://www.mysql.com/',
    Git: 'https://git-scm.com/',
    Linux: 'https://www.linux.org/',
    Docker: 'https://www.docker.com/',
    LaTeX: 'https://www.latex-project.org/',
    JavaScript: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    TypeScript: 'https://www.typescriptlang.org/',
    React: 'https://react.dev/',
    HTML: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    CSS: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  },

  /* ── News ─────────────────────────────────────────────────────────────── */
  // Newest first. Category must be Paper, Award, Career, Education or Activity.
  news: [
    {
      date: 'Nov. 2026', category: 'Paper',
      title: 'Paper accepted at the Example Conference 2027',
      detail: 'Optional second line with the paper title or a short note.',
    },
    {
      date: 'Sep. 2026', category: 'Award',
      title: 'Received the Example Graduate Fellowship',
    },
    {
      date: 'Mar. 2026', category: 'Career',
      title: 'Started as a Research Intern at Example Institute',
    },
    {
      date: 'Mar. 2025', category: 'Education',
      title: 'Began the Ph.D. programme at Example University',
    },
    {
      date: 'Jan. 2025', category: 'Activity',
      title: 'Organised the Example Reading Group',
      detail: 'Weekly sessions on recent work in the field.',
    },
  ],

  /* ── Publications ─────────────────────────────────────────────────────── */
  // Paper titles are usually left in the language they were published in.
  publications: [
    // Every resource field is optional, and each one you fill in becomes a
    // button. This first entry shows the lot; the others show fewer.
    {
      title: 'A Representative Title for Your Most Recent Paper',
      authors: 'Y. Name, A. Coauthor, and B. Advisor†',
      // Everything after the first ' · ' is shown as the status.
      venue: 'Example Conference 2027 · Under review',
      abstract:
        'Paste your abstract here and it appears behind an "Abstract" toggle, collapsed by default so the list stays scannable. Leave the field out and no toggle is drawn.',
      image: '/assets/images/placeholder-figure.svg',
      imageAlt: 'Describe what the figure shows, for readers using a screen reader.',
      imageWidth: 960,
      imageHeight: 440,
      // Links the project's own detail page; survives renaming the project.
      projectId: 'project-alpha',
      paper: 'https://example.com',
      doi: '10.1000/example',
      code: 'https://github.com/',
      dataset: 'https://example.com',
      bibtex: `@inproceedings{name2027representative,
  title     = {A Representative Title for Your Most Recent Paper},
  author    = {Name, Your and Coauthor, A. and Advisor, B.},
  booktitle = {Proceedings of the Example Conference},
  year      = {2027},
}`,
    },
    {
      title: 'An Earlier Paper, Shown Without a Figure',
      authors: 'C. Collaborator*, Y. Name*, and B. Advisor†',
      venue: 'Journal of Example Studies · Published',
      abstract:
        'A shorter entry: an abstract and two buttons. Keep abstracts to one paragraph — anything longer belongs on the project page.',
      image: null,
      imageAlt: null,
      projectId: 'project-beta',
      paper: 'https://example.com',
    },
    {
      // The plainest form: no abstract, no resources, no buttons.
      title: 'Your First Publication',
      authors: 'Y. Name and B. Advisor†',
      venue: 'Example Workshop 2025 · Published',
      image: null,
      imageAlt: null,
    },
  ],

  /* ── Presentations ────────────────────────────────────────────────────── */
  presentations: [
    // Talks take the same resource fields as publications. A poster is just
    // a PDF: drop it in `public/files/` and point at it.
    {
      status: 'Poster · Oct. 2026',
      title: 'A Representative Title for Your Most Recent Paper',
      authors: 'Y. Name and B. Advisor',
      venue: 'Example Conference 2026',
      location: 'City, Country',
      poster: 'https://example.com',
      projectId: 'project-alpha',
    },
    {
      status: 'Talk · Jun. 2026',
      title: 'An Earlier Paper, Shown Without a Figure',
      authors: 'Y. Name, C. Collaborator, and B. Advisor',
      venue: 'Example Symposium 2026',
      location: 'City, Country',
      abstract:
        'Talks can carry an abstract too — useful when the talk is not tied to a paper.',
      slides: 'https://example.com',
      video: 'https://example.com',
    },
    {
      status: 'Poster · Nov. 2025',
      title: 'Your First Publication',
      authors: 'Y. Name and B. Advisor',
      venue: 'Example Workshop 2025',
      location: 'City, Country',
    },
  ],

  /* ── Projects ─────────────────────────────────────────────────────────── */
  // Each project without a `url` gets its own prerendered page per language, at
  // `projects/<id minus the "project-" prefix>.html`.
  projects: [
    {
      id: 'project-alpha',
      type: 'Research',
      category: 'Method Development',
      name: 'Project Alpha',
      subtitle: 'The one-line description that sits under the title',
      date: '2024 – 2025',
      teaser: 'Two sentences a reader can skim. Say what the project does and what makes it different from the obvious approach.',
      tags: ['Primary Tag', 'Method', 'Benchmark'],
      goal: 'The first paragraph of the Overview section on the detail page. Explain the problem and why the existing approaches fall short.\n\nSeparate paragraphs with a blank line. Two or three paragraphs is plenty.',
      contributionLabel: 'My contributions',
      contributions: [
        'What you personally did, stated plainly — the whole detail page is read as your claim.',
        'A second contribution. Where the project was collaborative, say which part was yours.',
        'A third contribution.',
      ],
      // The first two card highlights appear on the project card.
      cardHighlights: [
        'The headline result, with the number that makes it concrete.',
        'The second thing worth knowing about this project.',
      ],
      cardEmphasis: 'the number that makes it concrete',
      steps: [
        'The Approach section is an ordered list. Start with how the data was prepared.',
        'Then the method itself.',
        'Then how it was evaluated, and against what.',
      ],
      datasetExperience: [
        {
          title: 'Benchmarks Used',
          description: 'A sentence on why these datasets and not others.',
          source: { label: 'Dataset documentation', href: 'https://example.com' },
          datasets: [
            { name: 'Dataset A', task: 'What you used it for' },
            { name: 'Dataset B', task: 'What you used it for' },
          ],
        },
      ],
      experimentalExperienceLabel: 'Experimental setup',
      experimentalExperience: [
        {
          title: 'Apparatus or protocol',
          description: 'What the setup was, and your role in running it.',
        },
        {
          title: 'Participants or sample',
          description: 'Scale of the data collection, if you ran one.',
        },
      ],
      resultsNote: 'Mean ± standard deviation over five seeds. Higher is better.',
      resultTables: [
        {
          title: 'Main Results',
          description: 'A sentence telling the reader what to look at in the table.',
          columns: ['Method', 'Metric A', 'Metric B'],
          groups: [
            {
              label: 'Dataset A',
              rows: [
                { cells: ['Baseline', '61.2 ± 1.8', '0.58 ± 0.03'] },
                { cells: ['Strong baseline', '67.4 ± 1.5', '0.64 ± 0.02'] },
                { cells: ['Project Alpha', '72.9 ± 1.2', '0.71 ± 0.02'], highlight: true },
              ],
            },
          ],
        },
        {
          title: 'Ablations',
          description: 'Collapsed by default so the main result stays in view.',
          collapsed: true,
          columns: ['Variant', 'Metric A'],
          groups: [
            {
              label: 'Dataset A',
              rows: [
                { cells: ['Full model', '72.9 ± 1.2'], highlight: true },
                { cells: ['− first component', '68.1 ± 1.6'] },
                { cells: ['− second component', '65.7 ± 1.9'] },
              ],
            },
          ],
        },
      ],
      stack: ['Python', 'PyTorch', 'Weights & Biases'],
      code: 'https://github.com/',
      relatedPublication: {
        title: 'A Representative Title for Your Most Recent Paper',
        venue: 'Example Conference 2027 · Under review',
      },
      image: {
        src: '/assets/images/placeholder-figure.svg',
        alt: 'Describe the figure for readers using a screen reader.',
        caption: 'An optional caption below the figure.',
      },
    },
    {
      id: 'project-beta',
      type: 'Research',
      category: 'Empirical Study',
      name: 'Project Beta',
      subtitle: 'A project shown with a comparison table instead of full results',
      date: '2023',
      teaser: 'A shorter entry. Not every project needs datasets, experiments and ablations — fill in only the fields you have.',
      tags: ['Primary Tag', 'Comparison'],
      goal: 'What you were comparing and why the answer was not obvious in advance.',
      steps: [
        'How the comparison was set up.',
        'What was held constant across conditions.',
        'How you decided which differences mattered.',
      ],
      modelComparison: {
        columns: [
          'Approach',
          'Accuracy',
          'Parameters',
          'Notes',
        ],
        rows: [
          { cells: ['Approach One', '58.3', '12M', 'Fastest to train'] },
          { cells: ['Approach Two', '64.1', '48M', 'Best accuracy / cost'], highlight: true },
          { cells: ['Approach Three', '64.8', '310M', 'Marginal gain, 6× the compute'] },
        ],
      },
      stack: ['Python', 'Scikit-learn'],
      code: null,
      relatedPublication: {
        title: 'An Earlier Paper, Shown Without a Figure',
        venue: 'Journal of Example Studies',
        url: 'https://example.com',
      },
      image: null,
    },
    {
      id: 'project-gamma',
      type: 'Research',
      category: 'Literature & Analysis',
      name: 'Project Gamma',
      subtitle: 'The minimal shape — overview, approach, findings',
      date: '2022',
      teaser: 'The smallest a project entry can be while still being worth a page of its own.',
      tags: ['Primary Tag'],
      goal: 'What you set out to establish.',
      steps: [
        'What you did.',
        'How you checked it.',
      ],
      studyFindings: {
        highlights: [
          'The first thing you concluded.',
          'The second thing you concluded.',
        ],
        scope: 'What this does and does not cover — the honest limits of the work.',
        source: { label: 'Full write-up', href: 'https://example.com' },
      },
      stack: ['Python'],
      code: null,
      relatedPublication: null,
      image: null,
    },
    {
      id: 'project-delta',
      type: 'Development',
      category: 'Web Application',
      name: 'Project Delta',
      subtitle: 'Something you built and shipped',
      date: '2025',
      teaser: 'Development projects use the same page, with screenshots in place of result tables.',
      tags: ['Web', 'Tooling'],
      goal: 'What the tool does and who it is for.',
      contributionLabel: 'What I built',
      contributions: [
        'The part of the system you were responsible for.',
        'What you had to figure out that was not obvious.',
      ],
      cardHighlights: [
        'Who uses it, and how much.',
        'The technical decision you would defend in an interview.',
      ],
      steps: [
        'How the application is structured.',
        'How data flows through it.',
        'How it is deployed and kept running.',
      ],
      screenshotsLabel: 'Screenshots',
      screenshots: [
        {
          src: '/assets/images/placeholder-screenshot.svg',
          alt: 'Describe what the screen shows.',
          caption: 'Main view',
          description: 'A sentence on what the user is doing on this screen.',
        },
        {
          src: '/assets/images/placeholder-screenshot.svg',
          alt: 'Describe what the screen shows.',
          caption: 'Second view',
          description: 'Two to six screenshots works well.',
        },
      ],
      stack: ['TypeScript', 'React', 'Docker'],
      code: 'https://github.com/',
      liveUrl: 'https://example.com',
      relatedPublication: null,
      image: null,
      cardImage: {
        src: '/assets/images/placeholder-screenshot.svg',
        alt: 'Describe what the screen shows.',
      },
    },
    {
      id: 'project-epsilon',
      type: 'Development',
      // With `url` set, the card links straight out and no detail page is built.
      url: 'https://github.com/',
      category: 'Open Source',
      name: 'Project Epsilon',
      subtitle: 'A project that links straight to its repository',
      date: '2024',
      teaser: 'Use this shape for small projects that do not need a page of their own.',
      tags: ['Tooling'],
      goal: 'Not shown — this project has no detail page.',
      steps: [],
      stack: ['Python'],
      code: 'https://github.com/',
      relatedPublication: null,
      image: null,
    },
  ],

  // Tags listed here appear first in the project filter bar, in this order.
  // Any tag you use but do not list is appended alphabetically.
  tagOrder: ['Primary Tag', 'Method', 'Benchmark', 'Comparison', 'Web', 'Tooling'],

  // Display text for the tags above. A tag with no entry is shown as written.
  tagLabels: {
    'Primary Tag': 'Primary Tag',
    Method: 'Method',
    Benchmark: 'Benchmark',
    Comparison: 'Comparison',
    Web: 'Web',
    Tooling: 'Tooling',
  },

  /* ── Awards ───────────────────────────────────────────────────────────── */
  awards: [
    {
      date: 'Sep. 2026',
      title: 'Example Graduate Fellowship',
      organization: 'Example Foundation',
      detail: 'Optional third line — the amount, the cohort size, or what it was for.',
    },
    {
      date: 'Dec. 2025',
      title: 'Best Poster Award',
      organization: 'Example Workshop 2025',
      detail: null,
    },
    {
      date: 'Feb. 2025',
      title: 'Dean\u2019s List',
      organization: 'Example University',
      detail: null,
    },
  ],

  /* ── Patents ──────────────────────────────────────────────────────────── */
  // Switched off by default in src/config/site.ts.
  patents: [
    {
      title: 'Title of the Filed Application',
      inventors: ['B. Advisor', 'Y. Name', 'A. Coauthor'],
      date: 'Jan. 2026',
      number: '00-0000-0000000',
      status: 'Patent Application · Filed',
    },
  ],

  /* ── Experience ───────────────────────────────────────────────────────── */
  // `description` may use ' · ' to separate the role from the supervisor.
  experience: [
    {
      title: 'Graduate Researcher · Example Lab',
      description: 'What you work on there, in one sentence. · Prof. B. Advisor',
      date: 'Mar. 2025 – Present',
      location: 'Example University',
      // url: 'https://example.edu',  // optional — turns the lab name into a link
    },
    {
      title: 'Research Intern · Example Institute',
      description: 'What you worked on there. · Dr. A. Coauthor',
      date: 'Jun. 2024 – Aug. 2024',
      location: 'City, Country',
    },
  ],

  /* ── Education ────────────────────────────────────────────────────────── */
  education: [
    {
      title: 'Ph.D. in Your Field · Example University',
      description: 'Thesis topic, or the focus of your coursework.',
      date: 'Mar. 2025 – Present',
      location: 'City, Country',
    },
    {
      title: 'B.S. in Your Field · Example University',
      description: 'Final-year project or honours topic.',
      date: 'Mar. 2021 – Feb. 2025',
      location: 'City, Country',
    },
  ],

  /* ── Activities ───────────────────────────────────────────────────────── */
  // Sorted automatically by start date, newest first. Dates are read in the
  // default language, so the order is the same in every language.
  activities: [
    {
      title: 'Example Reading Group',
      role: 'Organiser',
      date: 'Jan. 2025 – Present',
      description: 'What the group does and how often it meets.',
    },
    {
      title: 'Example Summer School',
      role: 'Participant',
      date: 'Jul. 2024 – Aug. 2024',
      description: 'What you worked on there.',
      url: 'https://example.com',
    },
    {
      title: 'Teaching Assistant · Example Course',
      role: 'Teaching Assistant',
      date: 'Sep. 2023 – Dec. 2023',
      description: 'Which course, and what you were responsible for.',
    },
    {
      title: 'Example Programming Club',
      role: 'Member',
      date: 'Mar. 2021 – Feb. 2023',
      description: 'What you built with the group.',
    },
  ],
};
