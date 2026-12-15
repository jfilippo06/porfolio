import React from "react";

const STEPS = [
  {
    number: "01",
    title: "Definimos alcance y precio cerrado",
    duration: "24–48 h",
    description:
      "Revisamos qué necesitas resolver, bajamos a tierra las funciones clave y acordamos un presupuesto fijo con fecha de entrega clara antes de escribir código.",
  },
  {
    number: "02",
    title: "Avances semanales en un enlace real",
    duration: "Cada semana",
    description:
      "Te comparto un entorno de prueba para que pruebes el producto en tu teléfono o computadora mientras se construye. Hablas directo conmigo, sin intermediarios.",
  },
  {
    number: "03",
    title: "Publicación, código y acompañamiento",
    duration: "Lanzamiento",
    description:
      "Subimos la web a tu dominio o la app a Google Play. Te entrego el repositorio completo, una inducción breve de uso y soporte posterior al lanzamiento.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="py-12 sm:py-16 scroll-mt-16 border-t border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#71717a] mb-2">
            Cómo trabajo
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-tight">
            De la idea a producción, paso a paso.
          </h2>
          <p className="mt-3 text-[#a1a1aa] text-base max-w-2xl">
            Un flujo simple para que siempre sepas en qué está tu proyecto y cuándo sale en vivo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t border-white/[0.1] pt-6"
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#71717a] mb-4">
                <span className="text-[#d4d4d8]">{step.number}</span>
                <span>{step.duration}</span>
              </div>

              <h3 className="text-lg font-semibold text-[#f4f4f5] mb-2.5 tracking-tight">
                {step.title}
              </h3>

              <p className="text-sm text-[#a1a1aa] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
