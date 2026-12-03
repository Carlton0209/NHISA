/** One button of a resource: an external site (url) or a page on this site (path). */
export type Link = { label: string; url?: string; path?: string };

/** What a student is trying to do; each resource sits under its main use. */
export type Category =
  | 'Career advising'
  | 'Job & internship search'
  | 'Applications & interviews'
  | 'Profiles & networking'
  | 'Professional development'
  | 'AI & practice tools'
  | 'International student support'
  | 'Academics'
  | 'Research'
  | 'Production & tech'
  | 'Campus life'
  | 'Study away';

/** One resource, with the one-line reason a student would open it. */
export type Resource = {
  name: string;
  intro: string;
  category: Category;
  /** External site. */
  url?: string;
  /** A page on this site, e.g. '/career-hub/linkedin', or one of its sections, e.g. '/career-hub/linkedin?section=profile'. */
  path?: string;
  /** Several destinations for one resource, e.g. CAGE policies, training, reserve. */
  links?: Link[];
  note?: string;
  /** Left out of the Resource Library when another resource there already covers it. */
  hideInLibrary?: boolean;
};

/** A prompt to paste into an AI tool, with the fields to fill in. */
export type Prompt = { title: string; body: string; fields: string[] };

/** A message to copy and adapt. Students send it in English, so `sample` stays in English on every language. */
export type Example = { title: string; sample: string };

/** Something to do at this point, with an optional link to help do it. */
export type Action = { text: string; link?: Link };

/** One block of a section: a titled list of resources, and the steps, actions, prompt, table or examples that go with it. */
export type ResourceGroup = {
  title?: string;
  intro?: string;
  ids?: string[];
  /** A different line for some rows in this group only, by resource id; elsewhere they keep their own. */
  intros?: Record<string, string>;
  /** Numbers the rows, for resources meant to be used in this order. */
  ordered?: boolean;
  /** A short sequence to follow, shown numbered. */
  steps?: string[];
  /** Short advice, shown as bullets. */
  points?: string[];
  actions?: Action[];
  prompt?: Prompt;
  /** An example table, e.g. an application log. */
  table?: { columns: string[]; rows: string[][] };
  examples?: Example[];
  /** Short lines that say when to use this group, or where to go instead, each with an optional link. */
  notes?: { text: string; link?: Link }[];
  /** Tools that help but aren't needed, listed last under an "Optional tool" label. */
  optional?: string[];
};

/** A short block of advice under a section's resources. */
export type Tip = { title: string; points: string[] };

/** A titled block of resources on Campus Resources or Career Hub. */
export type Section = {
  id: string;
  title: string;
  intro: string;
  /** A resource id shown beside the introduction, e.g. the official rules to check first. */
  aside?: string;
  /** The groups are steps done in order: each one numbered, titled with its action, and joined to the next by a line. */
  stepped?: boolean;
  groups: ResourceGroup[];
  tips?: Tip[];
};
