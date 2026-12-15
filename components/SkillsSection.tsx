import React from "react";

export function SkillsSection() {
  return (
    <section
      id="sobre-mi"
      className="py-14 sm:py-20 scroll-mt-16 border-t border-[#DCD7CC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial intro + real track record */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78716C] mb-2">
              Especialización
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#171614] tracking-[-0.02em] leading-[1.05]">
              Dos stacks, dominados a fondo.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#57534E] leading-relaxed">
              En lugar de prometer diez tecnologías distintas, concentro mi
              trabajo en dos ecosistemas probados en producción: web moderna y
              móvil multiplataforma.
            </p>

            <div className="mt-8 pt-6 border-t border-[#DCD7CC] space-y-3 text-sm text-[#44403C]">
              <p>
                <strong className="font-semibold text-[#171614]">
                  +1,100 contribuciones en GitHub
                </strong>{" "}
                en el último año, manteniendo repositorios activos propios y de
                clientes.
              </p>
              <p className="text-xs text-[#78716C] leading-relaxed">
                Trayectoria previa desarrollando software en equipos de producto
                y empresas como Softico y Biyuyo.
              </p>
            </div>
          </div>

          {/* Right stacked editorial specs */}
          <div className="lg:col-span-7 divide-y divide-[#DCD7CC] border-t border-b border-[#DCD7CC]">
            <div className="py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#171614]">
                  Next.js, React y TypeScript
                </h3>
                <span className="text-xs font-mono text-[#C44522]">
                  01 · Plataforma Web
                </span>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed mb-5">
                Landings rápidas, paneles administrativos y plataformas SaaS
                pensadas para escalar y mantenerse sin dolores de cabeza.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#44403C]">
                <span>— App Router y Server Components</span>
                <span>— Interfaces limpias con Tailwind CSS</span>
                <span>— APIs, autenticación y bases de datos</span>
                <span>— SEO técnico y Core Web Vitals</span>
              </div>
            </div>

            <div className="py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#171614]">
                  Flutter y Dart
                </h3>
                <span className="text-xs font-mono text-[#C44522]">
                  02 · Apps Móviles
                </span>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed mb-5">
                Aplicaciones fluidas para Android e iOS desde una sola base de
                código, listas para usuarios reales en tiendas oficiales.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#44403C]">
                <span>— Un solo proyecto para Android e iOS</span>
                <span>— Material 3 y widgets nativos</span>
                <span>— APIs REST y persistencia offline</span>
                <span>— Publicación en Google Play Store</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
