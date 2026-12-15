import React from "react";

const SERVICES = [
  {
    id: "landings",
    category: "Web & Captación",
    title: "Landings y sitios comerciales",
    description:
      "Páginas rápidas pensadas para explicar bien tu oferta y llevar visitas directo a WhatsApp, agenda o formulario sin distracciones.",
    features: [
      "Conexión directa a WhatsApp, correo o CRM",
      "Carga rápida, SEO técnico y buena lectura en móvil",
      "Estructura clara enfocada en que te escriban o compren",
      "Lista para campañas de anuncios o tráfico orgánico",
    ],
    target: "Clínicas, eventos, academias, consultores y negocios locales",
  },
  {
    id: "sistemas",
    category: "Software a medida",
    title: "Sistemas web y paneles internos",
    description:
      "Si hoy manejas tu operación entre hojas de Excel y chats sueltos, armo un sistema web con usuarios, roles y reportes en un solo lugar.",
    features: [
      "Control de inventario, stock y movimientos",
      "Pedidos, cotizaciones y facturación interna",
      "Plataformas de cursos (LMS) con certificados",
      "Reportes exportables listos para revisión o auditoría",
    ],
    target: "Pymes, distribuidoras, academias e instituciones",
  },
  {
    id: "apps",
    category: "Mobile",
    title: "Apps móviles (iOS y Android)",
    description:
      "Desarrollo con Flutter para cubrir Android e iOS desde una sola base de código, con rendimiento fluido y publicación en tiendas.",
    features: [
      "Catálogos y toma de pedidos para equipos en calle",
      "Reservas de citas, turnos o membresías",
      "Conexión a APIs REST y soporte para trabajo offline",
      "Configuración y publicación en Play Store / App Store",
    ],
    target: "Equipos en terreno, servicios con reservas y MVPs",
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="py-12 sm:py-16 scroll-mt-16 border-t border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#71717a] mb-2">
            Servicios
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-tight">
            Qué puedo construir contigo.
          </h2>
          <p className="mt-3 text-[#a1a1aa] text-base max-w-2xl">
            Tres áreas en las que trabajo a diario: páginas para captar clientes, sistemas para ordenar la operación y apps móviles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="border-t border-white/[0.1] pt-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono text-[#71717a] mb-3">
                  {s.category}
                </p>

                <h3 className="text-xl font-semibold text-[#f4f4f5] mb-3 tracking-tight">
                  {s.title}
                </h3>

                <p className="text-sm text-[#a1a1aa] leading-relaxed mb-6">
                  {s.description}
                </p>

                <ul className="space-y-2.5 text-sm text-[#a1a1aa] mb-6">
                  {s.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="text-[#52525b] select-none">—</span>
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-4 border-t border-white/[0.06] text-xs text-[#71717a]">
                <span className="text-[#a1a1aa]">Ideal para:</span> {s.target}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
