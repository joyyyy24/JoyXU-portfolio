"use client";

import { motion } from "motion/react";
import type { Project } from "@prisma/client";
import { SectionShell } from "@/components/section-shell";

export function ProjectsSection({ items }: { items: Project[] }) {
  return (
    <SectionShell id="projects" title="Selected Work" subtitle="Personal products where engineering meets product thinking.">
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map((project, index) => (
          <motion.article
            key={project.id}
            whileHover={{ y: -6, rotate: index % 2 === 0 ? -0.3 : 0.3 }}
            className="paper-block relative bg-[#fffdf8] p-6"
          >
            <span className={`sticker ${index % 2 === 0 ? "sticker-sky" : "sticker-pink"} mb-3`}>Project Card #{index + 1}</span>
            <h3 className="text-2xl font-black">{project.title}</h3>
            <p className="mt-2 rounded-xl border-2 border-black bg-[#fff0f8] px-3 py-2 text-sm font-bold text-[#3e2bc5]">{project.shortPitch}</p>
            <div className="mt-4 space-y-2 text-sm text-slate-800">
              <p>
                <strong>Problem:</strong> {project.problem}
              </p>
              <p>
                <strong>Solution:</strong> {project.solution}
              </p>
              <p>
                <strong>Tech:</strong> {project.techStack}
              </p>
              <p>
                <strong>Highlights:</strong> {project.highlights}
              </p>
            </div>
            <div className="mt-5 flex gap-3 text-sm font-extrabold">
              {project.githubUrl ? (
                <a href={project.githubUrl} className="rounded-full border-2 border-black bg-[#ffe27a] px-3 py-1 hover:-translate-y-0.5">
                  GitHub
                </a>
              ) : null}
              {project.liveUrl ? (
                <a href={project.liveUrl} className="rounded-full border-2 border-black bg-[#bde6ff] px-3 py-1 hover:-translate-y-0.5">
                  Live Demo
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
