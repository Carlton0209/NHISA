import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { resource } from '../content/resources';
import type { ResourceGroup, Resource, Section } from '../content/types';
import { href, newTab } from '../lib/router';
import { plural, t } from '../lib/i18n';
import Topic, { PointList } from './Topic';
import { ExampleCard, PromptCard } from './Samples';
import { SECTION_PHOTOS } from '../content/photos';

const host = (url: string) => new URL(url).hostname.replace(/^www\./, '');

/** One resource as an index row: name, why it matters, where it goes. `order` numbers it in a list meant to be done in sequence. */
export function ResourceRow({ id, item, showCategory = false, order }: { id: string; item: Resource; showCategory?: boolean; order?: number }) {
  const meta = item.path ? t('NHISA guide') : item.url ? host(item.url) : undefined;
  const newTabNote = <span className="sr-only">{t('(opens in a new tab)')}</span>;
  // The list itself is an <ol>, so screen readers already announce the position.
  const number = order !== undefined && (
    <span aria-hidden="true" className="tnum w-6 shrink-0 text-[var(--step-lead)] font-medium leading-tight text-accent">
      {order}
    </span>
  );
  const details = (
    <>
      <span className="row-title block text-[var(--step-lead)] font-medium leading-tight">{t(item.name)}</span>
      <span className="t-body mt-1.5 block">{t(item.intro)}</span>
      {item.note && <span className="t-meta mt-2 block">{t(item.note)}</span>}
      {meta && <span className={`t-meta mt-2.5 block ${item.path ? '!text-[var(--accent)]' : ''}`}>{meta}</span>}
    </>
  );

  if (item.links) {
    return (
      <li data-row-id={id} data-reveal>
        <div className="grid gap-5 rounded-2xl bg-[var(--surface)] p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8">
          <div className="flex min-w-0 items-baseline gap-4">
            {number}
            <div className="min-w-0">{details}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.links.map((link) => {
              const target = link.path ? href(link.path) : link.url!;
              return (
                <a key={target} href={target} {...newTab(target)} className="glass-button gap-1 px-3.5 py-1.5">
                  {t(link.label)}
                  {link.path ? <ArrowRight size={14} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
                  {!link.path && newTabNote}
                </a>
              );
            })}
          </div>
        </div>
      </li>
    );
  }

  const target = item.path ? href(item.path) : item.url!;
  const external = !item.path;
  const arrow = (className: string) =>
    external ? (
      <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className={`row-arrow ${className}`} />
    ) : (
      <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" className={`row-arrow is-forward text-accent ${className}`} />
    );
  // In the library the category closes the row at the margin, so the arrow follows the name instead.
  // Its rows move when the filter changes (transitionRows), so they skip the scroll entrance.
  if (showCategory) {
    return (
      <li data-row-id={id}>
        <a href={target} {...newTab(target)} className="row -mx-4 grid grid-cols-[1fr_auto] items-start gap-x-6 px-4 py-5">
          <span className="min-w-0">
            <span className="row-title block text-[var(--step-lead)] font-medium leading-tight">
              {t(item.name)}
              {arrow('ml-1.5 inline-block align-[-2px]')}
            </span>
            <span className="t-body mt-1.5 block max-w-[68ch]">{t(item.intro)}</span>
            {item.note && <span className="t-meta mt-2 block">{t(item.note)}</span>}
            {meta && <span className={`t-meta mt-2.5 block ${item.path ? '!text-[var(--accent)]' : ''}`}>{meta}</span>}
          </span>
          <span className="hidden whitespace-nowrap rounded-full bg-[var(--surface)] px-3 py-1 text-[var(--step-small)] sm:inline">{t(item.category)}</span>
          {external && newTabNote}
        </a>
      </li>
    );
  }
  // Elsewhere the destination closes the row at the margin; on phones it stays under the intro.
  return (
    <li data-row-id={id} data-reveal>
      <a href={target} {...newTab(target)} className="row -mx-4 grid grid-cols-[1fr_auto] items-start gap-x-6 px-4 py-5">
        <span className="flex min-w-0 items-baseline gap-4">
          {number}
          <span className="min-w-0">
            <span className="row-title block text-[var(--step-lead)] font-medium leading-tight">{t(item.name)}</span>
            <span className="t-body mt-1.5 block">{t(item.intro)}</span>
            {item.note && <span className="t-meta mt-2 block">{t(item.note)}</span>}
            {meta && <span className={`t-meta mt-2.5 block sm:hidden ${item.path ? '!text-[var(--accent)]' : ''}`}>{meta}</span>}
          </span>
        </span>
        <span className="flex items-center gap-2 pt-1">
          {meta && <span className={`t-meta hidden whitespace-nowrap sm:inline ${item.path ? '!text-[var(--accent)]' : ''}`}>{meta}</span>}
          {arrow('')}
        </span>
        {external && newTabNote}
      </a>
    </li>
  );
}

