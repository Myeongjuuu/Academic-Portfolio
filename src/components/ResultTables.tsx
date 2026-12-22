import type { Project } from '../types';
import { ui } from '../config/ui';
import { t } from '../i18n';
import type { Localized } from '../i18n';

/** Splits `method · 72.9 ± 1.2` into its parts so the estimate can be styled. */
function ResultValue({ value }: { value: string }) {
  const match = value.match(/^(.*?)(\d+(?:\.\d+)?)\s*±\s*(\d+(?:\.\d+)?)$/);
  if (!match) return <>{value}</>;
  return <>
    {match[1] && <span className="result-method">{match[1].replace(/\s*·\s*$/, '')}</span>}
    <span className="result-estimate"><span>{match[2]}</span><span>± {match[3]}</span></span>
  </>;
}

export function ResultTables({ tables, note }: { tables: NonNullable<Project['resultTables']>; note?: Localized<string> }) {
  return <section id="results">
    <h2>{t(ui.results)}</h2>
    <p>{t(note ?? ui.resultsDefaultNote)}</p>
    {tables.map(table => {
      const title = t(table.title);
      const columns = table.columns.map(column => t(column));
      const content = <>
        <p>{t(table.description)}</p>
        {table.groups.map(group => {
          const label = t(group.label);
          return (
            <div className="result-table-scroll" key={label} role="region" aria-label={`${title} — ${label}`} tabIndex={0}>
              <table className={`dataset-table result-table${columns.length > 6 ? ' result-table-wide' : columns.length <= 4 ? ' result-table-compact' : ''}`}>
                <caption>{label}</caption>
                <thead><tr>{columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
                <tbody>{group.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className={row.highlight ? 'model-row-highlight' : undefined}>
                    {row.cells.map((cell, i) => i === 0
                      ? <th scope="row" key={i}>{t(cell)}</th>
                      : <td key={i} data-label={columns[i]}><ResultValue value={t(cell)} /></td>)}
                  </tr>
                ))}</tbody>
              </table>
            </div>
          );
        })}
      </>;
      return table.collapsed
        ? <details className="result-table-group result-table-details" key={title}><summary>{title}</summary>{content}</details>
        : <div className="result-table-group" key={title}><h3>{title}</h3>{content}</div>;
    })}
  </section>;
}
