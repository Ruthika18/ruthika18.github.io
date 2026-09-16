"use client";

import { motion } from "framer-motion";
import { ExternalLink, Mail, Send } from "lucide-react";
import { site } from "@/data/content";

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Heading id="contact-heading" className="mb-10 text-3xl font-bold tracking-tight text-primary sm:text-4xl">Contact</Heading>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-light to-violet-600 px-8 py-16 sm:px-12 sm:py-20 text-center text-white"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-amber-400/20 blur-3xl" />
          </div>

          <div className="relative">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Let&apos;s build something insightful
            </h3>
            <p className="mx-auto mt-4 max-w-lg text-white/80">
              Whether you need a dashboard strategy, analytics pipeline, or just
              want to talk data — I&apos;d love to hear from you.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl"
              >
                <Send size={16} />
                Send a Message
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
                aria-label="LinkedIn"
              >
                <ExternalLink size={18} />
                LinkedIn
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
                aria-label="GitHub"
              >
                <ExternalLink size={18} />
                GitHub
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
                aria-label="Email"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
