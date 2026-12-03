import type { PhotoKey } from './photos';
import type { Link } from './types';

/** Long-form guide pages linked from Career Hub. */
export const GUIDES = [
  {
    slug: 'ai-tools',
    title: 'AI Tools & Student Access',
    intro: 'What Gemini, ChatGPT and Claude are good for, what Syracuse gives you, and how to get started.',
  },
  {
    slug: 'linkedin',
    title: 'LinkedIn',
    intro: 'Set up your account, polish your profile and start networking.',
  },
  {
    slug: 'handshake',
    title: 'Handshake',
    intro: 'Like LinkedIn, but built for students and recent graduates.',
  },
  {
    slug: 'email-signature',
    title: 'Email Signature',
    intro: 'Set one up in Outlook in four steps.',
  },
];

export const LINKEDIN = {
  why: 'It builds your professional presence and puts you in front of opportunities early.',
  setup: [
    'Open LinkedIn on your phone or computer.',
    'Sign up with your personal email.',
    'Follow the prompts to set up your profile.',
    'Share your profile link in GroupMe.',
    'Connect with your peers.',
  ],
  profile: [
    {
      title: 'Profile Photo & Banner',
      points: [
        'Use a clear, well-lit photo on a simple background.',
        'Look professional and approachable.',
        'Pick a banner that reflects your work or interests.',
      ],
    },
    {
      title: 'Headline',
      points: [
        'Go beyond “Student”: say what you study or do, and what you’re aiming for.',
        'Use the words recruiters in your field search for.',
      ],
    },
    {
      title: 'About',
      points: [
        'Introduce your major, role and interests.',
        'Highlight what makes you stand out.',
        'Say what you’re looking for next.',
        'Keep it focused; don’t repeat your résumé.',
      ],
    },
    {
      title: 'Experience',
      points: [
        'Sum up each role and what you did.',
        'Use Action + Context + Result.',
        'Tie relevant skills to each role.',
        'Link work samples where you can.',
      ],
    },
    {
      title: 'Education',
      points: [
        'Add your university, degree, major and graduation date.',
        'Include activities, organizations and projects.',
      ],
    },
    {
      title: 'Skills',
      points: [
        'List specific skills for your field, such as copywriting, video editing or data analysis.',
        'Favor skills your experience can prove.',
      ],
    },
  ],
  networking: [
    {
      title: 'Start with Your Community',
      points: [
        'Connect with classmates, club members and people you meet at events.',
        'Reach out to alumni and professionals whose careers interest you.',
      ],
    },
    {
      title: 'Personalize Your Outreach',
      points: [
        'Say who you are and why you’re writing.',
        'Mention a shared connection, event or interest in their work.',
        'Keep it short, friendly and professional.',
      ],
    },
    {
      title: 'Ask to Learn',
      points: [
        'Ask one focused question about their role or path.',
        'When it fits, ask for a short informational chat.',
        'Build the relationship before asking for a referral.',
      ],
    },
    {
      title: 'Stay Connected',
      points: [
        'Thank people for their time.',
        'Comment thoughtfully on their posts.',
        'Share your projects and updates.',
        'Give people time to reply; don’t keep following up.',
      ],
    },
  ],
  prompts: [
    {
      title: 'Improve Your LinkedIn Profile',
      body: 'Act as an experienced recruiter in [industry]. Help me write a clear, professional LinkedIn headline and About section based on my résumé, current profile, and career goals. Before drafting, ask questions to understand my interests, strengths, and future direction. Keep the language natural and accurate, and do not invent qualifications.',
      fields: ['Résumé: [paste here]', 'Current LinkedIn profile: [paste here]', 'Career goals: [add here]'],
    },
  ],
};

export const HANDSHAKE = {
  why: [
    {
      title: 'A closed network',
      body: 'Employers here are hiring students and recent graduates.',
    },
    {
      title: 'Recruiters message you',
      body: 'With a strong profile, recruiters invite you to chats and info sessions.',
    },
    {
      title: 'Events posted here first',
      body: 'Recruiting events, virtual tours and portfolio reviews often appear here first.',
    },
  ],
  firstSteps: [
    { title: 'Log in', body: 'Use your Syracuse University account.' },
    { title: 'Upload your résumé', body: 'Handshake fills in your profile from it, saving about 20 minutes.' },
    { title: 'Lock in the basics', body: 'Add your graduation year, major, and GPA if it’s strong. Recruiters filter by these.' },
  ],
  nextSteps: [
    { title: 'Follow employers', body: 'Follow the companies you want to work for to get their jobs and events.' },
    { title: 'Set your intentions', body: 'Tell Handshake the roles and places you want.' },
    {
      title: 'Turn on alerts',
      body: 'Save a search like “Advertising Intern” in NYC, Chicago or LA to get new jobs by email.',
    },
  ],
};

/** One part of a row on the AI tools page: an optional label, then points or steps, then buttons. */
export type ToolBlock = {
  label?: string;
  /** Marks an offer that has closed. */
  ended?: boolean;
  /** Fills {date} in the points and steps, e.g. a deadline. */
  date?: string;
  points?: string[];
  steps?: string[];
  links?: Link[];
};

export type AiTool = {
  id: string;
  title: string;
  intro: string;
  photo: PhotoKey;
  /** The day the facts below were checked against the official pages. */
  checked: string;
  bestFor: ToolBlock[];
  access: ToolBlock[];
  start: ToolBlock[];
};

