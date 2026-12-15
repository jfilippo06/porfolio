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
      className="py-16 sm:py-24 scroll-mt-16 border-t border-[#DCD7CC]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#78716C] mb-3">
              Contacto directo
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#171614] tracking-[-0.02em] leading-[1.02]">
              ¿Tienes un proyecto en mente?{" "}
              <em className="italic text-[#C44522]">Conversemos.</em>
            </h2>
            <p className="mt-5 text-[#57534E] text-base leading-relaxed max-w-xl">
              Si prefieres escribirme directo sin usar el selector de arriba,
              aquí tienes mis canales. Respondo personalmente desde Carabobo,
              Venezuela para clientes en cualquier zona horaria.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <a
              href="https://wa.me/584123015399?text=Hola%20Jose%2C%20vi%20tu%20portafolio%20y%20quiero%20conversar%20sobre%20un%20proyecto."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-sm font-medium text-[#FAF8F4] bg-[#171614] hover:bg-[#C44522] px-5 py-3.5 rounded-md transition-colors flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp (+58 412 3015399)</span>
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="mailto:jfilippo04@gmail.com?subject=Consulta%20sobre%20proyecto%20con%20Jose%20Filippo"
              className="w-full text-sm font-medium text-[#171614] bg-[#FAF8F4] hover:border-[#171614] border border-[#DCD7CC] px-5 py-3.5 rounded-md transition-colors flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#78716C]" />
                <span>jfilippo04@gmail.com</span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#78716C]" />
            </a>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#57534E]">
              <div className="flex items-center gap-5">
                <a
                  href="https://www.linkedin.com/in/jose-angel-alvarez-filippo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C44522] transition-colors inline-flex items-center gap-1"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href="https://github.com/jfilippo06/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C44522] transition-colors inline-flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <button
                onClick={handleCopy}
                type="button"
                className="hover:text-[#171614] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#166534]" />
                    <span className="text-[#166534]">Enlace copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar portafolio</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
