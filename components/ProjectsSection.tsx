import React from "react";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="trabajo"
      className="py-14 sm:py-20 max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-16 border-t border-[#DCD7CC]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78716C] mb-2">
            Trabajo seleccionado
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#171614] tracking-[-0.02em]">
            Proyectos en producción.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#57534E] max-w-md">
          Software real que diseñé, programé y desplegué. Cada enlace abre el
          producto funcionando hoy.
        </p>
      </div>

      <div className="border-t border-[#DCD7CC]">
        {projectsData.map((project) => (
          <a
            key={project.id}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block border-b border-[#DCD7CC] py-8 sm:py-10 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl hover:bg-[#FAF8F4] transition-colors"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Column 1: Index & Meta */}
              <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                <div className="flex items-center gap-3 text-xs font-mono text-[#78716C]">
                  <span className="text-[#C44522] font-semibold">
                    {project.index}
                  </span>
                  <span>/</span>
                  <span>{project.year}</span>
                </div>

                <div className="lg:mt-4">
                  <span className="inline-block text-xs font-mono text-[#44403C] bg-[#ECE8DF] px-2.5 py-1 rounded">
                    {project.badge}
                  </span>
                </div>

                <div className="hidden lg:inline-flex items-center gap-1.5 mt-6 text-xs font-mono text-[#57534E] group-hover:text-[#C44522] transition-colors">
                  <span>{project.domain}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>

              {/* Column 2: Title & Story */}
              <div className="lg:col-span-5">
                <h3 className="font-serif text-3xl sm:text-4xl text-[#171614] group-hover:text-[#C44522] transition-colors tracking-[-0.01em]">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#78716C]">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Column 3: Deliverables & Stack */}
              <div className="lg:col-span-4 lg:border-l lg:border-[#E5E0D6] lg:pl-7 flex flex-col justify-between gap-5">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78716C] mb-2.5">
                    Qué se construyó
                  </p>
                  <ul className="space-y-2 text-sm text-[#44403C]">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#C44522] select-none">—</span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E0D6]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono text-[#57534E] bg-[#ECE8DF] px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="lg:hidden inline-flex items-center gap-1 text-xs font-mono text-[#C44522]">
                    <span>{project.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
