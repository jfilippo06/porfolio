"use client";

import React, { useState } from "react";
import { ArrowUpRight, MessageCircle, Mail } from "lucide-react";

type ServiceKey = "landing" | "sistema" | "app" | "consulta";

interface ServiceDef {
  id: ServiceKey;
  number: string;
  category: string;
  title: string;
  shortLabel: string;
  timeline: string;
  stack: string;
  description: string;
  features: string[];
  target: string;
}

const SERVICES: ServiceDef[] = [
  {
    id: "landing",
    number: "01",
    category: "Web & Captación",
    title: "Landings y sitios comerciales",
    shortLabel: "Landing comercial",
    timeline: "1 a 2 semanas",
    stack: "Next.js · Tailwind · SEO técnico",
    description:
      "Páginas rápidas diseñadas para explicar tu oferta con claridad y llevar visitas directo a WhatsApp, agenda o formulario.",
    features: [
      "Conexión directa a WhatsApp, correo o CRM",
      "Carga veloz, SEO técnico y lectura cómoda en móvil",
      "Lista para campañas de anuncios o tráfico orgánico",
    ],
    target: "Clínicas, eventos, academias, consultores y negocios locales",
  },
  {
    id: "sistema",
    number: "02",
    category: "Software a medida",
    title: "Sistemas web y paneles internos",
    shortLabel: "Sistema web / Panel",
    timeline: "3 a 6 semanas",
    stack: "Next.js · TypeScript · Base de datos",
    description:
      "Si hoy tu negocio vive entre hojas de Excel y chats sueltos, armo un sistema centralizado con usuarios, roles y reportes.",
    features: [
      "Inventario, pedidos, cotizaciones o facturación",
      "Plataformas de cursos (LMS) con certificados",
      "Paneles administrativos con reportes exportables",
    ],
    target: "Pymes, distribuidoras, academias e instituciones",
  },
  {
    id: "app",
    number: "03",
    category: "Mobile",
    title: "Apps móviles (iOS y Android)",
    shortLabel: "App móvil",
    timeline: "4 a 8 semanas",
    stack: "Flutter · Dart · REST APIs",
    description:
      "Una sola base de código para Android e iOS con rendimiento fluido, soporte offline si hace falta y publicación en tiendas.",
    features: [
      "Catálogos y toma de pedidos para equipos en calle",
      "Reservas de citas, turnos o membresías",
      "Publicación en Google Play Store y App Store",
    ],
    target: "Equipos en terreno, servicios con reservas y MVPs",
  },
];

const CONSULTA_OPTION = {
  id: "consulta" as ServiceKey,
  shortLabel: "Aún no estoy seguro",
  timeline: "Lo definimos en llamada",
  stack: "Next.js o Flutter según el caso",
};

const STAGES = [
  "Solo tengo la idea",
  "Ya tengo referencias o diseño",
  "Quiero mejorar algo existente",
];

const TIMELINES = [
  "Lo antes posible",
  "En 1 a 2 meses",
  "Sin apuro, explorando",
];