/** A resource set beside a section's introduction: one outlined link. */
export function AsideResource({ id }: { id: string }) {
  const item = resource(id);
  const target = item.path ? href(item.path) : item.url!;
  return (
    <a href={target} {...newTab(target)} data-row-id={id} className="row flex items-start gap-4 border border-white/15 p-5">
      <span className="min-w-0 flex-1">
        <span className="row-title block font-medium leading-tight text-white">{t(item.name)}</span>
        <span className="t-body mt-1.5 block">{t(item.intro)}</span>
        {item.url && <span className="t-meta mt-2.5 block">{host(item.url)}</span>}
      </span>
      <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="row-arrow mt-0.5 shrink-0" />
      {!item.path && <span className="sr-only">{t('(opens in a new tab)')}</span>}
    </a>
  );
}

/** Rows for a list of resource ids. `intros` swaps a row's line for this list only; `ordered` numbers the rows. */
export function ResourceList({ ids, intros, ordered = false }: { ids: string[]; intros?: Record<string, string>; ordered?: boolean }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <List className="space-y-1">
      {ids.map((id, index) => {
        const item = resource(id);
        const intro = intros?.[id];
        return <ResourceRow key={id} id={id} item={intro ? { ...item, intro } : item} order={ordered ? index + 1 : undefined} />;
      })}
    </List>
  );
}

const dot = <span className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />;

