"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { projectsData, Project } from "@/data/projects";

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-white/[0.08] bg-[#131316] hover:border-white/[0.18] hover:bg-[#16161a] transition-colors p-6 sm:p-9"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#a1a1aa] mb-4">
            <span className="font-mono text-[#d4d4d8]">{project.badge}</span>
            <span className="text-white/20">/</span>
            <span className="font-mono">{project.year}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold text-[#f4f4f5] group-hover:text-white tracking-tight">
            {project.title}
          </h3>
          <p className="mt-1.5 text-sm text-[#a1a1aa]">{project.subtitle}</p>

          <p className="mt-5 text-[#a1a1aa] text-sm sm:text-base leading-relaxed max-w-2xl">
            {project.description}
          </p>
        </div>

        <div className="lg:w-64 shrink-0 flex flex-col justify-between gap-6 lg:border-l lg:border-white/[0.07] lg:pl-7">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#71717a] mb-3">
              Tecnologías
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono text-[#a1a1aa] bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#d4d4d8] group-hover:text-white transition-colors">
            <span>{project.domain}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#a1a1aa] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>
    </a>
  );
}

function GridProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#131316] hover:border-white/[0.18] hover:bg-[#16161a] transition-colors p-6 sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 text-xs text-[#a1a1aa]">
            <span className="font-mono text-[#d4d4d8]">{project.badge}</span>
            <span className="text-white/20">/</span>
            <span className="font-mono">{project.year}</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-[#71717a] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </div>

        <h3 className="text-xl font-semibold text-[#f4f4f5] group-hover:text-white tracking-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-xs text-[#a1a1aa]">{project.subtitle}</p>

        <p className="mt-4 text-sm text-[#a1a1aa] leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono text-[#a1a1aa] bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-md"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="text-[11px] font-mono text-[#71717a] group-hover:text-[#d4d4d8] transition-colors">
          {project.domain}
        </span>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  const featured = projectsData.find((p) => p.featured) || projectsData[0];
  const gridProjects = projectsData.filter((p) => p.id !== featured.id);

  return (
    <section
      id="trabajo"
      className="py-12 sm:py-16 max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-16"
    >
      <div className="mb-8 sm:mb-10">
        <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#71717a] mb-2">
          Trabajo reciente
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-tight">
          Proyectos en producción.
        </h2>
        <p className="mt-3 text-[#a1a1aa] text-base max-w-2xl">
          Software real que diseñé y llevé a producción, hoy activo con usuarios reales.
        </p>
      </div>

      <div className="space-y-5">
        <FeaturedProjectCard project={featured} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {gridProjects.map((project) => (
            <GridProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
