import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Topic from '../../components/Topic';
import { AI_TOOLS, type ToolBlock } from '../../content/guides';
import { href, newTab } from '../../lib/router';
import { locale, t } from '../../lib/i18n';

/** A day such as 2026-12-03, written out in the reader's language. */
const day = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString(locale(), { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// The same three questions for every tool, so they can be compared.
const ROWS = [
  { key: 'bestFor', label: 'Best for' },
  { key: 'access', label: 'Who can access it' },
  { key: 'start', label: 'How to get started' },
] as const;

function Block({ block }: { block: ToolBlock }) {
  const text = (line: string) => t(line, block.date ? { date: day(block.date) } : undefined);
  return (
    <div>
      {block.label && (
        <h3 className="mb-3 flex flex-wrap items-center gap-2 font-medium text-white">
          {t(block.label)}
          {block.ended && (
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[var(--step-small)] font-medium text-white/75">{t('Ended')}</span>
          )}
        </h3>
      )}
      {block.points && (
        <ul className="space-y-2">
          {block.points.map((point) => (
            <li key={point} className="t-body flex gap-3">
              <span className="mt-[0.62rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{text(point)}</span>
            </li>
          ))}
        </ul>
      )}
      {block.steps && (
        <ol className="space-y-2">
          {block.steps.map((step, index) => (
            <li key={step} className="t-body flex gap-3">
              <span aria-hidden="true" className="tnum w-4 shrink-0 font-semibold text-accent">{index + 1}</span>
              <span>{text(step)}</span>
            </li>
          ))}
        </ol>
      )}
      {block.links && (
        <div className="mt-5 flex flex-wrap gap-2">
          {block.links.map((link) => (
            <a key={link.url} href={link.url} {...newTab(link.url!)} className="glass-button gap-1 px-3.5 py-1.5">
              {t(link.label)}
              <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">{t('(opens in a new tab)')}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/** Gemini, ChatGPT and Claude side by side: what each is for, who gets it, and how to start. */
export default function AiTools() {
  return (
    <div className="space-y-28 sm:space-y-36">
      {AI_TOOLS.map((tool) => (
        <Topic
          key={tool.id}
          id={tool.id}
          photo={tool.photo}
          title={t(tool.title)}
          intro={t(tool.intro)}
          meta={t('Last checked {date}', { date: day(tool.checked) })}
        >
          <dl className="space-y-2">
            {ROWS.map((row) => (
              <div key={row.key} className="grid gap-4 rounded-2xl bg-[var(--surface)] p-6 sm:grid-cols-[10rem_1fr] sm:gap-8">
                <dt className="text-[1.125rem] font-medium leading-snug text-accent">{t(row.label)}</dt>
                <dd className="space-y-6 [&>*+*]:border-t [&>*+*]:border-white/10 [&>*+*]:pt-6">
                  {tool[row.key].map((block, index) => (
                    <Block key={block.label ?? index} block={block} />
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Topic>
      ))}

      <a href={href('/career-hub', 'explore')} className="glass-button gap-2 px-5 py-2.5">
        <ArrowLeft size={16} aria-hidden="true" />
        {t('Back to Career Hub')}
      </a>
    </div>
  );
}
