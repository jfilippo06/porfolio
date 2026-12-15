import React from "react";

const STEPS = [
  {
    number: "01",
    title: "Alcance y precio cerrado",
    duration: "24 a 48 h",
    description:
      "Conversamos sobre qué necesitas resolver, definimos las funciones exactas y acordamos un presupuesto fijo con fecha de entrega antes de empezar.",
  },
  {
    number: "02",
    title: "Avances semanales en vivo",
    duration: "Semanal",
    description:
      "Te comparto un enlace de prueba para que valides el producto en tu teléfono o computadora mientras se construye. Comunicación directa conmigo.",
  },
  {
    number: "03",
    title: "Lanzamiento y entrega total",
    duration: "Producción",
    description:
      "Subimos la web a tu dominio o publicamos la app en Google Play. Te llevas el código fuente completo, inducción breve y soporte post-lanzamiento.",
  },
];

export function ProcessSection() {
  return (
    <section
      id="proceso"
      className="py-16 sm:py-24 scroll-mt-16 bg-[#171614] text-[#F4F1EA]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#A8A29E] mb-2">
              Cómo trabajo
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F4F1EA] tracking-[-0.02em]">
              De la idea a producción, sin vueltas.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A8A29E] max-w-md">
            Un proceso transparente para que siempre sepas qué se está haciendo y
            cuándo sale en vivo tu proyecto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="border-t border-white/15 pt-6"
            >
              <div className="flex items-center justify-between text-xs font-mono mb-5">
                <span className="text-[#E06A4B]">{step.number}</span>
                <span className="text-[#A8A29E]">{step.duration}</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#F4F1EA] mb-3 leading-tight">
                {step.title}
              </h3>

              <p className="text-sm text-[#A8A29E] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
