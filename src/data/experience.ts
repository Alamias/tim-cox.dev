import { galleries, gallerySections } from './galleries';
import type { GalleryImage, GallerySection } from './types';

export type CaseStudy = {
  title: string;
  problem: string;
  changes: string;
  result: string;
};

export type Experience = {
  slug: string;
  company: string;
  shortName: string;
  role: string;
  roles?: string[];
  location: string;
  start: string;
  end: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
  /** Hide the date range on cards and work pages (kept for sorting and gallery logic) */
  hideDates?: boolean;
  titles?: string[];
  caseStudies?: CaseStudy[];
  accent: string;
  gallery: GalleryImage[];
  /** When set, work page renders gallery broken into titled groups */
  gallerySections?: GallerySection[];
};

export const profile = {
  name: 'Tim Cox',
  title: 'Senior Frontend Engineer',
  location: 'Ontario, California',
  tagline:
    'Extensive experience building and deploying production web platforms for gaming, healthcare, and entertainment companies, used by millions of users—React, Next.js, and TypeScript at scale.',
  about: [
    'I’m a Senior Frontend Engineer with extensive experience building scalable applications used by millions of people and serving billions of page views. I specialize in React, Next.js, and TypeScript, with a focus on frontend architecture, performance optimization, and maintainable UI systems.',
    'At Intrepid Studios I architected and led development across the Ashes of Creation customer-facing site and internal tools, modernizing legacy systems into scalable React platforms. Earlier, at Sony Online Entertainment, I shipped marketing, e-commerce, and account systems for EverQuest, DC Universe Online, PlanetSide 2, and more—including A/B tests that lifted engagement by about 30%.',
    'I own frontend systems end to end—from architecture through production—partnering with product, UX, and backend teams to ship reliable, performant experiences.',
  ],
  email: 'timcox6772@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tim-cox-dev',
  github: 'https://github.com/Alamias',
  skills: [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Redux / React Query',
    'GraphQL / REST',
    'Performance & CDN',
    'Design systems',
    'Jest / RTL',
    'CI/CD',
    'Angular',
    'UI/UX',
  ],
  education: {
    school: 'Biola University',
    focus: 'Coursework in Communications',
    years: '1990 – 1996',
  },
};

