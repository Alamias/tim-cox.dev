/** Resume content mirrored from the latest Tim_Cox_Resume (Dec 2026) */

export const resumeFiles = {
  pdf: '/resume/Tim-Cox-Resume.pdf',
  docx: '/resume/Tim-Cox-Resume.docx',
} as const;

type ResumeRole = {
  title?: string;
  period?: string;
  bullets: string[];
};

type ResumeJob = {
  company: string;
  location?: string;
  period?: string;
  blurb: string;
  roles: ResumeRole[];
};

type Resume = {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  website: string;
  websiteLabel: string;
  summary: string;
  skillGroups: { label: string; items: string[] }[];
  professionalDevelopment: string;
  experience: ResumeJob[];
  education: { school: string; focus: string; location: string };
};

export const resume: Resume = {
  name: 'Tim Cox',
  title: 'Senior Frontend Engineer',
  location: 'Ontario, CA',
  phone: '858-829-1434',
  email: 'timcox6772@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tim-cox-dev',
  linkedinLabel: 'LinkedIn',
  website: 'https://tim-cox.dev',
  websiteLabel: 'tim-cox.dev',
  summary:
    'Frontend engineer with extensive experience owning whole web platforms, usually as the sole or lead frontend developer, mostly in games and healthcare, with full-stack work in Node.js, Express, and MongoDB. Shipped 40+ production sites, including EverQuest, DC Universe Online, PlanetSide 2, and Ashes of Creation, some at 2 million pageviews a day. Works in React, Next.js, and TypeScript, with Cursor and Claude Code in the daily workflow.',
  skillGroups: [
    {
      label: 'Frontend',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'Tailwind',
        'Angular',
      ],
    },
    {
      label: 'Data and backend',
      items: [
        'GraphQL',
        'REST',
        'React Query',
        'Redux',
        'Node.js',
        'Express',
        'MongoDB',
        'Strapi',
        'Auth0',
        'PHP',
      ],
    },
    {
      label: 'Testing and accessibility',
      items: [
        'Jest',
        'React Testing Library',
        'Playwright',
        'Lighthouse',
        'WCAG',
        'Screen reader testing',
      ],
    },
    {
      label: 'Tools',
      items: [
        'AWS CloudFront',
        'Datadog',
        'Sentry',
        'GitHub Actions',
        'Docker',
        'Webpack',
        'Figma',
        'Jira',
        'Cursor',
        'Claude Code',
      ],
    },
  ],
  professionalDevelopment:
    'React Native, Python, AI-assisted development, and classes on building agents with Claude',
  experience: [
    {
      company: 'Intrepid Studios',
      location: 'Remote',
      period: 'June 2022 - February 2026',
      blurb:
        'Studio behind Ashes of Creation. It closed in 2026 and the whole staff was laid off.',
      roles: [
        {
          title:
            'Senior Frontend Engineer (Sep 2025 - Feb 2026), Frontend Engineer (Jun 2022 - Sep 2025)',
          bullets: [
            'Owned most of the frontend for the Ashes of Creation web platform, which peaked at about 1 million pageviews a day: accounts, profiles, news, homepage, the store, and internal tools.',
            'Improved performance by 35% or more by fixing rendering and data-fetching problems and tuning CloudFront caching. Raised Lighthouse scores with image optimization, lazy loading, code splitting, and server-side rendering, and used Chrome DevTools, Datadog, and Sentry to track problems down.',
            'Fixed the site when it started crashing under launch-day load, by correcting how images were cached in CloudFront.',
            'Led the move from legacy Angular apps to React and Next.js, using Cursor and ChatGPT to speed up the refactoring. Load times dropped by at least 25%.',
            'Turned Figma designs into a Tailwind design system for the main site, shared by our two-person frontend team.',
            'Shipped the account system for hundreds of thousands of players: sign-up, login, 2FA, email verification, and purchase history, with client and server validation and double-submit protection.',
            'Built the store: product cards, cart and checkout, promotions, and entitlements. The launch drew hundreds of thousands of visitors and tens of thousands of orders.',
            'Developed the news and homepage content: article pages, tag filtering, banners, and carousels. Strapi feeds Next.js over GraphQL with tag-based invalidation, so published content stays current.',
            'Created the internal tools the support team used as their only way to look up accounts, fix entitlements, and resolve customer issues, locked down with Auth0 and role-based access. Also wrote some Node.js and Express routes and models on MongoDB.',
            "Set up Jest, React Testing Library, and Playwright in GitHub Actions so failing tests blocked the build, and wrote Cursor rules so the team's AI-assisted code followed our standards.",
            'Ran accessibility audits, reviewed code, and mentored other developers.',
          ],
        },
      ],
    },
    {
      company: 'Ambry Genetics',
      location: 'Hybrid',
      period: 'December 2017 - April 2022',
      blurb: 'Genetic testing company focused on hereditary cancer risk.',
      roles: [
        {
          title: 'Senior Front End Engineer and UI/UX Designer',
          bullets: [
            'Sole frontend engineer on two healthcare apps: a patient payment portal used by thousands of people a month, and a sample-kit fulfillment system.',
            'Built the payment portal in Angular: forms, invoices, credit-card integration, accessible responsive layouts, and error handling.',
            'Designed and built the React frontend for the kit system, which handled hundreds of kits a week: orders, address validation, inventory, shipping labels, tracking, and returned samples.',
            'Led the Bootstrap 2 to 4 migration, which fixed accessibility and responsive problems across key apps, and built reusable components that cut the time to build new features by at least 15%.',
            'Cleaned up the frontend architecture and the Webpack build and deploy process, which cut down on environment problems.',
          ],
        },
      ],
    },
    {
      company: 'NetBrains',
      location: 'California',
      period: 'November 2015 - October 2017',
      blurb: 'Network automation platform for enterprise IT teams.',
      roles: [
        {
          title: 'Software Engineer',
          bullets: [
            'Sole frontend developer on Clarity, an Angular app that moved allergy-testing workflows for nurses online: patient intake, results, dosage calculations, and treatment schedules.',
            'Replaced manual testing steps with a faster workflow with fewer errors. Introduced Webpack and made deployments more consistent with the backend team.',
          ],
        },
      ],
    },
    {
      company: 'Disney Consumer Products',
      location: 'California',
      blurb:
        "Disney's licensed merchandise and retail division. The department closed shortly after I joined.",
      roles: [
        {
          title: 'Senior Web Developer',
          bullets: [
            "Wrote Java, JSP, PHP, and MySQL features for the Imagicademy learning suite, including email capture for marketing campaigns, and set up the team's Tomcat and Spring environments.",
          ],
        },
      ],
    },
    {
      company: 'Sony Online Entertainment (later Daybreak Game Company)',
      location: 'San Diego, CA',
      blurb:
        "Sony's online gaming division, developing massively multiplayer games and the web platforms around them.",
      roles: [
        {
          title: 'Senior Web Developer / Web Developer',
          bullets: [
            'Built and supported 40+ sites and apps across nearly every SOE game, including EverQuest, Star Wars Galaxies, PlanetSide 2, and H1Z1. EverQuest and EverQuest II peaked around 2 million pageviews a day, Star Wars Galaxies around 1.5 million.',
            'Built a campaign site from scratch in about four hours after marketing published its URL early.',
            'Started on browser games like Wheel of Fortune Online, JEOPARDY! Online, and Tanarus, then moved on to the MMO sites.',
            'Led frontend and production support for game sites, account systems, forums, character pages, expansion sales, and launch pages, using JavaScript, jQuery, AJAX, PHP, and REST APIs.',
            'Ran A/B tests on the main account registration flow with Tealium, Google Analytics, and Google Tag Manager, which raised signups by about 30%. Also built the PlayStation online store and registration flow.',
            'Mentored junior developers, reviewed code, and worked directly with game teams, designers, and artists on launches and live updates.',
          ],
        },
      ],
    },
  ],
  education: {
    school: 'Biola University',
    focus: 'Coursework in Communications',
    location: 'La Mirada, CA',
  },
};
