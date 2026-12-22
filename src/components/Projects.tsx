"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";

export function Projects({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-24 py-20 sm:py-24 lg:py-28 bg-white/50">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <Heading id="work-heading" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Featured Work
          </Heading>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="h-full"
            >
              <Link
                href={`/projects/${project.slug}`}
                className={`project-theme-${project.slug} project-color-card group gradient-border flex h-full flex-col rounded-2xl p-6 sm:p-8 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/10`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-border bg-white p-2 shadow-sm sm:h-28 sm:w-28">
                    <Image
                      src={project.logo}
                      alt=""
                      width={112}
                      height={112}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1 pt-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--project-accent)]">
                      {project.category}
                    </p>
                    <h3 className="mt-2 text-3xl font-extrabold tracking-tight group-hover:text-primary transition-colors sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold leading-snug text-foreground sm:text-base">
                      {project.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="shrink-0 text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <p className="mt-5 self-start rounded-lg bg-[var(--project-tint)] px-3 py-1.5 text-sm font-semibold text-[var(--project-accent)]">{project.status}</p>
                <p className="mt-4 flex-1 text-[1.025rem] leading-[1.8] text-[#3d344f]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-background px-3 py-1 text-xs font-medium text-muted border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
                  Read more <span aria-hidden="true">→</span>
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