// Checked on 2026-12-03 against ai.syracuse.edu/ai-help, its.syr.edu/aiforstudents,
// gemini.google/us/students, support.google.com/googleone/answer/17422238 and
// help.openai.com/en/articles/20001493. Google's offer ends 2026-12-31; check it again then.
export const AI_TOOLS: AiTool[] = [
  {
    id: 'gemini',
    title: 'Gemini',
    intro: 'Google’s AI assistant. Syracuse gives you one way in; Google offers students another.',
    photo: 'hall-sunset',
    checked: '2026-12-03',
    bestFor: [
      {
        points: [
          'Exploring career paths and researching companies and roles.',
          'Drafting and revising with files from your Google Drive.',
        ],
      },
    ],
    access: [
      {
        label: 'Syracuse account',
        points: [
          'Included with your Syracuse account at no cost.',
          'Sign in with NetID@g.syr.edu, not a personal Gmail. Use this account for anything with University data.',
        ],
      },
      {
        label: 'Google’s student offer',
        date: '2026-12-31',
        points: [
          'A free 12-month Google AI Pro trial for U.S. college students 18 and older, on a personal Gmail account.',
          'Redeem by {date}. You verify through SheerID and add a payment method.',
          'When the trial ends, it renews at $19.99 a month unless you cancel.',
        ],
      },
    ],
    start: [
      {
        label: 'Syracuse account',
        steps: [
          'Go to gemini.google.com/app.',
          'Sign in with NetID@g.syr.edu. Already in a personal account? Click your profile icon, then Add another account.',
        ],
        links: [{ label: 'Open Gemini', url: 'https://gemini.google.com/app' }],
      },
      {
        label: 'Google’s student offer',
        steps: [
          'Signed in to your personal Gmail, open one.google.com/ai-student.',
          'Choose the student offer and verify through SheerID. It can take minutes or a few days.',
          'Add a payment method to finish. Cancel before the trial ends if you don’t want to pay.',
        ],
        links: [{ label: 'Check Google’s student offer', url: 'https://gemini.google/us/students/' }],
      },
    ],
  },
  {
    id: 'chatgpt',
    title: 'ChatGPT',
    intro: 'OpenAI’s AI assistant, on your own personal account.',
    photo: 'holden',
    checked: '2026-12-03',
    bestFor: [
      {
        points: ['Practicing mock interviews.', 'Matching your real experience to what a job asks for.'],
      },
    ],
    access: [
      {
        points: ['Anyone can sign up at chatgpt.com, free or paid.', 'It’s a personal account, so keep University data out of it.'],
      },
      {
        label: 'Student offer',
        ended: true,
        date: '2026-10-31',
        points: [
          'OpenAI’s 2026 Back to School offer gave eligible U.S. college students four free months of ChatGPT Plus. The last day to claim it was {date}.',
          'To claim it, students signed in to the account they wanted it on, verified enrollment through SheerID, then finished activation themselves.',
          'We found no newer student offer.',
        ],
        links: [{ label: 'Read OpenAI’s offer details', url: 'https://help.openai.com/en/articles/20001493-chatgpt-back-to-school-offer-for-students' }],
      },
    ],
    start: [
      {
        steps: [
          'Sign up or sign in at chatgpt.com.',
          'For a mock interview, paste the job description and ask it to interview you one question at a time, with feedback after each answer.',
          'To match your experience, paste the job’s requirements and your résumé, then ask which experiences fit each one. Don’t let it invent any.',
        ],
        links: [{ label: 'Open ChatGPT', url: 'https://chatgpt.com/' }],
      },
    ],
  },
  {
    id: 'claude',
    title: 'Claude / Claude Code',
    intro: 'Anthropic’s AI assistant, free for every Syracuse student. Claude Chat is for ideas and writing; Claude Code works on code.',
    photo: 'eggers-lincoln',
    checked: '2026-12-03',
    bestFor: [
      { label: 'Claude Chat', points: ['Brainstorming ideas and getting feedback on cover letters, emails and other writing.'] },
      { label: 'Claude Code', points: ['Building a portfolio website or changing a code project.'] },
    ],
    access: [
      {
        points: [
          'Every Syracuse student gets Claude Enterprise at no cost, with Chat, Cowork and Code included.',
          'Chat is ready once you sign up. Code needs its own request.',
          'Students keep Claude for 90 days after their last term. Export your chats before then.',
          'Claude doesn’t work in some countries, such as China. Signing in from one can get your Syracuse account banned.',
        ],
      },
    ],
    start: [
      {
        label: 'Claude Chat',
        steps: [
          'Open getclaude.syr.edu and sign up with your NetID. It takes about a minute.',
          'Sign in with your Syracuse email at claude.ai, in the desktop app or on your phone.',
        ],
        links: [{ label: 'Get Claude through Syracuse', url: 'https://getclaude.syr.edu/' }],
      },
      {
        label: 'Claude Code',
        steps: [
          'Open the school portal at getclaude.syr.edu/Products. Sign up for Claude first if you haven’t.',
          'Watch the short training video.',
          'Submit your request for Code.',
          'Once it’s on, which can take up to an hour, set it up with the ITS guide. The simplest way is the desktop app: sign in with your Syracuse email and click </>.',
        ],
        links: [
          { label: 'Request Claude Code access', url: 'https://getclaude.syr.edu/Products' },
          { label: 'ITS setup guide', url: 'https://ai.syracuse.edu/ai-help/claude-code-access.html' },
        ],
      },
    ],
  },
];
