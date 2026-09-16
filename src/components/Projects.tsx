"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { projects } from "@/data/content";

export function Projects({ preview = false, standalone = false }: { preview?: boolean; standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const featured = projects.filter((p) => p.featured);
  const rest = preview ? [] : projects.filter((p) => !p.featured);

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-white/50">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <Heading id="work-heading" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Featured Work
            </Heading>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featured.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-color-card group gradient-border block h-full rounded-2xl p-6 lg:p-8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-primary to-primary-light px-3 py-1 text-xs font-semibold text-white">
                    <Star size={12} fill="currentColor" />
                    Featured
                  </span>
                  <ArrowUpRight
                    size={20}
                    className="text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-primary">
                  {project.category}
                </p>
                <h3 className="mt-2 text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-sm font-medium text-primary">
                  📊 {project.impact}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {preview && <Link href="/work" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">View all projects <ArrowUpRight size={18} /></Link>}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <Link
                href={`/projects/${project.slug}`}
                className="project-color-card group block h-full rounded-2xl border border-border bg-white p-5 transition-all hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-primary">
                  {project.category}
                </p>
                <h3 className="mt-2 font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-muted line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-background px-2.5 py-0.5 text-xs text-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
