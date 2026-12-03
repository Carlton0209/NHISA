import { ChevronDown } from 'lucide-react';
import CopyButton from './CopyButton';
import type { Example, Prompt } from '../content/types';
import { t } from '../lib/i18n';

/** An AI prompt to copy, with the fields the reader fills in. `folded` hides the text behind a toggle, for a step that only needs the Copy button in view. */
export function PromptCard({ prompt, folded = false }: { prompt: Prompt; folded?: boolean }) {
  const fields = prompt.fields.map((field) => t(field));
  const text = [t(prompt.body), '', ...fields].join('\n');
  const Heading = folded ? 'h4' : 'h3';
  const body = (
    <blockquote className="mt-5 rounded-xl bg-white/[0.04] p-5 leading-relaxed text-white/80">
      <p>{t(prompt.body)}</p>
      <p className="mt-4 text-sm text-white/55">
        {fields.map((field) => (
          <span key={field} className="block">
            {field}
          </span>
        ))}
      </p>
    </blockquote>
  );
  return (
    <figure className="panel">
      <figcaption className="flex flex-wrap items-center justify-between gap-4">
        <Heading className="text-[1.0625rem] font-semibold text-white">{t(prompt.title)}</Heading>
        <CopyButton text={text} label={t('Copy prompt')} />
      </figcaption>
      {folded ? (
        <details className="group mt-4">
          <summary className="t-meta inline-flex cursor-pointer list-none items-center gap-1.5 hover:text-white [&::-webkit-details-marker]:hidden">
            <ChevronDown size={14} aria-hidden="true" className="transition-transform group-open:rotate-180" />
            <span className="group-open:hidden">{t('Show the prompt')}</span>
            <span className="hidden group-open:inline">{t('Hide the prompt')}</span>
          </summary>
          {body}
          <p className="t-meta mt-3 italic">{t('Leave out sensitive personal details, and check what the AI writes.')}</p>
        </details>
      ) : (
        body
      )}
    </figure>
  );
}

/** A message to copy and adapt. It is sent in English, so it stays in English on every language. */
export function ExampleCard({ example }: { example: Example }) {
  return (
    <figure className="panel">
      <figcaption className="flex flex-wrap items-center justify-between gap-4">
        <h4 className="text-[1.0625rem] font-semibold text-white">{t(example.title)}</h4>
        <CopyButton text={example.sample} />
      </figcaption>
      <blockquote lang="en" translate="no" className="mt-5 whitespace-pre-line rounded-xl bg-white/[0.04] p-5 leading-relaxed text-white/80">
        {example.sample}
      </blockquote>
    </figure>
  );
}
