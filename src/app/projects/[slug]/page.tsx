import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";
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
        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          {project.featured && (
            <span className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <Star size={12} fill="currentColor" />
              Featured Project
            </span>
          )}

          <p className="mt-4 font-mono text-sm uppercase tracking-wider text-primary">
            {project.category}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">
            {project.title}
          </h1>

          <p className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary/5 px-4 py-3 text-primary font-medium">
            📊 {project.impact}
          </p>

          <p className="mt-8 text-lg leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-background px-4 py-1.5 text-sm font-medium text-muted border border-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-dashed border-border bg-white/50 p-8 text-center">
            <p className="text-muted text-sm">
              Detailed case study coming soon. Replace this with screenshots,
              methodology, and outcomes when ready.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
