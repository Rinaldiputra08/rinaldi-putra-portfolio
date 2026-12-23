/**
 * A simple system diagram per project (by folder slug), drawn on the project card
 * until a real screenshot is added, and on the case study page.
 * Left: who uses it. Middle: what I built. Right: what it talks to.
 * `logo` must be a name known to src/lib/logos.ts; leave it out for no logo.
 */
export interface ArchNode {
  label: string;
  logo?: string;
}

export interface Architecture {
  clients: ArchNode[];
  core: ArchNode;
  services: ArchNode[];
}

export const architecture: Record<string, Architecture> = {
  'film-rights': {
    clients: [{ label: 'Admin CMS', logo: 'React' }, { label: 'Finance team' }],
    core: { label: 'Laravel API', logo: 'Laravel' },
    services: [{ label: 'MySQL', logo: 'MySQL' }, { label: 'Redis', logo: 'Redis' }, { label: 'AWS S3' }],
  },
  'ai-english-tutor': {
    clients: [{ label: 'Learner app', logo: 'Next.js' }, { label: 'Admin CMS', logo: 'React' }],
    core: { label: 'Laravel API', logo: 'Laravel' },
    services: [{ label: 'Google Speech', logo: 'Google Speech' }, { label: 'LLM scoring' }, { label: 'MySQL', logo: 'MySQL' }],
  },
  'klikfilm-platform': {
    clients: [{ label: 'KlikFilm app' }, { label: 'Ops CMS', logo: 'React' }],
    core: { label: 'Laravel APIs', logo: 'Laravel' },
    services: [{ label: 'Cinema partners' }, { label: 'Payments' }, { label: 'MySQL', logo: 'MySQL' }],
  },
  edufy: {
    clients: [{ label: 'Students' }, { label: 'Teachers' }, { label: 'Admin CMS' }],
    core: { label: 'Laravel API', logo: 'Laravel' },
    services: [
      { label: 'Zoom', logo: 'Zoom SDK' },
      { label: 'Xendit', logo: 'Xendit' },
      { label: 'Pusher', logo: 'Pusher' },
      { label: 'MySQL', logo: 'MySQL' },
    ],
  },
  'royalty-dsp': {
    clients: [{ label: 'Partner portal' }, { label: 'Admin (Orchid)' }],
    core: { label: 'Laravel', logo: 'Laravel' },
    services: [{ label: 'Approvals' }, { label: 'Statements' }, { label: 'MySQL', logo: 'MySQL' }],
  },
  cinetica: {
    clients: [{ label: 'Box office POS' }, { label: 'Cloud CMS' }],
    core: { label: 'Cloud API', logo: 'Laravel' },
    services: [
      { label: 'Local POS server', logo: 'Laravel' },
      { label: 'WebSockets', logo: 'Laravel WebSockets' },
      { label: 'MySQL', logo: 'MySQL' },
    ],
  },
};
