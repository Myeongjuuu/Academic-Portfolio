import { Cpu, Database, Layers, Network, BarChart2, Sigma, type LucideIcon } from 'lucide-react';
import { asset } from '../i18n';

/**
 * Skills whose icon ships in `public/assets/icons/<value>.svg`.
 * To add one, download the mark from https://simpleicons.org/ into that folder
 * (or run `node scripts/generate-skill-icons.mjs`) and add a line here.
 */
const brands: Record<string, string> = {
  Python: 'python', C: 'c', PyTorch: 'pytorch', TensorFlow: 'tensorflow',
  'Scikit-learn': 'scikitlearn', 'Hugging Face': 'huggingface',
  CUDA: 'nvidia', MySQL: 'mysql', 'Weights & Biases': 'weightsandbiases',
  Git: 'git', Linux: 'linux', Docker: 'docker', Conda: 'anaconda', LaTeX: 'latex',
  Bash: 'gnubash',
  JavaScript: 'javascript', TypeScript: 'typescript', React: 'react',
  HTML: 'html5', CSS: 'css3',
};

/**
 * Skills with no brand mark, shown with a functional glyph from Lucide.
 * MATLAB is here because Simple Icons carries no MATLAB mark.
 */
const symbols: Record<string, LucideIcon> = {
  SQL: Database,
  MATLAB: Sigma,
  LMDB: Database,
  'Multi-GPU Training': Cpu,
  'Distributed Training': Network,
  TensorBoard: BarChart2,
};

/**
 * Spoken languages, shown with a flag. Add an entry and drop the matching
 * flag SVG into `public/assets/icons/`.
 */
const flags: Record<string, { code: string; file: string }> = {
  English: { code: 'US', file: 'us.svg' },
  Korean: { code: 'KR', file: 'kr.svg' },
};

export function SkillIcon({ skill }: { skill: string }) {
  if (flags[skill]) {
    const { code, file } = flags[skill];
    return (
      <span className="skill-flag-wrap" aria-hidden="true">
        <img src={asset(`/assets/icons/${file}`)} alt="" className="skill-flag-img" />
        <span className="skill-flag-code">{code}</span>
      </span>
    );
  }
  if (brands[skill]) {
    return <img className="skill-icon" src={asset(`/assets/icons/${brands[skill]}.svg`)} alt="" aria-hidden="true" width={22} height={22} />;
  }
  const Icon = symbols[skill] ?? Layers;
  return <Icon className="skill-icon skill-symbol" size={22} strokeWidth={1.7} aria-hidden="true" />;
}