/** An example table, e.g. an application log. On phones each row becomes a short labelled list. */
function ExampleTable({ table }: { table: NonNullable<ResourceGroup['table']> }) {
  const columns = table.columns.map((column) => t(column));
  return (
    <div className="rounded-2xl bg-[var(--surface)] p-2 sm:p-3">
      <table className="hidden w-full text-left text-[0.9375rem] sm:table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="t-meta px-3 py-2.5 font-medium">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.join()} className="border-t border-white/10 align-top">
              {row.map((cell, index) => (
                <td key={index} className={`px-3 py-3 [text-wrap:pretty] ${index === 0 ? 'font-medium text-white' : 'text-white/75'}`}>{t(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="divide-y divide-white/10 sm:hidden">
        {table.rows.map((row) => (
          <li key={row.join()} className="p-4">
            <dl className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-1.5 text-[0.9375rem]">
              {row.map((cell, index) => (
                <div key={index} className="contents">
                  <dt className="t-meta pt-0.5">{columns[index]}</dt>
                  <dd className={index === 0 ? 'font-medium text-white' : 'text-white/75'}>{t(cell)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What a group holds, in reading order: steps, resources, advice, actions, a prompt, a table, examples, then optional tools. */
function GroupContent({ group, inStep = false }: { group: ResourceGroup; inStep?: boolean }) {
  return (
    <div className="space-y-4">
      {group.steps && (
        <ol className="space-y-2">
          {group.steps.map((step, index) => (
            <li key={step} className="flex items-baseline gap-5 rounded-2xl bg-[var(--surface)] px-6 py-4">
              <span className="tnum w-5 shrink-0 text-sm font-semibold text-accent">{index + 1}</span>
              <span className="text-white/80">{t(step)}</span>
            </li>
          ))}
        </ol>
      )}
      {group.ids && <ResourceList ids={group.ids} intros={group.intros} ordered={group.ordered} />}
      {group.points && (
        <ul className="space-y-2 rounded-2xl bg-[var(--surface)] p-6">
          {group.points.map((point) => (
            <li key={point} className="t-body flex gap-3">
              {dot}
              {t(point)}
            </li>
          ))}
        </ul>
      )}
      {group.actions && (
        <ul className="space-y-2">
          {group.actions.map((action) => (
            <li key={action.text} className="flex flex-col gap-4 rounded-2xl border border-accent/40 p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span>
                <span className="t-meta block !text-[var(--accent)]">{t('To do')}</span>
                <span className="mt-1 block font-medium text-white">{t(action.text)}</span>
              </span>
              {action.link?.url && (
                <a href={action.link.url} {...newTab(action.link.url)} className="glass-button shrink-0 gap-1 self-start px-3.5 py-1.5 sm:self-center">
                  {t(action.link.label)}
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">{t('(opens in a new tab)')}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
      {group.notes && (
        <div className="space-y-2 rounded-2xl border border-white/10 px-5 py-4">
          {group.notes.map((note) => {
            const target = note.link && (note.link.path ? href(note.link.path) : note.link.url!);
            return (
              <p key={note.text} className="t-body">
                {t(note.text)}
                {note.link && target && (
                  <>
                    {' '}
                    <a href={target} {...newTab(target)} className="inline-flex items-center gap-1 font-medium text-white underline decoration-1 underline-offset-4 hover:decoration-2">
                      {t(note.link.label)}
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </>
                )}
              </p>
            );
          })}
        </div>
      )}
      {group.prompt && <PromptCard prompt={group.prompt} folded={inStep} />}
      {group.table && <ExampleTable table={group.table} />}
      {group.examples?.map((example) => <ExampleCard key={example.title} example={example} />)}
      {group.optional && (
        <div className="pt-2">
          <p className="t-meta">{t('Optional tool')}</p>
          <ResourceList ids={group.optional} />
        </div>
      )}
    </div>
  );
}

/** One block of a section: its title and line, then its content. */
function GroupBlock({ group }: { group: ResourceGroup }) {
  return (
    <div>
      {group.title && <h3 className="mb-4 text-[var(--step-lead)] font-medium">{t(group.title)}</h3>}
      {group.intro && <p className="t-body -mt-1 mb-5">{t(group.intro)}</p>}
      <GroupContent group={group} />
    </div>
  );
}

/** Groups done in order: a numbered marker per step, joined by a line, with the step's action as its heading. */
function StepGroups({ groups }: { groups: ResourceGroup[] }) {
  return (
    <ol>
      {groups.map((group, index) => (
        <li key={group.title ?? index} className="relative grid grid-cols-[2.25rem_1fr] gap-x-4 pb-14 last:pb-0 sm:grid-cols-[2.75rem_1fr] sm:gap-x-6">
          {index < groups.length - 1 && (
            <span aria-hidden="true" className="absolute bottom-0 left-[1.125rem] top-12 w-px bg-white/15 sm:left-[1.375rem]" />
          )}
          <span aria-hidden="true" className="tnum flex h-9 w-9 items-center justify-center rounded-full border border-accent/50 font-semibold text-accent sm:h-11 sm:w-11">
            {index + 1}
          </span>
          <div className="min-w-0 pt-1 sm:pt-2">
            {group.title && <h3 className="text-[var(--step-lead)] font-medium leading-tight text-white">{t(group.title)}</h3>}
            {group.intro && <p className="t-body mt-2">{t(group.intro)}</p>}
            <div className="mt-5">
              <GroupContent group={group} inStep />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Every resource id a group lists, optional tools included. */
export const groupIds = (group: ResourceGroup) => [...(group.ids ?? []), ...(group.optional ?? [])];

/** How many resource rows a section lists. */
export const countResources = (section: Section) => section.groups.reduce((n, g) => n + groupIds(g).length, 0);

/** Titled sections (Campus Resources, Career Hub), each with its resource lists. */
export function SectionList({ sections, numbered = false }: { sections: Section[]; numbered?: boolean }) {
  return (
    <div className="space-y-28 sm:space-y-40">
      {sections.map((section, index) => (
        <Topic
          key={section.id}
          id={section.id}
          title={t(section.title)}
          intro={t(section.intro)}
          aside={section.aside && <AsideResource id={section.aside} />}
          meta={plural(countResources(section), { one: '{n} resource', other: '{n} resources' })}
          step={numbered ? { index: index + 1, total: sections.length } : undefined}
          photo={SECTION_PHOTOS[section.id]}
        >
          {section.stepped ? (
            <StepGroups groups={section.groups} />
          ) : (
            <div className="space-y-14">
              {section.groups.map((group, groupIndex) => (
                <GroupBlock key={group.title ?? groupIndex} group={group} />
              ))}
              {section.tips && <PointList items={section.tips} />}
            </div>
          )}
        </Topic>
      ))}
    </div>
  );
}
