/** Resume content mirrored from the latest Tim_Cox_Resume (Dec 4, 2026) */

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
  professionalDevelopment?: string;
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
    'Senior Frontend Engineer who has shipped 40+ production web applications across gaming, healthcare, and enterprise, with major properties reaching 2 million daily pageviews. The sole technical owner of frontend architecture on small teams, making every stack, design system, and infrastructure decision. Shipped game platforms for EverQuest, DC Universe Online, PlanetSide, and H1Z1 at Sony, owned most of the frontend for Ashes of Creation at Intrepid Studios, and built two healthcare applications from scratch at Ambry Genetics. Looking to bring deep frontend expertise and product thinking to teams building AI-powered products, developer tools, or customer-facing platforms.',
  skillGroups: [
    {
      label: 'Core Stack',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'GraphQL'],
    },
    {
      label: 'Frontend',
      items: [
        'HTML5',
        'CSS3',
        'SCSS',
        'Redux',
        'React Query',
        'Context API',
        'SSR/SSG/ISR',
        'React Native',
        'Angular',
      ],
    },
    {
      label: 'Testing & Quality',
      items: ['Jest', 'React Testing Library', 'Playwright', 'WCAG/ARIA', 'Lighthouse'],
    },
    {
      label: 'Infrastructure',
      items: [
        'AWS CloudFront',
        'GitHub Actions',
        'CI/CD',
        'Docker',
        'Webpack',
        'Datadog',
        'Sentry',
        'MongoDB',
        'Express',
        'REST APIs',
      ],
    },
    {
      label: 'Languages & Tools',
      items: ['Python', 'PHP', 'Auth0', 'Figma', 'Git', 'Jira'],
    },
  ],
  experience: [
    {
      company: 'Independent Study & Freelance',
      location: 'Ontario, CA',
      period: 'March 2026 - Present',
      blurb: 'Self-directed learning and exploration following studio closure.',
      roles: [
        {
          bullets: [
            'Expanding into backend development with Python; exploring AI-assisted development workflows',
            'Building projects with AI APIs and modern frontend tooling to stay current with industry trends',
          ],
        },
      ],
    },
    {
      company: 'Intrepid Studios',
      location: 'Remote',
      period: 'June 2022 - February 2026',
      blurb: 'MMO studio behind Ashes of Creation. Closed in 2026; entire staff laid off.',
      roles: [
        {
          title:
            'Senior Frontend Engineer (Sep 2025 - Feb 2026) / Frontend Engineer (Jun 2022 - Sep 2025)',
          bullets: [
            'Owned most of the frontend platform for Ashes of Creation: player accounts, e-commerce store, news system, profiles, homepage, and internal operations tools',
            'Improved performance 35-45% by optimizing rendering, data fetching, and CloudFront caching; profiled bottlenecks with Datadog and Sentry',
            'Architected a Tailwind design system from Figma specs: tokens, typography, breakpoints, accessibility, and shared components, eliminating duplicated UI code across teams',
            'Built the auth and account system: registration, login, 2FA, email verification, purchase history, and code redemption with client/server validation and duplicate-submission protection',
            'Connected Strapi CMS to Next.js through GraphQL with tag-based cache invalidation; built the news system with article pages, pagination, tag filtering, and dynamic routes',
            'Built internal tools for support and ops teams: account management, permissions, bans, and entitlements with Auth0 role-based access',
            'Led migration from legacy Angular to React and Next.js, cutting technical debt and improving load times 25-30%',
            'Set up testing infrastructure (Jest, RTL, Playwright) with GitHub Actions CI; ran accessibility audits and mentored developers on standards',
          ],
        },
      ],
    },
    {
      company: 'Ambry Genetics',
      location: 'Aliso Viejo, CA',
      period: 'December 2017 - April 2022',
      blurb:
        'Genetic testing and diagnostics, focused on hereditary cancer risk and precision medicine.',
      roles: [
        {
          title: 'Senior Software Engineer (Frontend Platform Owner)',
          bullets: [
            'Sole frontend engineer for two healthcare applications: a patient payment portal processing thousands of monthly transactions and an end-to-end sample-kit fulfillment system for genetic testing',
            'Built the Angular payment portal from scratch: forms, invoices, credit card integration, validation, accessible layouts, and error handling for patient financial data',
            'Designed and shipped the React-based kit fulfillment system end-to-end: orders, patient data, kit selection, address validation, inventory, shipping labels, and tracking',
            'Led Bootstrap 2-to-4 migration fixing accessibility and responsive issues; built reusable component library that cut new feature development time 15-20%',
            'Restructured frontend architecture and Webpack build pipeline, reducing deployment failures and improving cross-environment consistency',
          ],
        },
      ],
    },
    {
      company: 'NetBrains',
      location: 'Irvine, CA',
      period: 'November 2015 - October 2017',
      blurb: 'Network automation and troubleshooting tools for enterprise IT teams.',
      roles: [
        {
          title: 'Senior Software Engineer (Sole Frontend Developer)',
          bullets: [
            'Built Clarity, an Angular clinical application used by nurses for allergy testing: patient intake, dosage calculations, treatment schedules, reporting, and API integration',
            'Maintained company web platforms for internal and customer-facing use',
            'Introduced Webpack to modernize builds; partnered with backend engineers on frontend practices and deployment consistency',
          ],
        },
      ],
    },
    {
      company: 'Disney Consumer Products',
      location: 'Burbank, CA',
      period: 'July 2015 - September 2015',
      blurb: "Disney's licensed merchandise and retail arm. Department shut down shortly after hire.",
      roles: [
        {
          bullets: [
            "Built Java, JSP, PHP, and MySQL features for Disney's Imagicademy learning suite, including email capture for marketing campaigns; configured Tomcat and Spring environments",
          ],
        },
      ],
    },
    {
      company: 'Sony Online Entertainment',
      location: 'San Diego, CA',
      period: 'June 1999 - July 2015',
      blurb: "Sony's online gaming division, later renamed Daybreak Game Company.",
      roles: [
        {
          title: 'Senior Web Developer (Jul 2010 - Jul 2015) / Web Developer (Jun 1999 - Jul 2010)',
          bullets: [
            'Shipped 40+ production sites and applications across EverQuest, Star Wars Galaxies, PlanetSide, DC Universe Online, H1Z1, and other franchises, with major properties reaching 2 million daily pageviews',
            'Started on browser-based games including Wheel of Fortune Online, JEOPARDY! Online, and Tanarus before moving to the major MMO web platforms',
            'Led frontend for game sites, account systems, forums, character pages, expansion launches, and marketing campaigns using JavaScript, jQuery, PHP, and REST APIs',
            'Built AJAX-driven account management and code-redemption systems supporting e-commerce and digital entitlements',
            'Optimized registration and conversion flows through A/B testing (Tealium, Google Analytics), improving player engagement ~30%',
            "Built PlayStation 3's online store and registration flow; digital transactions increased 15-20% after launch",
            'Mentored junior developers, reviewed code, and coordinated across game teams, designers, and engineers during live launches and content updates',
          ],
        },
      ],
    },
  ],
  education: {
    school: 'Biola University',
    focus: 'Communications',
    location: 'La Mirada, CA',
  },
};
