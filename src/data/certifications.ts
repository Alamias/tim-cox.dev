export type Certification = {
  slug: string;
  title: string;
  issuer: string;
  issuerUrl: string;
  /** ISO date (YYYY-MM-DD) */
  issued: string;
  kind: string;
  description: string;
  verifyUrl: string;
  image: { src: string; width: number; height: number; alt: string };
  pdf: string;
};

/** Newest first. Add new certifications to the top of this list. */
export const certifications: Certification[] = [
  {
    slug: 'claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Claude Academy',
    issuerUrl: 'https://academy.claude.com',
    issued: '2026-12-20',
    kind: 'Course completion badge',
    description:
      "Claude Academy's introductory course on Claude Code, Anthropic's agentic coding tool.",
    verifyUrl:
      'https://academy.claude.com/verify/5a736b484bd742c4fb706755a247d6d4',
    image: {
      src: '/certifications/claude-code-101.png',
      width: 1600,
      height: 1091,
      alt: 'Claude Code 101 course completion badge from Claude Academy, presented to Tim, issued December 20, 2026',
    },
    pdf: '/certifications/claude-code-101.pdf',
  },
];

export function formatIssued(iso: string, month: 'long' | 'short' = 'long') {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
