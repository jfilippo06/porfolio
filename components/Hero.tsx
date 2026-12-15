import React from "react";

export function Hero() {
  return (
    <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 max-w-6xl mx-auto px-5 sm:px-8">
      <div className="inline-flex items-center gap-2 text-xs text-[#a1a1aa] mb-7">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span>Disponible para proyectos · Trabajo remoto desde Venezuela</span>
      </div>

      <h1 className="text-[2.5rem] sm:text-6xl md:text-[4.25rem] font-semibold tracking-[-0.03em] leading-[1.08] text-[#f4f4f5]">
        Landings que convierten,
        <br />
        <span className="text-[#8e8e93]">sistemas web y apps móviles.</span>
      </h1>

      <p className="mt-7 text-[#a1a1aa] text-base sm:text-lg font-normal leading-relaxed max-w-2xl">
        Soy <span className="text-[#f4f4f5] font-medium">Jose Alvarez Filippo</span>. Desarrollo software con Next.js y Flutter. Ayudo a negocios y fundadores a llevar productos a producción, ordenar procesos internos y lanzar rápido sin vueltas innecesarias.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <a
          href="#trabajo"
          className="text-sm font-medium text-[#0b0b0c] bg-[#f4f4f5] hover:bg-white px-5 py-2.5 rounded-lg transition-colors"
        >
          Ver proyectos en producción
        </a>
        <a
          href="#contacto"
          className="text-sm font-medium text-[#d4d4d8] hover:text-white border border-white/[0.12] hover:border-white/[0.24] px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1.5"
        >
          <span>Hablemos</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
