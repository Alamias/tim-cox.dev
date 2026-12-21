import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { certifications, formatIssued } from "@/data/certifications";
import { pageMetadata } from "@/data/seo";

export const metadata: Metadata = pageMetadata({
  title: "Certifications",
  description:
    "Certifications and course badges earned by Tim Cox, senior frontend engineer, including Claude Code 101 from Claude Academy.",
  path: "/certifications",
  keywords: [
    "Tim Cox certifications",
    "Claude Code 101",
    "Claude Academy",
    "frontend developer certifications",
  ],
});

export default function CertificationsPage() {
  return (
    <div className="site-gutter mx-auto max-w-3xl py-12 sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent sm:text-sm sm:tracking-[0.2em]">
        Certifications
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
        Courses and credentials
      </h1>
      <p className="mt-6 text-base leading-relaxed text-ink-muted sm:text-lg">
        Each one links to the issuer&apos;s page, where you can check it.
      </p>

      <ul className="mt-12 space-y-10">
        {certifications.map((cert, index) => (
          <li
            key={cert.slug}
            id={cert.slug}
            className="overflow-hidden rounded-xl border border-line bg-canvas"
          >
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-line"
              aria-label={`Verify ${cert.title} on ${cert.issuer} (opens in a new tab)`}
            >
              <Image
                src={cert.image.src}
                width={cert.image.width}
                height={cert.image.height}
                alt={cert.image.alt}
                sizes="(max-width: 768px) 100vw, 768px"
                className="h-auto w-full"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </a>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-faint">
                {cert.kind}
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-ink">
                {cert.title}
              </h2>
              <p className="mt-1 text-sm text-ink-faint">
                <a
                  href={cert.issuerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  {cert.issuer}
                </a>
                {" · "}
                Issued{" "}
                <time dateTime={cert.issued}>{formatIssued(cert.issued)}</time>
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {cert.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition hover:bg-accent-deep"
                >
                  Verify
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href={cert.pdf}
                  download
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-line bg-canvas-deep/80 px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-accent/40 hover:bg-canvas-deep"
                >
                  Download badge (PDF)
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-ink-muted">
        Looking for work history?{" "}
        <Link href="/resume" className="font-semibold text-accent hover:text-accent-deep">
          See the resume
        </Link>
        .
      </p>
    </div>
  );
}
