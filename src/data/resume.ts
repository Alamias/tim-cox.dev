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
    "Frontend engineer with extensive experience and 40+ production apps shipped, including game sites with up to 2 million pageviews a day. I've often been the only frontend person, or one of two, so the hard problems usually landed on me. Lately that's been React, Next.js, and TypeScript.",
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
            "Since the studio closed, I've been learning Python and backend development and building small projects with AI APIs.",
            "Designed and built my portfolio site, tim-cox.dev.",
            "Taking classes on how to build agents with Claude.",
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
            "Owned most of the Ashes of Creation website on a two-person frontend team. At its peak it saw around 1 million pageviews a day.",
            "When launch-day traffic took the site down, I fixed the image caching in CloudFront and got it back up.",
            "Accounts for hundreds of thousands of players ran on the sign-up, login, and 2FA flows I built.",
            "Built the online store from product pages through checkout. The launch brought in tens of thousands of orders.",
            "Made the site 35% faster by cleaning up rendering and data fetching and tuning the CloudFront cache.",
            "Led the move off our old Angular apps to React and Next.js, which cut load times by 25%.",
            "Turned the Figma specs into a Tailwind design system so we could stop rebuilding the same UI.",
            "Hooked Strapi into Next.js with GraphQL to power the news section.",
            "Gave the support team tools to fix account problems, handle bans, and manage what players owned.",
            "Added Jest and Playwright checks that stopped broken builds, and helped other developers through code reviews.",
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
          title: "Senior Front End Engineer and UI/UX Designer",
          bullets: [
            "Only frontend engineer on two healthcare apps, both built from scratch.",
            "Patients used the Angular payment portal I built to view invoices and pay by card, thousands of them each month.",
            "Designed and built a React app for sample kits that followed each one from order to return, hundreds a week.",
            "Upgraded us from Bootstrap 2 to 4 and built reusable components, so new features took about 15% less time.",
            "Cleaned up the Webpack build and deploy setup so releases broke less often.",
            "The operations team used my internal billing apps every day.",
            "Also sketched the mock-ups, prototypes, and user flows for the sample-kit app.",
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
          title: "Software Engineer",
          bullets: [
            "As the only frontend developer, built Clarity, an Angular app nurses used to run allergy tests, from patient intake to treatment schedules.",
            "Kept our internal and customer-facing web apps running and moved the builds to Webpack.",
            "Helped the backend developers get comfortable with frontend code and CSS.",
            "Swapped manual testing steps for a quicker process with fewer mistakes.",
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
            "Worked on 40+ production sites and apps, including EverQuest, EverQuest II, DC Universe Online, PlanetSide 2, Star Wars Galaxies, and H1Z1.",
            "Marketing once published a campaign URL before the site existed, so I built it in about four hours.",
            "During launches, game teams came to me for frontend help with accounts, expansion sales, and download pages.",
            "Wrote the account and code redemption tools behind our game stores.",
            "A/B testing our registration pages helped raise sign-ups and engagement about 30%.",
            "Built and supported the PlayStation 3 online store, where digital sales went up an estimated 15%.",
            "Started out on browser games like Wheel of Fortune Online and JEOPARDY! Online.",
            "Mentored junior developers and worked side by side with designers, artists, and backend developers.",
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
