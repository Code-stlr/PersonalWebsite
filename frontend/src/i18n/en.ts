import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  bootSubtitle: 'Developer · Blockchain enthusiast',
  contact: {
    meta: { title: 'Contact | Ehsan Bali', description: 'Connect with Ehsan Bali through his public profiles.' },
    headline: 'Have a project in mind?',
    invitation: 'Get in touch.',
    intro: 'Reach out on LinkedIn or Telegram if you’d like to talk about a project or ask about my work.',
    profiles: 'Public profiles',
  },
  screensaver: { wakeHint: 'Move, tap, or press a key to return' },
  tabTitles: { idle: 'Fell Sleep?', away: 'Comeback im waiting' },
  meta: {
    title: 'Ehsan Bali — Software & Blockchain Portfolio',
    description:
      'Portfolio of Ehsan Bali, 3rd-year Information Systems student at KBTU. Systems, full-stack web, bots, and blockchain engineering.',
    socialImageAlt: 'Ehsan Bali portfolio with the cobalt EB monogram',
  },
  skipToContent: 'Skip to main content',
  nav: {
    primaryLabel: 'Main navigation',
    projects: 'Projects',
    about: 'About',
    interests: 'Interests',
    contact: 'Contact',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    langLabel: 'Select language',
    darkTheme: 'Dark theme',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
  },
  hero: {
    name: 'Ehsan Bali',
    headline: 'Engineering resilient systems in motion.',
    headlineAccent: 'resilient',
    intro:
      '3rd-year Information Systems student at KBTU. Builder at heart, blockchain enthusiast, future Solana & DeFi developer, and swimmer.',
    primaryCta: 'View Projects',
    secondaryCta: 'Get in Touch',
    scrollHint: 'Scroll deeper',
    sculptureAlt: 'Charcoal 3D bust dissolving into particles with blue sparks',
  },
  projects: {
    eyebrow: '01 / Selected Work',
    heading: 'Projects',
    subheading: 'Five builds spanning cross-border transfers, multi-branch web systems, OOP architecture, and AI bots.',
    leadBadge: 'Lead Case Study',
    viewCaseStudy: 'View Case Study',
    filters: {
      all: 'All',
      web: 'Web',
      bots: 'Bots',
      systems: 'Systems',
    },
    modal: {
      close: 'Close case study',
      problemLabel: 'Problem & Context',
      roleLabel: 'My Contribution',
      learnedLabel: 'What I Learned',
      stackLabel: 'Technologies & Concepts',
      courseLabel: 'Connected Learning',
      statusLabel: 'Verification & Scope',
    },
    items: [
      {
        id: 'ensopay',
        index: '01',
        title: 'EnsoPay',
        roleTag: 'Solo End-to-End Build',
        categories: ['web', 'systems'],
        summary:
          'A cross-border money transfer project I built independently from start to finish so people between two countries can move funds without negotiating every transfer.',
        problem:
          'People moving money between two countries often have to negotiate rates and execution manually for each individual transfer.',
        contribution:
          'I built EnsoPay on my own from start to finish—designing the workflow, integrations, and synchronization logic.',
        learned:
          'I learned how to work with external APIs, extract live data from websites, keep state synchronized across steps, and account for slippage—the difference between expected and actual execution price.',
        stack: ['External APIs', 'Web Scraping', 'State Sync', 'Slippage Handling'],
        statusNote: 'Testing measured simultaneous orders; full public benchmark breakdown remains private.',
        appliedCourseLink: 'Applied Systems & Data Synchronization',
      },
      {
        id: 'pharmacy-is',
        index: '02',
        title: 'Pharmacy IS',
        roleTag: 'Team Project · Lead Frontend & Auth Flow',
        categories: ['web', 'systems'],
        summary:
          'A multi-branch pharmacy management system where I built most of the website, including the UI/UX, sign-in pages, and multi-branch support.',
        problem:
          'Managing inventory, users, and operations across multiple pharmacy branches requires consistent database state and clear branch-scoped access.',
        contribution:
          'I built much of the website: designing the interface and user experience, implementing sign-in pages, and adding support for multiple pharmacy branches.',
        learned:
          'I learned authentication and user email verification flows, coordinating engineering tasks inside a team, and keeping database records consistent across branches.',
        stack: ['UI / UX', 'Authentication', 'Email Verification', 'Multi-Branch Data'],
        statusNote: 'Team engineering build demonstrating frontend ownership and database consistency.',
        appliedCourseLink: 'Databases & Software Engineering',
      },
      {
        id: 'sweetsaver',
        index: '03',
        title: 'SweetSaver',
        roleTag: 'Course Team Project · Web Development',
        categories: ['web'],
        summary:
          'A Web Development course marketplace connecting bakeries with customers to sell surplus pastries at a discount.',
        problem:
          'Bakeries often end the day with unsold fresh pastries, while customers lack a simple local marketplace to discover discounted end-of-day items.',
        contribution:
          'Built as part of a student engineering team, where I worked with Django to create an API and admin panel and collaborated via GitHub pull requests.',
        learned:
          'I learned to work with Django, build my own API endpoints, configure an admin panel, and collaborate cleanly in a shared repository by reviewing and merging pull requests.',
        stack: ['Django', 'REST API', 'Admin Panel', 'GitHub PR Workflow'],
        statusNote: 'Web Development course team project.',
        appliedCourseLink: 'Web Development',
      },
      {
        id: 'university-system',
        index: '04',
        title: 'University System (Java)',
        roleTag: 'Course Team Project · Object-Oriented Programming',
        categories: ['systems'],
        summary:
          'A university management system built in Java by our team for the Object-Oriented Programming course.',
        problem:
          'Modeling academic roles, courses, and administrative workflows in a maintainable desktop/CLI architecture requires strict separation of responsibilities.',
        contribution:
          'Collaborated in the OOP course team to design and implement the Java system using structured object-oriented modeling.',
        learned:
          'I practiced applying object-oriented programming principles to a larger Java codebase, defining clear use cases, and modeling system structure with UML diagrams.',
        stack: ['Java', 'OOP Design', 'Use Cases', 'UML Diagrams'],
        statusNote: 'Object-Oriented Programming course team project.',
        appliedCourseLink: 'Object-Oriented Programming and Design',
      },
      {
        id: 'job-matching-bot',
        index: '05',
        title: 'Job Matching Bot',
        roleTag: 'Solo Build · AI & Telegram',
        categories: ['bots'],
        summary:
          'A Telegram bot I built on my own to match job postings to individual user profiles using AI embeddings and retrieval.',
        problem:
          'Searching through noisy job feeds manually makes it difficult for candidates to surface roles aligned with their skills.',
        contribution:
          'Built independently from end to end—connecting Telegram interaction, input filtering, OpenAI integration, and vector similarity search.',
        learned:
          'I learned how to integrate AI through the OpenAI API, manage how much context is sent within the model’s context window, filter input before making requests, and work with a vector database.',
        stack: ['Telegram Bot', 'OpenAI API', 'Context Management', 'Vector Database'],
        statusNote: 'Independent solo AI bot project.',
        appliedCourseLink: 'Algorithms, Data Structures & Applied AI Integration',
      },
    ],
  },
  about: {
    eyebrow: '02 / Background & Learning',
    heading: 'About & Selected Coursework',
    manifesto: [
      { text: 'I study' },
      { text: 'Information Systems', highlight: true },
      { text: 'at' },
      { text: 'KBTU', highlight: true },
      { text: 'and apply what I learn about databases, systems engineering, and cryptography to my projects.' },
    ],
    universityLabel: 'University',
    universityValue: 'Kazakh-British Technical University (KBTU) — B.Sc. Information Systems, 3rd Year',
    courseworkHeading: 'Explore Selected Coursework',
    courseworkHint: 'Select a track to explore its courses and see where I’ve applied them.',
    relatedProjectLabel: 'Applied in',
    groups: [
      {
        id: 'se',
        title: 'Software Engineering',
        courses: [
          'Software Engineering',
          'Object-Oriented Programming and Design',
          'Algorithms and Data Structures',
        ],
        relatedProject: 'University System (Java) & EnsoPay',
        note: 'Core architecture, UML modeling, clean modular design, and algorithmic problem solving.',
      },
      {
        id: 'web-data',
        title: 'Web & Data',
        courses: ['Web Development', 'Databases', 'Cybersecurity'],
        relatedProject: 'SweetSaver & Pharmacy IS',
        note: 'API design, Django admin tooling, relational consistency, and user authentication.',
      },
      {
        id: 'ml',
        title: 'Machine Learning',
        courses: ['Introduction to Machine Learning', 'Statistics', 'Linear Algebra'],
        note: 'Statistics helps measure how well models perform, and linear algebra provides the tools to represent data as vectors and matrices.',
      },
      {
        id: 'systems',
        title: 'Systems & Networks',
        courses: ['Computer Architecture', 'IT Infrastructure and Computer Networks'],
        relatedProject: 'EnsoPay & VPS / Caddy Deployment',
        note: 'How requests move from reverse proxies and TLS termination down to application services.',
      },
      {
        id: 'blockchain',
        title: 'Blockchain & Performance',
        courses: [
          'Blockchain Technology and Applications',
          'Applied Cryptography',
          'Go (Golang)',
          'High-Performance Applications on Solana',
        ],
        relatedProject: 'EnsoPay & Upcoming Solana DeFi Work',
        note: 'Cryptographic primitives, high-throughput systems programming, and on-chain execution.',
      },
    ],
  },
  interests: {
    eyebrow: '03 / Craft & Direction',
    heading: 'Interests & Future Plans',
    cards: [
      {
        id: 'swimming',
        tag: 'Discipline',
        title: 'Swimming',
        body: 'Regular swimming keeps my focus sharp away from screens and mirrors the rhythm and consistency I bring to engineering.',
      },
      {
        id: 'furniture',
        tag: 'Craft Hobby',
        title: 'Furniture Design',
        body: 'Through my family’s business, I recently took up furniture design as a hands-on creative hobby—exploring proportion, form, and practical joinery.',
      },
      {
        id: 'blockchain',
        tag: 'Focus Area',
        title: 'Software & Protocols',
        body: 'I enjoy building practical software tools and studying how blockchain protocols, cryptography, and smart contracts behave under real constraints.',
      },
      {
        id: 'future',
        tag: 'Next Chapter',
        title: 'Rust, Solana & DeFi',
        body: 'My next goal is to learn Rust deeply, explore building high-performance programs on Solana, and launch a decentralized finance (DeFi) project.',
      },
    ],
  },
  footer: {
    home: 'Home',
    sitemap: 'Sitemap',
    elsewhere: 'Elsewhere',
    locationHeading: 'Based in',
    location: 'Almaty, Kazakhstan',
    privacyButton: 'Privacy & Local Preferences',
    backToTop: 'Back to top',
  },
  privacy: {
    title: 'Privacy & Data Handling',
    close: 'Close privacy notice',
    points: [
      'No tracking cookies, third-party analytics scripts, or user authentication are used on this website.',
      'Your selected language (kk / ru / en) and Light/Dark theme preference are stored locally in your browser via localStorage.',
      'Private identifiers, phone numbers, home address, personal email, and academic grades are intentionally excluded from this public site and repository.',
      'Public contact links (GitHub, LinkedIn, Telegram, Instagram) direct you to external platforms governed by their own privacy policies.',
    ],
  },
  notFound: {
    sculptureAlt: 'Belvedere Torso sculpture with cobalt particles',
    code: '404',
    title: 'Page not found',
    description: 'This page may have moved or the link may be out of date.',
    backHome: 'Back to home',
  },
};
