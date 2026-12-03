import type { Section } from './types';

/** The job search in order, from first plan to follow-up. */
export const CAREER_STEPS: Section[] = [
  {
    id: 'explore',
    title: 'Explore & Plan',
    intro: 'Know where you want to go before you apply. Start with a career advisor and the Job Search Playbook.',
    groups: [
      {
        ids: ['playbook', 'cdc', 'su-career-services', 'semester-checklist', 'ai-tools'],
        ordered: true,
        intros: { playbook: 'Choose two roles to explore, identify the skills they ask for, and set one goal for this week.' },
      },
    ],
  },
  {
    id: 'profile',
    title: 'Build Your Profile',
    intro: 'Start with a basic résumé, then make your LinkedIn, headshot and signature tell the same story.',
    groups: [
      { title: 'Your basic résumé', ids: ['resume-template', 'cdc-sample-resume', 'resume-basics'] },
      { title: 'Your online profile', ids: ['guide-linkedin', 'iris-photo', 'guide-email-signature'] },
    ],
    tips: [
      {
        title: 'Portfolio & Work Samples',
        points: [
          'Pick 2–3 course or personal projects that show the work you want to do.',
          'For each one, write down the goal, your own contribution and the result.',
        ],
      },
    ],
  },
  {
    id: 'opportunities',
    title: 'Find Opportunities',
    intro: 'Find internships and jobs, and explore employer sponsorship resources.',
    aside: 'cis-employment',
    groups: [{ ids: ['handshake-start', 'linkedin-jobs', 'interstride', 'careershift', 'cuseworks'] }],
  },
  {
    id: 'applications',
    title: 'Applications',
    intro: 'Tailor every résumé and cover letter to the job description.',
    stepped: true,
    groups: [
      {
        title: 'Find the 3–5 key requirements',
        intro: 'Highlight what the job description asks for: skills, tools, deliverables and qualifications.',
        prompt: {
          title: 'Analyze a Job’s Requirements',
          body: 'Act as an experienced recruiter. Analyze the job description below and identify the most important skills, qualifications, and experiences. Separate required qualifications from preferred ones, and highlight relevant keywords. Based on my résumé, suggest what I should emphasize in my application and identify any gaps without inventing experience.',
          fields: ['Job description: [paste here]', 'Résumé: [paste here]'],
        },
        optional: ['word-cloud'],
      },
      {
        title: 'Match each one with a real experience',
        intro: 'For each requirement, note one thing you actually did that shows it.',
        ids: ['resume-worksheet'],
      },
      {
        title: 'Adjust your résumé and cover letter',
        intro: 'Put your best matches where they’re easy to see: in your bullets and cover letter.',
        ids: ['resume-tailoring', 'su-resume'],
        notes: [
          { text: 'Found a job you want? Use these to make your résumé specific to that role, and ask Career Services for feedback.' },
          {
            text: 'No résumé yet? Start with a basic one in Step 2, Build Your Profile.',
            link: { label: 'Go to Step 2', path: '/career-hub?section=profile' },
          },
        ],
      },
      {
        title: 'Log the application',
        intro: 'One row per application. Update it whenever something changes.',
        table: {
          columns: ['Company', 'Role', 'Deadline', 'Status', 'Next Action'],
          rows: [
            ['Example Agency', 'Social Media Intern', 'Feb 15', 'Applied', 'Follow up by Mar 1'],
            ['Example Studio', 'Video Production Intern', 'Mar 1', 'Writing cover letter', 'Submit by Feb 26'],
          ],
        },
      },
    ],
  },
  {
    id: 'interviews',
    title: 'Interviews',
    intro: 'Use the STAR method, practice out loud, and send a thank-you within a day.',
    groups: [
      {
        title: 'Before',
        ids: ['interview-prep', 'cdc-interview-guide', 'su-interview', 'yoodli'],
        intros: { yoodli: 'Practice your answers out loud with an AI speaking coach.' },
        actions: [
          {
            text: 'Prepare 3–5 questions to ask the interviewer.',
            link: { label: 'Example questions', url: 'https://docs.google.com/document/d/1IQ1jwa-Nu8zZEHobZ5wt5b672_elTzLRhySQK3UIb9M/edit#heading=h.ks2kfavmlz4z' },
          },
        ],
      },
      {
        title: 'During',
        points: [
          'Answer with STAR: Situation, Task, Action, Result.',
          'Listen closely, and ask for clarification when a question is unclear.',
          'A brief pause to think is fine.',
          'Ask the questions you prepared, and follow up on what you hear.',
        ],
      },
      {
        title: 'After',
        actions: [
          {
            text: 'Send a thank-you email within a day. Mention one thing you discussed.',
            link: { label: 'Thank-you email example', url: 'https://docs.google.com/document/d/1IQ1jwa-Nu8zZEHobZ5wt5b672_elTzLRhySQK3UIb9M/edit#heading=h.cejtlww3vp3r' },
          },
        ],
      },
    ],
  },
  {
    id: 'networking',
    title: 'Networking & Outreach',
    intro: 'Start networking while you explore roles and employers.',
    groups: [
      {
        ids: ['guide-networking', 'careershift', 'outreach-toolkit', 'su-network'],
        intros: { careershift: 'Find people to contact at your target companies.' },
      },
      {
        title: 'Examples to adapt',
        intro: 'They stay in English, since that’s how you’ll send them. Swap in your own details.',
        examples: [
          {
            title: 'LinkedIn connection request',
            sample: 'Hi [Name], I’m a Newhouse student studying [program]. I enjoyed your post about [topic] and would love to learn from your work in [field]. Thank you, [First name]',
          },
          {
            title: 'Cold email',
            sample:
              'Subject: Syracuse student interested in your [area] work\n\nHello [Name],\n\nI came across your work on [specific project] while researching [company]. I’m studying [program] at Newhouse, and your approach to [specific challenge] caught my attention.\n\nIf you have 15 minutes in the next few weeks, I would love to ask how you got into [area]. I know your schedule is busy, and I’d appreciate any perspective you can share.\n\nThank you,\n[First name] | [Program] | [LinkedIn]',
          },
          {
            title: 'Three coffee chat questions',
            sample:
              '1. How did you get from [school or first job] to your role today?\n2. Which skills have been most useful in your work on [area]?\n3. If you were a student hoping to work in [field], what would you focus on now?',
          },
          {
            title: 'Follow-up after a coffee chat',
            sample:
              'Subject: Thank you for speaking with me\n\nHello [Name],\n\nThank you for taking the time to discuss [topic] today. I especially appreciated your advice about [specific point]. It gave me a clearer way to approach [next step].\n\nI’ll keep you posted as I explore [field]. Thank you again for your time.\n\nBest,\n[First name]',
          },
        ],
      },
      { title: 'Optional tool', ids: ['otter'] },
    ],
  },
];
