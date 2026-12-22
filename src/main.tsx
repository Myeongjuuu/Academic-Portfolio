import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { portfolio } from './data/portfolio';
import { site } from './config/site';
import { ui } from './config/ui';
import { setLocale, t, localeFromPath, projectSlugFromPath } from './i18n';
import './styles/fonts.css';
import './styles/portfolio.css';
import './styles/project-detail.css';

// The language is decided by the URL, because each language is prerendered to
// pages of its own. Set it before the first render so the markup matches the
// server-rendered HTML that is being hydrated.
setLocale(localeFromPath(window.location.pathname));

const root = document.getElementById('root');
if (!root) throw new Error('Missing page root');

const slug = projectSlugFromPath(window.location.pathname);
const isCv = /(^|\/)cv\.html?$/.test(window.location.pathname);

// The built pages already carry the right title; this keeps the development
// server, which does not run the prerender step, in step with them.
const project = slug ? portfolio.projects.find(p => p.id === `project-${slug}`) : undefined;
if (project) document.title = `${t(project.name)} | ${t(site.name)}`;
else if (isCv) document.title = `${t(ui.cvNav)} | ${t(site.name)}`;
else document.title = t(site.name);

const app = (
  <StrictMode>
    <App projectId={slug ? `project-${slug}` : undefined} page={isCv ? 'cv' : undefined} />
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
