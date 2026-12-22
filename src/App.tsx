import { useEffect, useState } from 'react';
import { About, Activities, Awards, Competencies, GitHubCard, Patents, Presentations, Publications, ResearchInterests, SiteFooter, Timeline, TechnicalSkills } from './components/Content';
import { ResearchTimeline } from './components/ResearchTimeline';
import { Hero } from './components/Hero';
import { FloatingTOC } from './components/FloatingTOC';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { ProjectsSection } from './components/ProjectsSection';
import { CustomCursor } from './components/CustomCursor';
import { News } from './components/News';
import { ProjectPage } from './components/ProjectPage';
import { CVPage } from './components/CVPage';
import { portfolio } from './data/portfolio';
import { isEnabled, navSections, sectionHeading, site } from './config/site';
import { ui } from './config/ui';
import { t } from './i18n';
import { useSectionNavigation } from './hooks/useSectionNavigation';
import { Moon, Sun } from 'lucide-react';

export default function App({ projectId, page }: { projectId?: string; page?: 'cv' } = {}) {
  if (page === 'cv') return <CVPage />;
  const project = portfolio.projects.find(project => project.id === projectId);
  return project ? <ProjectPage project={project} /> : <HomePage />;
}

function HomePage() {
  const navigation = useSectionNavigation();
  const topNav = navSections('inTopNav');

  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme') === 'dark';
      if (saved) setDark(true);
      document.documentElement.setAttribute('data-theme', saved ? 'dark' : 'light');
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('section:not(.hero), .mj-paper, .project-card, .research-interest');
    const obs = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.removeAttribute('data-hidden');
          obs.unobserve(entry.target);
        }
      }),
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    );
    targets.forEach((el, i) => {
      el.setAttribute('data-hidden', '');
      el.style.transitionDelay = `${Math.min(i % 4 * 60, 180)}ms`;
      obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const toggleDark = () => {
    setDark(d => {
      const next = !d;
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
      try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
      return next;
    });
  };

  const themeButton = (className: string) => (
    <button className={className} onClick={toggleDark} aria-label={dark ? t(ui.toLightMode) : t(ui.toDarkMode)}>
      {dark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );

  return <><CustomCursor /><main className="homepage" ref={navigation.mainRef}>
    <a className="skip-link" href="#about">{t(ui.skipToContent)}</a>
    <div ref={navigation.navRef} className={`site-nav${navigation.menuOpen ? ' is-open' : ''}`} onKeyDown={event => {
      if (event.key === 'Escape' && navigation.menuOpen) {
        navigation.setMenuOpen(false);
        navigation.navRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
      }
    }}>
      <a className="site-name" href="index.html" onClick={event => navigation.navigate(event, '')}>{t(site.name)}</a>
      <div className="mobile-menu">
        <span>{t(site.name)}</span>
        <div className="mobile-menu-right">
          <LanguageSwitcher />
          {themeButton('theme-toggle')}
          <button className="menu-toggle" type="button" aria-expanded={navigation.menuOpen} aria-controls="section-navigation" onClick={() => navigation.setMenuOpen(open => !open)}>
            {navigation.menuOpen ? t(ui.closeMenu) : t(ui.openMenu)}
          </button>
        </div>
      </div>
      <nav id="section-navigation" className="section-nav" aria-label={t(ui.pageSections)}>
        <a href="index.html" aria-current={!navigation.active ? 'location' : undefined} onClick={event => navigation.navigate(event, '')}>{t(ui.home)}</a>
        {topNav.map(([id, label]) => (
          <a key={id} href={`#${navigation.domId(id)}`}
            aria-current={navigation.active === navigation.domId(id) ? 'location' : undefined}
            onClick={event => navigation.navigate(event, navigation.domId(id))}>{t(label)}</a>
        ))}
        {site.cv.enabled && <a href="cv.html">{t(ui.cvNav)}</a>}
      </nav>
      <div className="site-nav-right">
        <LanguageSwitcher />
        {themeButton('theme-toggle theme-toggle--desktop')}
      </div>
    </div>

    {isEnabled('hero') && <Hero onExplore={event => navigation.navigate(event, 'about')} />}
    <FloatingTOC />
    <div className="about-area">
      {isEnabled('about') && <About />}
      {isEnabled('researchInterests') && <ResearchInterests />}
      {isEnabled('researchTrajectory') && <ResearchTimeline />}
      {isEnabled('competencies') && <Competencies />}
      {isEnabled('news') && <News />}
      {isEnabled('experience') && <Timeline id="experience" title={sectionHeading('experience')} entries={portfolio.experience} supervisor />}
      {isEnabled('education') && <Timeline id="education" title={sectionHeading('education')} entries={portfolio.education} />}
      {isEnabled('skills') && <TechnicalSkills />}
      {isEnabled('githubActivity') && <GitHubCard />}
    </div>
    {isEnabled('publications') && <Publications />}
    {isEnabled('presentations') && <Presentations />}
    {isEnabled('projects') && <ProjectsSection navigate={navigation.navigate} />}
    {isEnabled('awards') && <Awards />}
    {isEnabled('patents') && <Patents />}
    {isEnabled('activities') && <Activities />}
    <SiteFooter />
  </main></>;
}
