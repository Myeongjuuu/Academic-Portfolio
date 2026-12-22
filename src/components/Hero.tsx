import type { MouseEvent } from 'react';
import { site } from '../config/site';
import { ui } from '../config/ui';
import { t } from '../i18n';
import { MultilineText } from './RichText';

/**
 * Full-height opening screen: name, role, tagline and contact links.
 * Disable it with `sections.hero.enabled = false` in `src/config/site.ts`.
 */
export function Hero({ onExplore }: { onExplore: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <section id="hero" className="hero" aria-label={t(ui.introduction)}>
      <div className="hero-intro">
        <h1 className="hero-name">{t(site.name)}</h1>
        <p className="hero-role">{t(site.position)}</p>
        <p className="hero-vision"><MultilineText>{t(site.tagline)}</MultilineText></p>
        {site.heroBlurb && <p className="hero-subjects">{t(site.heroBlurb)}</p>}
        <a className="hero-explore" href="#about" onClick={onExplore}>{t(ui.explore)}</a>
        <a className="hero-scroll-hint" href="#about" onClick={onExplore} aria-label={t(ui.goToIntroduction)}>
          <span className="hero-scroll-arrow">↓</span>
          <span className="hero-scroll-label">{t(ui.scroll)}</span>
        </a>
      </div>
      <div className="hero-bottom">
        <span className="hero-place">© {site.copyrightYear} {t(site.name)}</span>
        <div className="hero-contacts">
          <a href={`mailto:${site.email}`}>{t(ui.email)}</a>
          {site.links.map(link => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{t(link.label)}</a>
          ))}
        </div>
      </div>
    </section>
  );
}
