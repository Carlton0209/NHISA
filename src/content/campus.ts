import type { Section } from './types';

export const CAMPUS_SECTIONS: Section[] = [
  {
    id: 'academics',
    title: 'Academic Advising & Planning',
    intro: 'Plan courses, check degree requirements, find your advisor and keep track of deadlines.',
    groups: [{ ids: ['ug-advising', 'grad-advising', 'guidebook', 'advising-directory', 'myslice', 'academic-calendar'] }],
  },
  {
    id: 'research',
    title: 'Research & Databases',
    intro: 'Library guides and databases for papers, campaigns and audience research.',
    groups: [{ ids: ['library-guides', 'sage', 'mri', 'statista', 'mintel', 'warc'] }],
  },
  {
    id: 'production',
    title: 'Production & Equipment',
    intro: 'Studios, creator spaces and gear to borrow for your projects.',
    groups: [{ ids: ['facilities', 'creator-venues', 'cage'] }],
  },
  {
    id: 'international',
    title: 'International Student Resources',
    intro: 'Stay in status and learn your work options. The Center for International Services is the official source.',
    groups: [
      { title: 'Status & work authorization', ids: ['cis', 'cis-status', 'cis-employment', 'cis-cpt', 'cis-opt', 'cis-stem'] },
      {
        title: 'Looking for a job',
        ids: ['intl-job-seeking'],
        notes: [
          {
            text: 'Job boards, international-student-friendly employers and sponsorship resources are in the Career Hub.',
            link: { label: 'Go to Find Opportunities', path: '/career-hub?section=opportunities' },
          },
        ],
      },
    ],
  },
  {
    id: 'student-life',
    title: 'Student Life & Support',
    intro: 'Clubs, talks, student studios and tech help.',
    groups: [
      { title: 'Clubs & events', ids: ['extracurricular', 'events', 'event-promotion', 'style-guide'] },
      { title: 'Hands-on experience', ids: ['creator-crew', 'weiss', 'centers'] },
      { title: 'Tech support', ids: ['nics', 'adobe', 'windows365', 'classroom-tech', 'nh-training', 'printing', 'email-print'] },
    ],
  },
  {
    id: 'study-away',
    title: 'Study Abroad & Study Away',
    intro: 'Spend a semester in a media capital or abroad and still earn credit.',
    groups: [{ ids: ['study-away', 'nh-nyc', 'nh-la', 'su-abroad-apply'] }],
  },
];
