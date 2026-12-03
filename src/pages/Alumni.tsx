import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Quote, User } from 'lucide-react';
import PageShell, { SectionHeading } from '../components/PageShell';
import Topic from '../components/Topic';
import { PHOTOS } from '../content/photos';
import { ALUMNI, ALUMNI_SECTIONS, EVENTS, type Alumnus } from '../content/alumni';
import { href } from '../lib/router';
import { locale, t } from '../lib/i18n';

export function alumniTitle(path: string) {
  const person = ALUMNI.find((a) => path === `/alumni/${a.id}`);
  return person ? `${person.name} · ${t('Alumni Connections')}` : t('Alumni Connections');
}

function ShareYourStory({ className = '' }: { className?: string }) {
  return (
    <a
      href={href('/about', 'get-involved')}
      className={`group flex flex-col overflow-hidden rounded-[1.25rem] bg-accent/[0.08] transition-colors duration-300 hover:bg-accent/[0.14] ${className}`}
    >
      <span className="pic-in block min-h-[10rem] flex-1 overflow-hidden">
        <img src={PHOTOS['nh-autumn'].src} alt={t(PHOTOS['nh-autumn'].alt)} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </span>
      <span className="block p-6">
        <span className="block text-[1.0625rem] font-semibold text-white">{t('Are you a Newhouse alum?')}</span>
        <span className="t-body mt-2 block">
          {t('Share your story over coffee and help the next class.')}
        </span>
        <span className="mt-5 flex items-center gap-2 text-sm font-medium text-accent">
          {t('Get involved')}
          <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </span>
    </a>
  );
}

function PhotoWall() {
  const industries = [...new Set(ALUMNI.map((a) => a.industry))].sort();
  const [industry, setIndustry] = useState<string | null>(null);
  const people = industry ? ALUMNI.filter((a) => a.industry === industry) : ALUMNI;

  if (!ALUMNI.length) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2].map((i) => (
          <div key={i} aria-hidden="true" data-reveal={String(i + 1)} className="flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-[1.25rem] bg-[var(--surface)] text-white/55">
            <User size={36} />
            <span className="t-meta">{t('Coming soon')}</span>
          </div>
        ))}
        <div data-reveal="4" className="flex lg:aspect-[4/5]">
          <ShareYourStory className="w-full" />
        </div>
        <p data-reveal className="t-body max-w-[60ch] sm:col-span-2 lg:col-span-4">
          {t('Our first coffee chats are being written up. Everyone we meet gets a place here.')}
        </p>
      </div>
    );
  }

  return (
    <>
      {industries.length > 1 && (
        <div className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label={t('Filter by industry')}>
          {[null, ...industries].map((value) => (
            <button
              key={value ?? 'all'}
              type="button"
              onClick={() => setIndustry(value)}
              aria-pressed={industry === value}
              className={`glass-button shrink-0 px-4 py-2 ${industry === value ? '' : 'text-white/75 hover:text-white'}`}
            >
              {value ?? t('All industries')}
            </button>
          ))}
        </div>
      )}
      <ul className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {people.map((person) => (
          <li key={person.id}>
            <a href={href(`/alumni/${person.id}`)} className="group block">
              <span className="block aspect-[4/5] overflow-hidden bg-night-800">
                <img
                  src={person.photo}
                  alt={person.photoAlt}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                />
              </span>
              <span className="mt-4 block text-lg font-semibold text-white">{person.name}</span>
              <span className="block text-sm text-white/60">
                {person.role}, {person.organization}
              </span>
              <span className="t-meta mt-2 block">{person.industry}</span>
            </a>
          </li>
        ))}
        <li>
          <ShareYourStory className="h-full" />
        </li>
      </ul>
    </>
  );
}

function Stories() {
  const withAdvice = ALUMNI.filter((a) => a.advice);
  if (!withAdvice.length) {
    return <div className="panel t-body max-w-2xl">{t('Advice from our first coffee chats will appear here.')}</div>;
  }
  return (
    <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
      {withAdvice.map((person) => (
        <a key={person.id} href={href(`/alumni/${person.id}`)} className="group flex flex-col rounded-2xl bg-[var(--surface)] p-7 transition-colors hover:bg-[#181d3d]">
          <Quote size={22} aria-hidden="true" className="text-accent" />
          <p className="mt-4 text-xl leading-relaxed tracking-[-0.01em] text-white/90">{person.advice}</p>
          <span className="t-meta mt-6 transition-colors group-hover:text-white/80">
            {person.name} · {person.role}, {person.organization}
          </span>
        </a>
      ))}
    </div>
  );
}

