import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Play } from "lucide-react";
import { projects } from "@/data/content";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className={`project-theme-${project.slug} pt-28 pb-24`}>
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>

          <header className="mt-7 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-2 sm:h-32 sm:w-32">
                <Image
                  src={project.logo}
                  alt=""
                  width={128}
                  height={128}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--project-accent)] sm:text-sm">
                  {project.category}
                </p>
                <h1 className="mt-2 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-xl text-lg font-semibold leading-snug text-foreground sm:text-xl">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <p className="mt-6 inline-flex rounded-lg bg-[var(--project-tint)] px-3 py-1.5 text-sm font-semibold text-[var(--project-accent)]">{project.status}</p>

            <div className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-background px-3 py-1.5 text-xs font-semibold text-[#554b66] border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>

            {(project.demo || project.github) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-light">
                    <Play size={16} aria-hidden="true" />
                    Watch demo
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-background">
                    View on GitHub
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
            {project.demo && <p className="mt-3 text-sm text-muted">Recorded demo, no API keys needed.</p>}
          </header>

          <div className="mx-auto mt-10 max-w-[68ch]">
            <section aria-label="How it started" className="project-story-copy">
              {project.introduction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>

            <div className="mt-10 space-y-10">
              {project.details.map((detail) => (
                <section key={detail.title} className="project-story-copy">
                  <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--project-accent)] sm:text-[1.7rem]">{detail.title}</h2>
                  {detail.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            {project.photo && (
              <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
                <Image
                  src={project.photo.src}
                  alt={project.photo.alt}
                  width={project.photo.width}
                  height={project.photo.height}
                  unoptimized
                  className="h-auto w-full object-contain"
                />
                <figcaption className="px-5 py-4 text-sm font-medium leading-relaxed text-muted">
                  {project.photo.caption}
                </figcaption>
              </figure>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
