import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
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
      <main className="pt-28 pb-24">
        <article className="mx-auto max-w-3xl px-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to projects
          </Link>

          <header className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-2">
                <Image
                  src={project.logo}
                  alt=""
                  width={112}
                  height={112}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {project.category}
                </p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-2 text-lg font-medium leading-snug text-foreground">
                  {project.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm font-semibold text-primary">{project.status}</p>
            <p className="mt-3 text-base leading-relaxed text-muted">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-10 space-y-8">
            {project.details.map((detail) => (
              <section key={detail.title} className="border-l-2 border-primary/20 pl-5 sm:pl-6">
                <h2 className="text-xl font-bold tracking-tight text-foreground">{detail.title}</h2>
                <p className="mt-3 text-base leading-7 text-muted">{detail.body}</p>
              </section>
            ))}
          </div>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-light"
            >
              View project and demo on GitHub
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
