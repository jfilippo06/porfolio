"use client";

import React, { useState } from "react";
import { Copy, Check, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contacto"
      className="py-12 sm:py-16 scroll-mt-16 border-t border-white/[0.07]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl border border-white/[0.08] bg-[#131316] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#71717a] mb-3">
                Contacto directo
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#f4f4f5] tracking-tight">
                ¿Tienes un proyecto en mente?
              </h2>
              <p className="mt-4 text-[#a1a1aa] text-base leading-relaxed max-w-xl">
                Cuéntame qué quieres construir o qué proceso necesitas ordenar.
                Revisamos alcance, tiempos y presupuesto cerrado directamente conmigo.
              </p>

              <p className="mt-6 text-xs font-mono text-[#71717a]">
                Carabobo, Venezuela · Disponible para clientes remotos
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href="https://wa.me/584123015399?text=Hola%20Jose%2C%20vi%20tu%20portafolio%20y%20quiero%20conversar%20sobre%20un%20proyecto."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-sm font-medium text-[#0b0b0c] bg-[#f4f4f5] hover:bg-white px-5 py-3 rounded-lg transition-colors flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp (+58 412 3015399)</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="mailto:jfilippo04@gmail.com?subject=Consulta%20sobre%20proyecto%20con%20Jose%20Filippo"
                className="w-full text-sm font-medium text-[#f4f4f5] bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] px-5 py-3 rounded-lg transition-colors flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#a1a1aa]" />
                  <span>jfilippo04@gmail.com</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#71717a]" />
              </a>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#a1a1aa]">
                <div className="flex items-center gap-4">
                  <a
                    href="https://www.linkedin.com/in/jose-angel-alvarez-filippo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-[#71717a]" />
                  </a>
                  <a
                    href="https://github.com/jfilippo06/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-[#71717a]" />
                  </a>
                </div>

                <button
                  onClick={handleCopy}
                  type="button"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Enlace copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#71717a]" />
                      <span>Copiar portafolio</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
