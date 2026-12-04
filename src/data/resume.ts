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
  hobbies?: string;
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
    "Frontend engineer with extensive experience across gaming, healthcare, and enterprise web. I've shipped 40+ production apps, including sites that hit 2 million pageviews a day. On most teams I was the only frontend person, so the stack, design system, and infrastructure calls were mine. That includes the game platforms for EverQuest, DC Universe Online, PlanetSide, and H1Z1 at Sony, most of the frontend for Ashes of Creation, and two healthcare apps built from scratch at Ambry. Now looking at teams building AI products, developer tools, or customer-facing platforms.",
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
      blurb: '',
      roles: [
        {
          bullets: [
            "Since the studio closed I've been learning Python and backend work and building small projects against AI APIs. I'm also taking classes on how best to use Claude.",
            'Built my portfolio site at tim-cox.dev.',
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
            'Owned most of the frontend for Ashes of Creation: accounts, store, news, profiles, homepage, and the internal ops tools.',
            'Researched the options and chose Next.js as the framework for Ashes of Creation.',
            'Cut load times by over a third through rendering and data-fetching fixes and CloudFront caching. Datadog and Sentry showed me where the bottlenecks were.',
            'The site crashed under load on launch day, with traffic in the hundreds of thousands. I fixed the image caching in CloudFront and got it back up.',
            'Built a Tailwind design system from the Figma specs, so teams stopped duplicating UI code.',
            'Wrote the auth flow: registration, login, 2FA, and code redemption, with protection against duplicate submissions.',
            'Hooked Strapi into Next.js over GraphQL with tag-based cache invalidation, and built the news system on top of it.',
            'Made the support and ops tools for bans, permissions, and entitlements, locked down with Auth0 roles.',
            'Led the move from legacy Angular to React and Next.js. Pages loaded at least 25% faster.',
            'Set up Jest, RTL, and Playwright on GitHub Actions, ran accessibility audits, and mentored devs on standards.',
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
            'Sole frontend engineer on two healthcare apps: a patient payment portal handling thousands of transactions a month, and a sample-kit fulfillment system for genetic testing.',
            'Built the payment portal in Angular from scratch, including invoices, card handling, and validation for patient financial data.',
            'Designed the kit fulfillment system in React, from ordering through shipping labels and tracking.',
            'Moved us from Bootstrap 2 to 4 and fixed accessibility and responsive problems along the way. The component library I built after that made new features more than 15% faster to ship.',
            'Reworked the frontend architecture and Webpack build, which cut deployment failures.',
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
            'Built Clarity, an Angular app nurses used for allergy testing. It handled patient intake, dosage calculations, treatment schedules, and reporting.',
            'Kept the company\'s internal and customer-facing web platforms running.',
            'Brought in Webpack to modernize the builds and worked with the backend engineers on deployment consistency.',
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
            'Shipped sites and applications for EverQuest, Star Wars Galaxies, PlanetSide, DC Universe Online, H1Z1, and other franchises.',
            'Started on browser-based games including Wheel of Fortune Online, JEOPARDY! Online, and Tanarus before moving to the major MMO web platforms',
            'Led the frontend for game sites, account systems, forums, and character pages, plus expansion launches and marketing campaigns. Worked in JavaScript, jQuery, PHP, and REST APIs.',
            'Built the AJAX account management and code redemption systems behind game e-commerce and digital entitlements.',
            'A/B tested registration and conversion flows with Tealium and Google Analytics. Player engagement went up about 30%.',
            'Built the PlayStation 3 online store and registration flow. Digital transactions went up more than 15% after launch.',
            'Mentored junior developers, reviewed code, and worked with game teams, designers, and engineers during live launches.',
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
  hobbies: 'Video games, board games, tabletop role-playing games, cooking, 3D printing',
};