export const experiences: Experience[] = [
  {
    slug: 'intrepid',
    company: 'Intrepid Studios',
    shortName: 'Intrepid',
    role: 'Senior Frontend Engineer',
    roles: [
      'Senior Frontend Engineer (Sep 2025 – Feb 2026)',
      'Frontend Engineer (Jun 2022 – Sep 2025)',
    ],
    location: 'Remote / San Diego, CA',
    start: '2022',
    end: '2026',
    period: 'Jun 2022 – Feb 2026',
    summary:
      'Owned most of the frontend for the Ashes of Creation web platform and internal tools—migrating legacy Angular to React/Next.js, improving performance, and building a shared Tailwind design system.',
    highlights: [
      'Owned most of the frontend for the Ashes of Creation web platform (accounts, profiles, news, homepage, store, and internal tools), which peaked at about 1 million pageviews a day.',
      'Improved performance by 35% or more by fixing rendering and data-fetching problems and tuning CloudFront caching.',
      'Fixed the site when it started crashing under launch-day load by correcting how images were cached in CloudFront.',
      'Led the move from legacy Angular apps to React and Next.js, cutting load times by at least 25%.',
      'Turned Figma designs into a Tailwind design system shared by a two-person frontend team.',
      'Shipped the account system (sign-up, login, 2FA, email verification, purchase history) and the store (cart, checkout, promotions, entitlements).',
      'Set up Jest, React Testing Library, and Playwright in GitHub Actions so failing tests blocked the build.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind',
      'Redux',
      'React Query',
      'GraphQL',
      'AWS CloudFront',
      'Jest',
      'CI/CD',
    ],
    titles: ['Ashes of Creation'],
    caseStudies: [
      {
        title: 'Reworking the news experience',
        problem:
          'The news experience had duplicated code and too much information being shown at once. We also knew some news content needed to be surfaced on other parts of the site, including the homepage.',
        changes:
          'I pulled repeated UI into shared components and created reusable content sections that could be used across multiple pages. I reorganized the page and moved lower-priority information into dropdowns and hidden sections to make the main experience easier to scan.',
        result:
          'The implementation became easier to maintain, content could be reused across multiple pages, and filtering and search became cleaner.',
      },
      {
        title: 'Improving page and image performance',
        problem:
          'Initial page loads and image loading were slower than we wanted.',
        changes:
          'I improved delivery using AWS CloudFront, Next.js image optimization, and lazy loading for images and content below the fold.',
        result:
          'I verified the changes using Chrome DevTools, especially the Network tab, along with Lighthouse. Across the site, these changes contributed to at least a 35% overall performance improvement and made the initial experience noticeably faster.',
      },
      {
        title: 'Building a reusable UI system',
        problem:
          'We wanted the UI to be more consistent and needed reusable building blocks so future pages did not have to start from scratch.',
        changes:
          'I helped build a shared component library based on our Figma designs, including buttons, inputs, cards, modals, navigation, typography, and layout patterns. When a design was difficult to make responsive, I worked directly with the designer to review options and find an approach that worked better across screen sizes.',
        result:
          'The shared system made the UI more consistent and helped us build new pages faster by plugging in existing components instead of recreating the same patterns.',
      },
    ],
    accent: '#1d6b5c',
    gallery: galleries.intrepid ?? [],
  },
  {
    slug: 'ambry',
    company: 'Ambry Genetics',
    shortName: 'Ambry',
    role: 'Senior Front End Engineer & UI/UX Designer',
    location: 'Aliso Viejo, CA',
    start: '2017',
    end: '2022',
    period: 'Dec 2017 – Apr 2022',
    summary:
      'Designed and built frontend experiences for a leading genetics company—patient portals, payment flows, style guides, and Bootstrap migrations—bridging design and engineering.',
    highlights: [
      'Built patient-facing portal features including credit card payment flows.',
      'Created design and style guides for internal and customer-facing applications.',
      'Refactored large applications from Bootstrap 2 to Bootstrap 4.',
      'Authored a global SCSS/Bootstrap brand layer distributed via Docker images.',
      'Designed wireframes in Adobe XD and Photoshop for major UX overhauls.',
      'Streamlined customer apps toward React/Redux; mentored offshore teammates on React.',
    ],
    stack: [
      'React',
      'Angular',
      'AngularJS',
      'SCSS',
      'Bootstrap',
      'Webpack',
      'Symfony Encore',
      'Adobe XD',
      'Docker',
    ],
    accent: '#2a5f8f',
    gallery: galleries.ambry ?? [],
  },
  {
    slug: 'netbrains',
    company: 'NetBrains, Inc',
    shortName: 'NetBrains',
    role: 'Software Engineer',
    location: 'Irvine, CA',
    start: '2015',
    end: '2017',
    period: 'Nov 2015 – Oct 2017',
    summary:
      'Delivered frontend applications for medical industry clients with Angular/AngularJS, and maintained the company site with Jekyll and CloudCannon.',
    highlights: [
      'Built dynamic frontend apps for medical companies using Angular and AngularJS.',
      'Maintained the company website with Jekyll and CloudCannon.',
      'Taught backend teammates CSS patterns for large-scale applications.',
      'Used Webpack for modular application builds and Git for revision control.',
    ],
    stack: [
      'Angular',
      'AngularJS',
      'HTML5',
      'SASS',
      'Webpack',
      'Jekyll',
      'Git',
    ],
    accent: '#6b4f3a',
    gallery: galleries.netbrains ?? [],
  },
  {
    slug: 'disney',
    company: 'Disney Consumer Products',
    shortName: 'Disney',
    role: 'Senior Web Developer',
    location: 'Glendale, CA',
    start: '2015',
    end: '2015',
    period: '',
    hideDates: true,
    summary:
      'Built customer-facing and backend web tools for Disney—metadata storage, uploads, and email capture—ramping quickly on Java, JSP, PHP, and Spring.',
    highlights: [
      'Created a backend PHP/Java app for metadata storage and file uploads.',
      'Stood up local/dev servers with Apache Tomcat and Spring Framework.',
      'Implemented email gathering for the main site using Java and MySQL.',
      'Shipped with Eclipse across Java-based web applications.',
    ],
    stack: [
      'Java',
      'JSP',
      'PHP',
      'MySQL',
      'jQuery',
      'SASS',
      'Tomcat',
      'Spring',
    ],
    accent: '#1a4d8c',
    gallery: galleries.disney ?? [],
  },
  {
    slug: 'soe',
    company: 'Sony Online Entertainment',
    shortName: 'SOE',
    role: 'Senior Web Developer',
    roles: [
      'Senior Web Developer',
      'Web Developer',
    ],
    location: 'San Diego, CA',
    start: '1999',
    end: '2015',
    period: '',
    hideDates: true,
    summary:
      'Built marketing, e-commerce, registration, and account platforms for SOE’s MMO portfolio—EverQuest, EverQuest II, Star Wars Galaxies, Vanguard, PlanetSide 2, DC Universe Online, and more serving over a billion page views for millions of users.',
    highlights: [
      'Shipped customer-facing and backend apps for marketing, storefronts, and account management across SOE’s catalog.',
      'Drove A/B-tested registration and retention flows that improved engagement (~30% in key experiments).',
      'Built AJAX-driven account and character visualization experiences for web and mobile.',
      'Supported PlayStation 2 online store and registration flows (~15–20% lift in digital transactions).',
      'Created and maintained PlayStation 3 registration and store flows while working in Tokyo.',
      'Modernized legacy sites with Bootstrap for responsive design; moved from JSP to Apache Velocity.',
      'Credited across dozens of titles including EverQuest expansions, EQ II, DCUO, PlanetSide 2, Free Realms, and Clone Wars Adventures.',
    ],
    stack: [
      'JavaScript',
      'jQuery',
      'AJAX',
      'Velocity',
      'Java/JSP',
      'Bootstrap',
      'HTML/CSS',
      'e-commerce',
    ],
    titles: [
      'EverQuest',
      'PlanetSide',
      'Star Wars Galaxies',
      'EverQuest II',
      'Station Exchange',
      'Vanguard',
      'Pirates of the Burning Sea',
      'Free Realms',
      'DC Universe Online',
      'PlanetSide 2',
      'H1Z1',
      'Station.com',
    ],
    accent: '#8b3a2a',
    gallery: galleries.soe ?? [],
    gallerySections: gallerySections.soe,
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}

export function getAdjacent(slug: string) {
  const index = experiences.findIndex((e) => e.slug === slug);
  return {
    prev: index > 0 ? experiences[index - 1] : null,
    next:
      index >= 0 && index < experiences.length - 1 ?
        experiences[index + 1]
      : null,
  };
}
