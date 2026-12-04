export type Locale = 'kk' | 'ru' | 'en';

export type ProjectCategory = 'all' | 'web' | 'bots' | 'systems';


export interface ProjectItem {
  id: 'ensopay' | 'pharmacy-is' | 'sweetsaver' | 'university-system' | 'job-matching-bot';
  index: string;
  title: string;
  roleTag: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  summary: string;
  problem: string;
  contribution: string;
  learned: string;
  stack: string[];
  statusNote: string;
  appliedCourseLink: string;
}

export interface CourseGroup {
  id: 'se' | 'web-data' | 'ml' | 'systems' | 'blockchain';
  title: string;
  courses: string[];
  relatedProject?: string;
  note: string;
}

export interface SiteDictionary {
  screensaver: { wakeHint: string };
  tabTitles: { idle: string; away: string };
  meta: {
    title: string;
    description: string;
    socialImageAlt: string;
  };
  skipToContent: string;
  bootSubtitle: string;
  contact: {
    meta: { title: string; description: string };
    headline: string;
    invitation: string;
    intro: string;
    profiles: string;
  };
  nav: {
    primaryLabel: string;
    projects: string;
    about: string;
    interests: string;
    contact: string;
    menuOpen: string;
    menuClose: string;
    langLabel: string;
    darkTheme: string;
    themeToDark: string;
    themeToLight: string;
  };
  hero: {
    name: string;
    headline: string;
    headlineAccent: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
    sculptureAlt: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    leadBadge: string;
    viewCaseStudy: string;
    filters: Record<ProjectCategory, string>;
    modal: {
      close: string;
      problemLabel: string;
      roleLabel: string;
      learnedLabel: string;
      stackLabel: string;
      courseLabel: string;
      statusLabel: string;
    };
    items: ProjectItem[];
  };
  about: {
    eyebrow: string;
    heading: string;
    manifesto: { text: string; highlight?: true }[];
    universityLabel: string;
    universityValue: string;
    courseworkHeading: string;
    courseworkHint: string;
    relatedProjectLabel: string;
    groups: CourseGroup[];
  };
  interests: {
    eyebrow: string;
    heading: string;
    cards: {
      id: 'swimming' | 'furniture' | 'blockchain' | 'future';
      tag: string;
      title: string;
      body: string;
    }[];
  };
  footer: {
    home: string;
    sitemap: string;
    elsewhere: string;
    locationHeading: string;
    location: string;
    privacyButton: string;
    backToTop: string;
  };
  privacy: {
    title: string;
    close: string;
    points: string[];
  };
  notFound: {
    sculptureAlt: string;
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}
