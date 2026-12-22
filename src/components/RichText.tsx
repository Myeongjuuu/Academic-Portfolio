import { Fragment } from 'react';
import type { ReactNode } from 'react';

/**
 * Renders the small amount of markup allowed in configurable prose:
 * `**bold**` and `[label](https://example.com)`. Everything else is literal,
 * so text from the config files can never inject markup.
 */
export function RichText({ children }: { children: string }) {
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(children)) !== null) {
    if (match.index > lastIndex) nodes.push(children.slice(lastIndex, match.index));
    if (match[1] !== undefined) {
      nodes.push(<strong key={match.index}>{match[1]}</strong>);
    } else {
      nodes.push(
        <a key={match.index} href={match[3]} target="_blank" rel="noopener noreferrer">{match[2]}</a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < children.length) nodes.push(children.slice(lastIndex));

  return <>{nodes.map((node, i) => <Fragment key={i}>{node}</Fragment>)}</>;
}

/** Splits a string on `\n` and renders each line separated by `<br />`. */
export function MultilineText({ children }: { children: string }) {
  const lines = children.split('\n');
  return <>{lines.map((line, i) => (
    <Fragment key={i}>{i > 0 && <br />}{line}</Fragment>
  ))}</>;
}
