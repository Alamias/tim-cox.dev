/** Resume content mirrored from the latest Tim_Cox_Resume (Dec 23, 2026) */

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
    "Frontend engineer with extensive experience and 40+ production apps shipped, including game sites with up to 2 million pageviews a day. Often the only frontend person, or one of two, so I'm used to owning the hard calls. Most recently in React, Next.js, and TypeScript, building everything from account systems and online stores to internal tools.",
  skillGroups: [
    { label: "Core", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "SCSS", "Angular", "GraphQL", "REST APIs"] },
    { label: "Backend and data", items: ["Node.js", "Express", "MongoDB", "Strapi", "Auth0", "React Query", "Redux"] },
    { label: "Quality", items: ["Jest", "React Testing Library", "Playwright", "Lighthouse", "accessibility (WCAG and ARIA)"] },
    { label: "Delivery", items: ["AWS CloudFront", "GitHub Actions", "CI/CD", "Docker", "Webpack", "Datadog", "Sentry", "Git", "Figma"] },
  ],
  experience: [
    {
      company: "Independent Study and Projects",
      location: "Ontario, CA",
      period: "March 2026 - Present",
      blurb: "",
      roles: [
        {
          bullets: [
            "Learning Python and backend development, and building small projects against AI APIs since the studio closed.",
            "Designed and built my portfolio site, tim-cox.dev.",
            "Taking classes on building agents with Claude.",
          ],
        },
      ],
    },
    {
      company: "Intrepid Studios",
      location: "Remote",
      period: "June 2022 - February 2026",
      blurb: "MMO studio behind Ashes of Creation. Closed in 2026 and laid off the whole staff.",
      roles: [
        {
          title: "Senior Frontend Engineer (Sep 2025 - Feb 2026), Frontend Engineer (Jun 2022 - Sep 2025)",
          bullets: [
            "Owned most of the Ashes of Creation website on a two-person frontend team, at around 1 million pageviews a day at its peak.",
            "When the site went down under launch-day traffic, I fixed image caching in CloudFront and got it back up.",
            "Built the account system used by hundreds of thousands of players, including sign-up, login, 2FA, email verification, purchase history, and code redemption.",
            "Built the online store, from product pages and cart through checkout and entitlements. The launch brought tens of thousands of orders.",
            "Improved performance 35% by fixing rendering and data-fetching problems and tuning CloudFront caching.",
            "Led the move from legacy Angular apps to React and Next.js, improving load times 25%.",
            "Built a Tailwind design system from the Figma specs, and set up Jest and Playwright checks that blocked bad builds.",
            "Connected Strapi to Next.js through GraphQL and built the news system, with article pages, tag filtering, and cache updates when content changed.",
            "Built the support and ops tools for accounts, bans, permissions, and entitlements, locked down with Auth0 roles.",
            "Ran accessibility audits with keyboard and screen reader testing, reviewed code, and mentored developers.",
          ],
        },
      ],
    },
    {
      company: "Ambry Genetics",
      location: "Aliso Viejo, CA",
      period: "December 2017 - April 2022",
      blurb: "Genetic testing company focused on hereditary cancer risk and precision medicine.",
      roles: [
        {
          title: "Senior Software Engineer",
          bullets: [
            "Was the only frontend engineer on two healthcare apps built from scratch.",
            "Built the Angular patient payment portal, used by thousands of people a month to view invoices and pay by card.",
            "Designed and built the React app for sample-kit fulfillment, from orders and address checks to shipping, tracking, and returns. It handled hundreds of kits a week.",
            "Led the Bootstrap 2 to 4 upgrade and built reusable components that cut new feature time by about 15%.",
            "Reworked the Webpack build and deploy pipeline so releases failed less often.",
            "Built internal billing apps in Angular and React that the operations teams used every day.",
            "Designed mock-ups, prototypes, and user flows for the sample-kit system.",
          ],
        },
      ],
    },
    {
      company: "NetBrains",
      location: "Irvine, CA",
      period: "November 2015 - October 2017",
      blurb: "Network automation and troubleshooting tools for enterprise IT teams.",
      roles: [
        {
          title: "Senior Software Engineer, sole frontend developer",
          bullets: [
            "Built Clarity, an Angular app nurses used for allergy testing, covering intake, test setup, results, dosage math, and treatment schedules.",
            "Kept the internal and customer-facing web apps running, and brought in Webpack to modernize builds.",
            "Helped backend developers get comfortable with frontend practices and CSS structure.",
            "Replaced manual testing steps with a faster workflow that caused fewer errors.",
          ],
        },
      ],
    },
    {
      company: "Disney Consumer Products",
      location: "Burbank, CA",
      blurb: "Disney's licensed merchandise and retail arm. The department shut down shortly after I joined.",
      roles: [
        {
          title: "Senior Web Developer",
          bullets: [
            "Built Java, JSP, PHP, and MySQL features for Imagicademy, a learning suite for kids, and set up the team's Tomcat and Spring environments.",
          ],
        },
      ],
    },
    {
      company: "Sony Online Entertainment",
      location: "San Diego, CA",
      blurb: "Sony's online gaming division, later Daybreak Games, making MMOs and the web platforms around them.",
      roles: [
        {
          title: "Senior Web Developer, previously Web Developer",
          bullets: [
            "Built and supported 40+ production sites and apps for EverQuest, EverQuest II, DC Universe Online, PlanetSide 2, Star Wars Galaxies, H1Z1, and more, some with up to 2 million pageviews a day.",
            "Built a campaign site from scratch in about four hours after marketing published its URL early.",
            "Was the go-to frontend person across game teams during launches, handling account systems, expansion sales, promotions, and download pages.",
            "Built account management, permissions, and code redemption tools behind game e-commerce.",
            "Ran A/B tests on registration flows and page layouts that raised registration and engagement about 30%.",
            "Built and supported the PlayStation 3 online store and registration flow, with digital transactions up an estimated 15%.",
            "Started out on browser games like Wheel of Fortune Online and JEOPARDY! Online, and later mentored junior developers.",
            "Worked directly with game teams, designers, artists, and backend developers during live launches and updates.",
          ],
        },
      ],
    },
  ],
  education: {
    school: 'Biola University',
    focus: 'Communications coursework',
    location: 'La Mirada, CA',
  },
  hobbies: 'Video games, board games, tabletop role-playing games, cooking, 3D printing',
};
