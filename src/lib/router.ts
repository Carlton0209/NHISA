import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { transitionPage } from './interactions';

export type Route = {
  path: string;
  section: string | null;
  /**
   * Counts address changes. The jump pills rewrite the address without a route change, so a later
   * link back to the section the route still names changes nothing else; this still moves the reader.
   */
  visit: number;
};

// Addresses from the earlier site, so shared links keep working.
const LEGACY: [RegExp, string][] = [
  [/^\/job\/(linkedin|handshake|email-signature)(\/.*)?$/, '/career-hub/$1$2'],
  [/^\/job(\/.*)?$/, '/career-hub'],
  [/^\/school\/(community|experience|it-support)$/, '/campus?section=student-life'],
  [/^\/school\/academics$/, '/campus?section=academics'],
  [/^\/school(\/.*)?$/, '/campus'],
  [/^\/visa$/, '/campus?section=international'],
  [/^\/(photo-wall|community)$/, '/alumni'],
  [/^\/career-access$/, '/resource-library'],
];

// Hash routes keep deep links working on GitHub Pages without rewrites.
function read(): Omit<Route, 'visit'> {
  const [raw, query = ''] = window.location.hash.replace(/^#/, '').split('?');
  const path = raw.replace(/\/+$/, '') || '/';
  for (const [pattern, target] of LEGACY) {
    if (pattern.test(path)) {
      const next = path.replace(pattern, target);
      window.history.replaceState(null, '', `#${next}${query && !next.includes('?') ? `?${query}` : ''}`);
      return read();
    }
  }
  return {
    path: path.startsWith('/') ? path : '/',
    section: new URLSearchParams(query).get('section'),
  };
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(() => ({ ...read(), visit: 0 }));
  const current = useRef(route);

  useEffect(() => {
    const onChange = () => {
      const next = { ...read(), visit: current.current.visit + 1 };
      const samePage = next.path === current.current.path;
      current.current = next;
      if (samePage) {
        setRoute(next);
        return;
      }
      // A new page: render it inside a view transition, starting at the top
      // unless the address points at a section.
      transitionPage(
        () => {
          flushSync(() => setRoute(next));
          if (!next.section) window.scrollTo(0, 0);
        },
        { toHome: next.path === '/' },
      );
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}

export const href = (path: string, section?: string) => `#${path}${section ? `?section=${section}` : ''}`;

/** Web links open in a new tab; mailto: and site links stay put. */
export const newTab = (url: string) => (/^https?:/.test(url) ? { target: '_blank', rel: 'noopener noreferrer' } : {});
