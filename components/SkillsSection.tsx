import React from "react";

export function SkillsSection() {
  return (
    <section
      id="sobre-mi"
      className="py-12 sm:py-16 scroll-mt-16 border-t border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#71717a] mb-2">
            Stack principal
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-tight">
            Herramientas con las que trabajo.
          </h2>
          <p className="mt-3 text-[#a1a1aa] text-base max-w-2xl">
            Prefiero dominar a fondo dos ecosistemas en lugar de tocar diez por encima: web con Next.js y móvil con Flutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/[0.08] bg-[#131316] p-7 sm:p-8">
            <p className="text-xs font-mono text-[#71717a] mb-3">
              01 · Web
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#f4f4f5] mb-3 tracking-tight">
              Next.js, React y TypeScript
            </h3>
            <p className="text-sm text-[#a1a1aa] leading-relaxed mb-6">
              Para landings rápidas, paneles administrativos y plataformas SaaS con buen SEO y código mantenible a largo plazo.
            </p>

            <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>App Router, Server Components y renderizado híbrido</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>Interfaces limpias y responsive con Tailwind CSS</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>APIs, autenticación, roles y bases de datos</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>SEO técnico y tiempos de carga cuidando Core Web Vitals</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#131316] p-7 sm:p-8">
            <p className="text-xs font-mono text-[#71717a] mb-3">
              02 · Móvil
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#f4f4f5] mb-3 tracking-tight">
              Flutter y Dart
            </h3>
            <p className="text-sm text-[#a1a1aa] leading-relaxed mb-6">
              Para aplicaciones Android e iOS desde una sola base de código, con navegación fluida y despliegue en tiendas.
            </p>

            <ul className="space-y-2.5 text-sm text-[#a1a1aa]">
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>Un solo proyecto para Android e iOS</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>Diseño Material 3 y componentes nativos</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>Integración con APIs REST y persistencia local</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#52525b] select-none">—</span>
                <span>Empaquetado y publicación en Google Play Store</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#a1a1aa]">
          <p>
            <span className="text-[#f4f4f5] font-medium">+750 contribuciones en GitHub</span>{" "}
            en el último año, manteniendo proyectos propios y de clientes.
          </p>
          <p className="text-xs text-[#71717a]">
            Experiencia previa en equipos de producto y empresas como Softico y Biyuyo.
          </p>
        </div>
      </div>
    </section>
  );
}