function Events() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = EVENTS.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  if (!upcoming.length) {
    return (
      <div className="panel t-body flex max-w-2xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <span>{t('No coffee chats scheduled yet. Get involved to hear about the next one.')}</span>
        <a href={href('/about', 'get-involved')} className="glass-button shrink-0 px-5 py-2.5">{t('Get involved')}</a>
      </div>
    );
  }
  return (
    <ul className="space-y-3">
      {upcoming.map((event) => (
        <li key={event.id} className="grid gap-4 rounded-2xl bg-[var(--surface)] p-6 sm:grid-cols-[8rem_1fr_auto] sm:items-center">
          <p className="tnum font-medium">
            {new Date(`${event.date}T12:00:00`).toLocaleDateString(locale(), { month: 'short', day: 'numeric', weekday: 'short' })}
            {event.time && <span className="block text-white/50">{event.time}</span>}
          </p>
          <div>
            <h3 className="text-[1.0625rem] font-semibold text-white">{event.title}</h3>
            <p className="t-body mt-1">{event.description}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-white/45">
              <MapPin size={14} aria-hidden="true" />
              {event.location}
            </p>
          </div>
          {event.signupUrl && (
            <a href={event.signupUrl} target="_blank" rel="noopener noreferrer" className="glass-button px-5 py-2.5">
              {t('Sign up')}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">{t('(opens in a new tab)')}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function Profile({ path, person }: { path: string; person: Alumnus }) {
  const facts = [
    ['Newhouse', `${person.program}, ${person.classOf}`],
    [t('Based in'), person.location],
    [t('Industry'), person.industry],
    ...(person.chatDate
      ? [[t('Coffee chat'), new Date(`${person.chatDate}T12:00:00`).toLocaleDateString(locale(), { month: 'long', year: 'numeric' })]]
      : []),
  ];
  return (
    <PageShell
      path={path}
      title={person.name}
      intro={`${person.role}, ${person.organization}`}
      back={{ label: t('Alumni Connections'), path: '/alumni' }}
    >
      <div className="grid gap-12 lg:grid-cols-[22rem_1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <img src={person.photo} alt={person.photoAlt} className="aspect-[4/5] w-full object-cover" />
          <dl className="mt-6 space-y-2 text-[var(--step-small)]">
            {facts.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 py-3">
                <dt className="text-white/50">{term}</dt>
                <dd className="text-right text-white/85">{value}</dd>
              </div>
            ))}
          </dl>
          {person.linkedin && (
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="glass-button mt-6 w-full px-5 py-3">
              {t('Connect on LinkedIn')}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only">{t('(opens in a new tab)')}</span>
            </a>
          )}
        </div>
        <article>
          <p className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">“{person.headline}”</p>
          <p className="t-lede mt-8">{person.intro}</p>
          <div className="mt-12 space-y-10">
            {person.questions.map((qa) => (
              <section key={qa.question}>
                <h2 className="text-[1.0625rem] font-semibold text-white">{qa.question}</h2>
                <p className="t-body mt-3">{qa.answer}</p>
              </section>
            ))}
          </div>
          {person.advice && (
            <aside className="panel mt-14 bg-accent/[0.08]">
              <h2 className="text-[1.0625rem] font-semibold text-accent">{t('Advice for international students')}</h2>
              <p className="mt-3 text-xl leading-relaxed tracking-[-0.01em] text-white/90">{person.advice}</p>
            </aside>
          )}
        </article>
      </div>
    </PageShell>
  );
}

export default function Alumni({ path }: { path: string }) {
  const id = path.split('/')[2];
  if (id) {
    const person = ALUMNI.find((a) => a.id === id);
    if (person) return <Profile path={path} person={person} />;
    return (
      <PageShell path={path} title={t('We couldn’t find that profile')}
        intro={t('It may have moved, or it hasn’t been published yet.')} back={{ label: t('Alumni Connections'), path: '/alumni' }}>
        <ShareYourStory className="max-w-md" />
      </PageShell>
    );
  }

  return (
    <PageShell
      path={path}
      title={t('People who did it')}
      intro={t('Every coffee chat with a Newhouse alum or professional becomes a profile: their path, their job search, their advice.')}
      jump={ALUMNI_SECTIONS.map((item) => ({ ...item, label: t(item.label) }))}
    >
      <div className="space-y-28 sm:space-y-36">
        <section id="meet" aria-labelledby="meet-title" className="scroll-mt-40">
          <SectionHeading
            id="meet-title"
            title={t('Meet Alumni & Professionals')}
            intro={ALUMNI.length ? t('Filter by industry, then open a profile.') : t('Open a profile to read the full conversation.')}
          />
          <PhotoWall />
        </section>
        <Topic id="stories" photo="nh-walkway" photoBelow title={t('Career Stories & Advice')} intro={t('What each person wishes they’d known.')}>
          <Stories />
        </Topic>
        <Topic id="events" photo="sims" photoBelow title={t('Events & Coffee Chats')} intro={t('Small-group chats, open to NHISA members.')}>
          <Events />
        </Topic>
      </div>
    </PageShell>
  );
}