export function ServicesSection() {
  const [selectedService, setSelectedService] = useState<ServiceKey>("landing");
  const [selectedStage, setSelectedStage] = useState<string>(STAGES[0]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(TIMELINES[0]);

  const activeInfo =
    SERVICES.find((s) => s.id === selectedService) || CONSULTA_OPTION;

  const messageText = `Hola Jose, vi tu portafolio y me interesa conversar sobre: ${activeInfo.shortLabel}. Punto de partida: ${selectedStage}. Plazo estimado: ${selectedTimeline}. ¿Podemos revisar alcance y presupuesto?`;

  const whatsappUrl = `https://wa.me/584123015399?text=${encodeURIComponent(
    messageText
  )}`;
  const mailtoUrl = `mailto:jfilippo04@gmail.com?subject=${encodeURIComponent(
    `Consulta de proyecto: ${activeInfo.shortLabel}`
  )}&body=${encodeURIComponent(messageText)}`;

  const handleSelectFromCard = (id: ServiceKey) => {
    setSelectedService(id);
    const el = document.getElementById("cotizar");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="servicios"
      className="py-14 sm:py-20 scroll-mt-16 border-t border-[#DCD7CC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-14">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78716C] mb-2">
              Servicios
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#171614] tracking-[-0.02em]">
              Qué puedo construir contigo.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#57534E] max-w-md">
            Tres líneas de trabajo concretas con entregas semanales, precio
            cerrado y código 100% tuyo al finalizar.
          </p>
        </div>

        {/* 3-column editorial catalog */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              className="border-t border-[#171614] pt-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#78716C] mb-4">
                  <span>
                    {s.number} · {s.category}
                  </span>
                  <span className="text-[#44403C]">{s.timeline}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[1.75rem] text-[#171614] leading-tight mb-3">
                  {s.title}
                </h3>

                <p className="text-sm text-[#44403C] leading-relaxed mb-5">
                  {s.description}
                </p>

                <ul className="space-y-2 text-sm text-[#57534E] mb-6">
                  {s.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#C44522] select-none">—</span>
                      <span className="leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E5E0D6] space-y-3">
                <p className="text-xs text-[#78716C]">
                  <span className="text-[#44403C] font-medium">Ideal para:</span>{" "}
                  {s.target}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectFromCard(s.id)}
                  className="text-xs font-mono font-medium text-[#C44522] hover:text-[#171614] transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Cotizar esta opción</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive WhatsApp Project Brief Builder */}
        <div
          id="cotizar"
          className="mt-16 sm:mt-20 scroll-mt-20 rounded-2xl border border-[#DCD7CC] bg-[#FAF8F4] p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive steps */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#C44522] mb-2">
                  Cotización rápida
                </p>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#171614] tracking-[-0.01em]">
                  Arma tu resumen en 15 segundos.
                </h3>
                <p className="mt-2 text-sm text-[#57534E]">
                  Selecciona tus opciones y abre WhatsApp con el mensaje listo
                  para que vayamos directo al grano.
                </p>
              </div>

              {/* Question 1 */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#78716C] mb-3">
                  1. ¿Qué necesitas construir?
                </p>
                <div className="flex flex-wrap gap-2">
                  {[...SERVICES, CONSULTA_OPTION].map((item) => {
                    const isActive = selectedService === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedService(item.id)}
                        className={`text-sm px-3.5 py-2 rounded-md border transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#171614] text-[#FAF8F4] border-[#171614]"
                            : "bg-[#F4F1EA] text-[#44403C] border-[#DCD7CC] hover:border-[#171614]"
                        }`}
                      >
                        {item.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 2 */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#78716C] mb-3">
                  2. ¿En qué punto estás hoy?
                </p>
                <div className="flex flex-wrap gap-2">
                  {STAGES.map((stage) => {
                    const isActive = selectedStage === stage;
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setSelectedStage(stage)}
                        className={`text-xs sm:text-sm px-3.5 py-2 rounded-md border transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#171614] text-[#FAF8F4] border-[#171614]"
                            : "bg-[#F4F1EA] text-[#44403C] border-[#DCD7CC] hover:border-[#171614]"
                        }`}
                      >
                        {stage}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 3 */}
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#78716C] mb-3">
                  3. ¿Para cuándo lo necesitas?
                </p>
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((timeline) => {
                    const isActive = selectedTimeline === timeline;
                    return (
                      <button
                        key={timeline}
                        type="button"
                        onClick={() => setSelectedTimeline(timeline)}
                        className={`text-xs sm:text-sm px-3.5 py-2 rounded-md border transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#171614] text-[#FAF8F4] border-[#171614]"
                            : "bg-[#F4F1EA] text-[#44403C] border-[#DCD7CC] hover:border-[#171614]"
                        }`}
                      >
                        {timeline}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Printed brief preview */}
            <div className="lg:col-span-5 rounded-xl border border-[#DCD7CC] bg-[#F4F1EA] p-6 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#DCD7CC] text-xs font-mono text-[#78716C]">
                  <span>Resumen listo</span>
                  <span className="text-[#C44522]">{activeInfo.timeline}</span>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#78716C] font-mono">Tipo</dt>
                    <dd className="text-[#171614] font-medium text-right">
                      {activeInfo.shortLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#78716C] font-mono">Stack sugerido</dt>
                    <dd className="text-[#44403C] text-right">
                      {activeInfo.stack}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 p-3.5 rounded-lg bg-[#FAF8F4] border border-[#E5E0D6]">
                  <p className="text-[11px] font-mono text-[#78716C] mb-1.5">
                    Mensaje que se enviará:
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    &ldquo;{messageText}&rdquo;
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-sm font-medium text-[#FAF8F4] bg-[#C44522] hover:bg-[#A83718] px-5 py-3 rounded-md transition-colors flex items-center justify-between gap-2"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>Enviar por WhatsApp</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={mailtoUrl}
                  className="w-full text-xs font-medium text-[#44403C] hover:text-[#171614] bg-[#FAF8F4] border border-[#DCD7CC] hover:border-[#171614] px-4 py-2.5 rounded-md transition-colors flex items-center justify-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>O enviarlo por correo a jfilippo04@gmail.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
