import type { Metadata } from "next";
import Link from "next/link";
import { certifications, formatIssued } from "@/data/certifications";
import { resume, resumeFiles } from "@/data/resume";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  title: "Frontend Developer Resume",
  description:
    "Resume for Tim Cox, senior frontend engineer open to work. Extensive experience with React, Next.js, and TypeScript. Download PDF or DOCX.",
  path: "/resume",
  keywords: [
    "Tim Cox resume",
    "frontend developer resume",
    "senior frontend engineer resume",
    "React developer CV",
    "Next.js TypeScript resume",
    "frontend developer looking for work",
  ],
});

const phoneHref = `tel:+1${resume.phone.replace(/\D/g, "")}`;

export default function ResumePage() {
  return (
    <div className="site-gutter mx-auto max-w-3xl py-12 sm:py-20">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
        Resume
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
        {resume.name}
      </h1>
      <p className="mt-2 text-lg text-ink-muted">{resume.title}</p>
      <p className="mt-3 flex flex-col gap-1 text-sm text-ink-faint sm:block">
        {resume.location}
        <span className="hidden sm:inline"> · </span>
        <a href={phoneHref} className="text-accent hover:text-accent-deep">
          {resume.phone}
        </a>
        <span className="hidden sm:inline"> · </span>
        <a
          href={`mailto:${resume.email}`}
          className="text-accent hover:text-accent-deep"
        >
          {resume.email}
        </a>
        <span className="hidden sm:inline"> · </span>
        <a
          href={resume.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:text-accent-deep"
        >
          {resume.linkedinLabel}
        </a>
        <span className="hidden sm:inline"> · </span>
        <a
          href={resume.website}
          className="text-accent hover:text-accent-deep"
        >
          {resume.websiteLabel}
        </a>
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href={resumeFiles.pdf}
          download="Tim-Cox-Resume.pdf"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition hover:bg-accent-deep"
        >
          Download PDF
        </a>
        <a
          href={resumeFiles.docx}
          download="Tim-Cox-Resume.docx"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-canvas-deep/80 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-canvas-deep"
        >
          Download DOCX
        </a>
        <a
          href={resumeFiles.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-line px-5 py-2.5 text-sm font-semibold text-ink-muted transition hover:text-ink"
        >
          Open PDF
        </a>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-xl font-semibold text-ink">
          Professional summary
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          {resume.summary}
        </p>
      </section>

      {resume.professionalDevelopment ? (
        <section className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink">
            Professional development
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {resume.professionalDevelopment}
          </p>
        </section>
      ) : null}

      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-ink">
          Technical skills
        </h2>
        <div className="mt-5 space-y-5">
          {resume.skillGroups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                {group.label}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line bg-canvas px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-display text-xl font-semibold text-ink">
          Professional experience
        </h2>
        <div className="mt-8 space-y-12">
          {resume.experience.map((job) => (
            <article key={job.company} className="border-t border-line pt-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {job.company}
                </h3>
                {job.period ? (
                  <p className="text-sm text-ink-faint">{job.period}</p>
                ) : null}
              </div>
              {job.location ? (
                <p className="mt-1 text-sm text-ink-faint">{job.location}</p>
              ) : null}
              {job.blurb ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {job.blurb}
                </p>
              ) : null}
              <div className="mt-5 space-y-6">
                {job.roles.map((role, roleIndex) => {
                  const { title, period } = role;

                  return (
                    <div key={`${job.company}-${title ?? "role"}-${period ?? roleIndex}`}>
                      {title || period ? (
                        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                          {title ? (
                            <p className="font-semibold text-ink">{title}</p>
                          ) : null}
                          {period ? (
                            <p className="text-sm text-ink-faint">{period}</p>
                          ) : null}
                        </div>
                      ) : null}
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-muted">
                        {role.bullets.map((bullet) => (
                          <li key={bullet.slice(0, 48)}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-xl border border-line bg-canvas-deep/70 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-ink">Education</h2>
        <p className="mt-3 text-ink-muted">
          {resume.education.focus} · {resume.education.school}
        </p>
        <p className="text-sm text-ink-faint">{resume.education.location}</p>
      </section>

      <section className="mt-8 rounded-xl border border-line bg-canvas-deep/70 p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-ink">Certifications</h2>
        <ul className="mt-3 space-y-2">
          {certifications.map((cert) => (
            <li key={cert.slug} className="text-ink-muted">
              <Link
                href={`/certifications#${cert.slug}`}
                className="font-semibold text-ink hover:text-accent"
              >
                {cert.title}
              </Link>
              {" · "}
              {cert.issuer}
              <span className="block text-sm text-ink-faint">
                Issued <time dateTime={cert.issued}>{formatIssued(cert.issued)}</time>
                {" · "}
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-deep"
                >
                  Verify<span className="sr-only"> {cert.title} (opens in a new tab)</span>
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {resume.hobbies ? (
        <section className="mt-8 rounded-xl border border-line bg-canvas-deep/70 p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink">Hobbies</h2>
          <p className="mt-3 text-ink-muted">{resume.hobbies}</p>
        </section>
      ) : null}

      <p className="mt-12 text-ink-muted">
        Prefer case studies?{" "}
        <Link href="/work" className="font-semibold text-accent hover:text-accent-deep">
          Browse the work history
        </Link>
        .
      </p>
    </div>
  );
}
