import React from "react";
import { ArrowDownRight } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";

export function Hero() {
  return (
    <section className="pt-10 pb-14 sm:pt-14 sm:pb-20 max-w-6xl mx-auto px-5 sm:px-8">
      {/* Top editorial metadata strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-8 sm:pb-10 text-xs font-mono text-[#78716C]">
        <div className="inline-flex items-center gap-2 text-[#44403C]">
          <span className="w-2 h-2 rounded-full bg-[#166534]" />
          <span>Disponible para nuevos proyectos</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Next.js &amp; Flutter</span>
          <span className="text-[#CFC9BC]">/</span>
          <span>Carabobo, VE · Remoto</span>
        </div>
      </div>

      {/* Main editorial serif headline */}
      <h1 className="font-serif text-[3.1rem] sm:text-[4.75rem] lg:text-[5.75rem] font-normal tracking-[-0.02em] leading-[0.98] text-[#171614]">
        Landings que{" "}
        <em className="italic text-[#C44522]">convierten</em>,
        <br />
        sistemas web y apps móviles.
      </h1>

      {/* 3-column masthead footer */}
      <div className="mt-10 sm:mt-14 pt-8 border-t border-[#DCD7CC] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78716C] mb-2.5">
            Sobre mí
          </p>
          <p className="text-[15px] sm:text-base text-[#44403C] leading-relaxed">
            Soy <strong className="font-semibold text-[#171614]">Jose Alvarez Filippo</strong>.
            Construyo software de punta a punta para negocios y fundadores que
            necesitan lanzar rápido, ordenar su operación y salir a producción
            sin capas intermedias.
          </p>
        </div>

        <div className="md:col-span-3 md:border-l md:border-[#DCD7CC] md:pl-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78716C] mb-2.5">
            En producción
          </p>
          <ul className="space-y-1 text-sm text-[#44403C]">
            <li>Academia INOQUA</li>
            <li>Inocuidad Sin Fronteras</li>
            <li>Clasificados 180 (Google Play)</li>
          </ul>
        </div>

        <div className="md:col-span-4 md:border-l md:border-[#DCD7CC] md:pl-6 flex flex-col items-start gap-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#78716C]">
            Empezar un proyecto
          </p>
          <div className="flex flex-wrap items-center gap-3 w-full">
            <a
              href="#cotizar"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF8F4] bg-[#C44522] hover:bg-[#A83718] px-5 py-2.5 rounded-md transition-colors"
            >
              <span>Cotizar proyecto</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#trabajo"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#171614] hover:text-[#C44522] border border-[#DCD7CC] hover:border-[#C44522] bg-[#FAF8F4] px-4 py-2.5 rounded-md transition-colors"
            >
              Ver trabajo
            </a>
          </div>
          <p className="text-xs text-[#78716C]">
            Precio cerrado · Entregas semanales · Trato directo
          </p>

          <div className="pt-3 border-t border-[#E5E0D6] w-full">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
