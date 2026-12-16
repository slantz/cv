interface Link {
  type: "link";
  link: `https://${string}` | `http://${string}`;
  value: string;
}

export interface GithubUser {
  displayName: string;
  photoURL: `https://${string}` | `http://${string}`;
  email: `${string}@${string}`;
}

interface Text {
  type: "text";
  value: string;
}

export interface Contact {
  title: string;
  type: 'location' | 'email' | 'telegram' | 'discord';
  value: string;
  tracking?: 'email' | 'telegram' | 'discord';
  link?: `mailto:${string}` | `https://${string}` | `http://${string}`;
}

interface AboutSubTitle {
  major: string;
  duration: string;
  years: string;
}

interface Language {
  name: string;
  proficiency: string;
  level: 1 | 2 | 3 | 4 | 5;
}

interface Skill {
  key: string;
  order: number;
  level: 1 | 2 | 3 | 4 | 5;
  details: string[];
}

interface Social {
  github: {
    link: Link;
    tracking: string;
  };
  linkedin: {
    link: Link;
    tracking: string;
  };
  medium: {
    link: Link;
    tracking: string;
  };
  stackOverflow: {
    link: Link;
    tracking: string;
  };
  telegram: {
    link: Link;
    tracking: string;
  };
  discord: {
    link: Link;
    tracking: string;
  };
}

export interface SectionMeta {
  meta: {
    order: number;
    title: string;
    subtitle: string;
  }
}

export interface AboutSection {
  title: string;
  description: string;
  subtitle: AboutSubTitle;
  achievements: Array<{text: string; icon?: AchievementIcon}>;
  contact: Array<Contact>;
  languages: Array<Language>;
  skills: Array<Skill>;
  social: Social
}

export type AchievementIcon =
  | 'stake-pool'
  | 'product-launch'
  | 'team-leadership'
  | 'api-architecture'
  | 'accessibility'
  | 'mobile-app'
  | 'design-system'
  | 'modernization'
  | 'cardano-index'
  | 'portfolio'
  | 'game-provider'
  | 'rng-platform'
  | 'aggregator'
  | 'partnerships';

export interface EssaySection {
  // main titles
  company?: string;
  institution?: string;
  project?: string;
  platform?: string;

  // additional to title
  location?: string;

  // title, link or major
  title?: string;
  major?: string;
  projects?: Array<Link | Text>;

  // sub header like dates
  dates?: {
    startDate: string;
    endDate?: string;
  }

  // description or the list of links
  description?: string;
  links?: Array<Link>

  // badges
  keyProjects?: Array<string>;

  order?: number;
}

export interface CVData {
  about: AboutSection & SectionMeta;
  education: SectionMeta & {data: Array<EssaySection>}
  employment: SectionMeta & {data: Array<EssaySection>}
  projects: SectionMeta & {data: Array<EssaySection>}
  ownProjects: SectionMeta & {data: Array<EssaySection>}
  publications: SectionMeta & {data: Array<EssaySection>}
}

export interface FirestoreContactMessage {
  id: string
  name: string
  email: `${string}@${string}` // basic email pattern
  subject: string
  message: string
  read: boolean
  timestamp:
    | { _seconds: number; _nanoseconds: number }   // Firestore Admin SDK / serialized
    | { seconds: number; nanoseconds: number }     // Firestore Web SDK
    | Date                                         // in case it's converted early
    | string                                       // fallback for ISO strings
}
