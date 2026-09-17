"use client";

import { motion } from "framer-motion";
import { Database, LineChart, Users } from "lucide-react";

const highlights = [
  {
    icon: LineChart,
    title: "Dashboard Design",
    description:
      "Crafting clear, actionable visualizations that stakeholders actually use — not just admire.",
  },
  {
    icon: Database,
    title: "Data Modeling",
    description:
      "Building reliable semantic layers and SQL pipelines that keep metrics consistent across teams.",
  },
  {
    icon: Users,
    title: "Stakeholder Partnership",
    description:
      "Translating business questions into analytics solutions that drive faster, better decisions.",
  },
];

export function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <Heading id="about-heading" className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            About
          </Heading>
          <div className="mt-6 max-w-prose space-y-5 text-base leading-7 text-muted">
            <p>
              My most favorite part about doing Business Intelligence is making
              information accessible to everyone who needs it. I believe that
              every analysis should start with a question and must be grounded
              in purpose.
            </p>
            <p>
              I enjoy turning data into intuitive visualizations that people can
              understand, and I also enjoy learning more about designing
              visualizations that make the user experience better.
            </p>
            <p>
              For me, good Business Intelligence is about making data feel less
              complicated and more useful.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-sm shadow-primary/5 sm:p-7"
            >
              <div className="mb-5 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                <item.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
