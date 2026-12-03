import { ArrowUpRight } from 'lucide-react';
import { PromptCard } from '../../components/Samples';
import Topic, { PointList } from '../../components/Topic';
import { LINKEDIN } from '../../content/guides';
import { t } from '../../lib/i18n';

export default function LinkedIn() {
  return (
    <div className="space-y-28 sm:space-y-36">
      <Topic
        id="start"
        photo="nh3-wall"
        title={t('Why is LinkedIn important?')}
        intro={
          <>
            <p>{t(LINKEDIN.why)}</p>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="glass-button mt-7 px-5 py-2.5">
              {t('Open LinkedIn')}
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{t('(opens in a new tab)')}</span>
            </a>
          </>
        }
      >
        <h3 className="mb-4 text-[var(--step-lead)] font-medium text-white">{t('Create your account')}</h3>
        <ol className="space-y-2">
          {LINKEDIN.setup.map((step, index) => (
            <li key={step} className="flex items-baseline gap-5 rounded-2xl bg-[var(--surface)] px-6 py-4">
              <span className="tnum w-5 shrink-0 text-sm font-semibold text-accent">{index + 1}</span>
              <span className="text-white/80">{t(step)}</span>
            </li>
          ))}
        </ol>
      </Topic>

      <Topic id="profile" photo="nh1" title={t('Profile optimization')} intro={t('Show who you are, what you can do and where you’re headed.')}>
        <PointList items={LINKEDIN.profile} />
      </Topic>

      <Topic id="networking" photo="einhorn-path" title={t('Networking & outreach')} intro={t('Build real connections and keep them going.')}>
        <PointList items={LINKEDIN.networking} />
      </Topic>

      <Topic
        id="prompts"
        title={t('AI prompt')}
        intro={
          <>
            <p>{t('Paste this into an AI tool and fill in the brackets.')}</p>
            <p className="t-meta mt-4 italic">{t('Leave out sensitive personal details, and check what the AI writes.')}</p>
          </>
        }
      >
        <div className="space-y-6">
          {LINKEDIN.prompts.map((prompt) => (
            <PromptCard key={prompt.title} prompt={prompt} />
          ))}
        </div>
      </Topic>
    </div>
  );
}
