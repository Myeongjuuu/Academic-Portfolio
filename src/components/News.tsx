import { useState } from 'react';
import { portfolio } from '../data/portfolio';
import { sectionHeading } from '../config/site';
import { ui, fill } from '../config/ui';
import { t } from '../i18n';
import type { NewsCategory } from '../types';

const CATEGORIES: (NewsCategory | 'All')[] = ['All', 'Paper', 'Award', 'Career', 'Education', 'Activity'];

const tagClass: Record<NewsCategory, string> = {
  Paper: 'cat-paper',
  Award: 'cat-award',
  Career: 'cat-career',
  Education: 'cat-edu',
  Activity: 'cat-activity',
};

const DEFAULT_VISIBLE = 4;

export function News() {
  const [filter, setFilter] = useState<NewsCategory | 'All'>('All');
  const [expanded, setExpanded] = useState(false);

  const filtered = filter === 'All'
    ? portfolio.news
    : portfolio.news.filter(n => n.category === filter);

  const items = expanded ? filtered : filtered.slice(0, DEFAULT_VISIBLE);
  const hasMore = filtered.length > DEFAULT_VISIBLE;

  return (
    <section id="news">
      <div className="news-heading">
        <h2>{t(sectionHeading('news'))}</h2>
        <div className="news-filters" role="group" aria-label={t(ui.filterByCategory)}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`news-filter-btn${filter === cat ? ' active' : ''}`}
              onClick={() => { setFilter(cat); setExpanded(false); }}
              aria-pressed={filter === cat}
            >
              {t(ui.newsCategories[cat])}
            </button>
          ))}
        </div>
      </div>
      <div className="news-list">
        {items.map((item, i) => (
          <div key={i} className="news-item">
            <div className="news-left">
              <span className="news-date">{t(item.date)}</span>
              <span className={`news-tag ${tagClass[item.category] ?? ''}`}>{t(ui.newsCategories[item.category])}</span>
            </div>
            <div className="news-body">
              <p className="news-title">{t(item.title)}</p>
              {item.detail && <p className="news-detail">{t(item.detail)}</p>}
            </div>
          </div>
        ))}
      </div>
      {hasMore && (
        <button className="news-more-btn" onClick={() => setExpanded(e => !e)}>
          {expanded ? t(ui.showLess) : fill(t(ui.showMore), { count: filtered.length - DEFAULT_VISIBLE })}
        </button>
      )}
    </section>
  );
}
