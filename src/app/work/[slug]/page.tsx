import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArchiveGallery } from '@/components/ArchiveGallery';
import { experiences, getAdjacent, getExperience } from '@/data/experience';
import { pageMetadata } from '@/data/seo';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return experiences.map((exp) => ({ slug: exp.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) return { title: 'Work' };

  const cover = exp.gallery[0];
  return pageMetadata({
    title: `${exp.role} at ${exp.company}`,
    description: exp.summary,
    path: `/work/${exp.slug}`,
    keywords: [
      'frontend developer',
      exp.company,
      exp.role,
      ...exp.stack.slice(0, 6),
    ],
    images: cover
      ? [
          {
            url: cover.src,
            alt: `${exp.company} website screenshot — ${cover.title}`,
            width: 1200,
            height: 750,
          },
        ]
      : undefined,
  });
}

export default async function ExperiencePage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperience(slug);
  if (!exp) notFound();

  const { prev, next } = getAdjacent(slug);
  const hero = exp.gallery.find((g) => g.year >= exp.start) ?? exp.gallery[0];

  return (
    <article>
      <header className='relative overflow-hidden border-b border-line'>
        <div className='absolute inset-0 -z-10'>
          {hero ?
            <>
              <Image
                src={hero.src}
                alt=''
                fill
                priority
                className='object-cover object-top opacity-40 blur-[2px] scale-105'
                sizes='100vw'
              />
              <div className='absolute inset-0 bg-gradient-to-b from-canvas/70 via-canvas/85 to-canvas' />
            </>
          : <div
              className='absolute inset-0'
              style={{
                background: `radial-gradient(ellipse at top, ${exp.accent}22, transparent 60%)`,
              }}
            />
          }
        </div>

        <div className='site-gutter mx-auto max-w-6xl py-12 sm:py-24'>
          <Link
            href='/work'
            className='inline-flex min-h-11 items-center text-sm font-semibold text-accent transition hover:text-accent-deep'
          >
            ← All work
          </Link>
          {exp.period && <p className='mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-accent sm:mt-8 sm:text-sm sm:tracking-[0.2em]'>
            {exp.period}
          </p>}
          <h1 className='font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-6xl'>
            {exp.company}
          </h1>
          <p className='mt-3 text-base text-ink-muted sm:text-xl'>
            {exp.role}
            <span className='text-ink-faint'> · {exp.location}</span>
          </p>
          <p className='mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg'>
            {exp.summary}
          </p>
        </div>
      </header>

      <div className='site-gutter mx-auto grid max-w-6xl gap-10 py-10 sm:gap-14 sm:py-14 lg:grid-cols-[1fr_280px]'>
        <div>
          <h2 className='font-display text-2xl font-semibold text-ink'>
            Highlights
          </h2>
          <ul className='mt-6 space-y-4'>
            {exp.highlights.map((item) => (
              <li
                key={item}
                className='relative border-l-2 border-accent/40 pl-5 text-ink-muted leading-relaxed'
              >
                {item}
              </li>
            ))}
          </ul>

          {exp.roles && exp.roles.length > 0 && (
            <div className='mt-12'>
              <h2 className='font-display text-2xl font-semibold text-ink'>
                Roles
              </h2>
              <ul className='mt-4 space-y-2 text-ink-muted'>
                {exp.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </div>
          )}

          {exp.titles && exp.titles.length > 0 && (
            <div className='mt-12'>
              <h2 className='font-display text-2xl font-semibold text-ink'>
                Titles & platforms
              </h2>
              <div className='mt-4 flex flex-wrap gap-2'>
                {exp.titles.map((title) => (
                  <span
                    key={title}
                    className='rounded-md border border-line bg-canvas-deep/80 px-3 py-1.5 text-sm font-medium text-ink'
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className='h-fit rounded-xl border border-line bg-canvas-deep/80 p-5 lg:sticky lg:top-24'>
          <h3 className='text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint'>
            Stack
          </h3>
          <ul className='mt-4 flex flex-wrap gap-2'>
            {exp.stack.map((tech) => (
              <li
                key={tech}
                className='rounded-md bg-canvas px-2.5 py-1 text-xs font-medium text-ink'
              >
                {tech}
              </li>
            ))}
          </ul>
          <p className='mt-6 text-xs leading-relaxed text-ink-faint'>
            Gallery images are historical website screenshots from Tim&apos;s
            time at {exp.shortName}
            {exp.hideDates ? '' : ` (${exp.start}–${exp.end})`}.
          </p>
        </aside>
      </div>

      {exp.caseStudies && exp.caseStudies.length > 0 && (
        <section className='border-t border-line'>
          <div className='site-gutter mx-auto max-w-6xl py-12 sm:py-16'>
            <h2 className='font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl'>
              Selected work
            </h2>
            <p className='mt-3 max-w-2xl text-ink-muted'>
              A few examples of the problems I worked through and what changed as
              a result.
            </p>
            <div className='mt-8 grid gap-6 lg:grid-cols-3'>
              {exp.caseStudies.map((caseStudy) => (
                <article
                  key={caseStudy.title}
                  className='rounded-xl border border-line bg-canvas-deep p-6'
                >
                  <h3 className='font-display text-xl font-semibold text-ink'>
                    {caseStudy.title}
                  </h3>
                  <div className='mt-6 space-y-5'>
                    <div>
                      <p className='text-xs font-semibold uppercase tracking-[0.18em] text-accent'>
                        Problem
                      </p>
                      <p className='mt-2 leading-relaxed text-ink-muted'>
                        {caseStudy.problem}
                      </p>
                    </div>
                    <div>
                      <p className='text-xs font-semibold uppercase tracking-[0.18em] text-accent'>
                        What I changed
                      </p>
                      <p className='mt-2 leading-relaxed text-ink-muted'>
                        {caseStudy.changes}
                      </p>
                    </div>
                    <div>
                      <p className='text-xs font-semibold uppercase tracking-[0.18em] text-accent'>
                        Result
                      </p>
                      <p className='mt-2 leading-relaxed text-ink-muted'>
                        {caseStudy.result}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className='border-t border-line bg-canvas-deep/40'>
        <div className='site-gutter mx-auto max-w-6xl py-12 sm:py-16'>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-accent sm:text-sm sm:tracking-[0.2em]'>
            Screenshot gallery
          </p>
          <h2 className='font-display mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl'>
            Sites from the {exp.shortName} years
          </h2>
          <p className='mt-3 max-w-2xl text-ink-muted'>
            Marketing and player-facing pages as they looked while Tim worked on
            the web platforms behind them.
          </p>
          {exp.gallerySections && exp.gallerySections.length > 0 ?
            <div className='mt-10 space-y-12 sm:mt-12 sm:space-y-16'>
              {exp.gallerySections.map((section) => (
                <div
                  key={section.id}
                  id={`gallery-${section.id}`}
                >
                  <h3 className='font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl'>
                    {section.title}
                  </h3>
                  <div className='mt-6'>
                    <ArchiveGallery
                      images={section.images}
                      company={exp.company}
                      hideYears={exp.slug === 'soe'}
                    />
                  </div>
                </div>
              ))}
            </div>
          : <div className='mt-10'>
              <ArchiveGallery
                images={exp.gallery}
                company={exp.company}
                hideYears={exp.slug === 'soe'}
              />
            </div>
          }
        </div>
      </section>

      <nav className='site-gutter mx-auto flex max-w-6xl justify-between gap-4 py-10 sm:py-12'>
        {prev ?
          <Link
            href={`/work/${prev.slug}`}
            className='group min-w-0 max-w-[48%]'
          >
            <span className='text-xs uppercase tracking-wider text-ink-faint'>
              Previous
            </span>
            <span className='mt-1 block font-display text-base font-semibold leading-snug text-ink transition group-hover:text-accent sm:text-lg'>
              ← {prev.company}
            </span>
          </Link>
        : <span />}
        {next ?
          <Link
            href={`/work/${next.slug}`}
            className='group min-w-0 max-w-[48%] text-right'
          >
            <span className='text-xs uppercase tracking-wider text-ink-faint'>
              Next
            </span>
            <span className='mt-1 block font-display text-base font-semibold leading-snug text-ink transition group-hover:text-accent sm:text-lg'>
              {next.company} →
            </span>
          </Link>
        : <span />}
      </nav>
    </article>
  );
}
