import { useEffect, useRef } from 'react';
import { BackToTop, TopBar } from './components/Navigation';
import SiteFooter from './components/SiteFooter';
import Home from './pages/Home';
import Campus from './pages/Campus';
import CareerHub, { careerHubTitle } from './pages/CareerHub';
import ResourceLibrary from './pages/ResourceLibrary';
import Alumni, { alumniTitle } from './pages/Alumni';
import About from './pages/About';
import Wall from './pages/Wall';
import WallReview from './pages/WallReview';
import { useRoute } from './lib/router';
import { t, useLanguage } from './lib/i18n';
import { installPointerLight, installTitleCapture } from './lib/interactions';
import { installReveal } from './lib/reveal';

function resolve(path: string) {
  const section = `/${path.split('/')[1] ?? ''}`;
  switch (section) {
    case '/campus': return { title: t('Campus Resources'), page: <Campus path={path} /> };
    case '/career-hub': return { title: careerHubTitle(path), page: <CareerHub path={path} /> };
    case '/resource-library': return { title: t('Resource Library'), page: <ResourceLibrary path={path} /> };
    case '/alumni': return { title: alumniTitle(path), page: <Alumni path={path} /> };
    case '/about': return { title: t('About Us'), page: <About path={path} /> };
    case '/wall':
      return path === '/wall/review'
        ? { title: 'Review desk', page: <WallReview path={path} /> }
        : { title: t('Find your moment'), page: <Wall path={path} /> };
    default: return { title: '', page: <Home /> };
  }
}

export default function App() {
  const { path, section, visit } = useRoute();
  // Every page re-renders in a new language as soon as it's picked.
  const language = useLanguage();
  const { title, page } = resolve(path);
  const firstRender = useRef(true);

  useEffect(() => {
    const removeLight = installPointerLight();
    const removeCapture = installTitleCapture();
    const removeReveal = installReveal();
    return () => {
      removeLight();
      removeCapture();
      removeReveal();
    };
  }, []);

  // The tab's title follows both the page and the language (the homepage's has no page title to change).
  useEffect(() => {
    document.title = title ? `${title} | NHISA` : `NHISA · ${t('Newhouse International Student Association')}`;
  }, [title, language]);

  // A link to the address already showing (the section you arrived at, then scrolled away from)
  // fires no hashchange, so scroll to its section here.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#/"]');
      if (!link || link.getAttribute('href') !== window.location.hash) return;
      const section = new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('section');
      const target = section ? document.getElementById(section) : null;
      if (!target) return;
      event.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Only a new page or section moves the reader; a new language leaves them where they are.
  useEffect(() => {
    const target = section ? document.getElementById(section) : null;
    if (target) {
      // Wait a frame so the new page has laid out before jumping into it.
      requestAnimationFrame(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: firstRender.current || reduced ? 'auto' : 'smooth' });
        firstRender.current = false;
      });
      return;
    }
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    // A new page (the router has already reset the scroll): move focus to its
    // heading for screen readers.
    document.querySelector<HTMLElement>('[data-page-title]')?.focus({ preventScroll: true });
  }, [path, section, visit]);

  return (
    <div className="min-h-screen">
      <a href="#main" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.querySelector<HTMLElement>('[data-page-title]')?.focus();
      }}>
        {t('Skip to content')}
      </a>
      <TopBar path={path} />
      {page}
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
