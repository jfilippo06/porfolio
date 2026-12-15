"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export function Navbar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F1EA]/90 backdrop-blur-md border-b border-[#DCD7CC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="font-serif text-2xl tracking-[-0.01em] text-[#171614] hover:text-[#C44522] transition-colors"
        >
          Jose Filippo
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#57534E]">
          <a href="#trabajo" className="hover:text-[#171614] transition-colors">
            Trabajo
          </a>
          <a href="#servicios" className="hover:text-[#171614] transition-colors">
            Servicios
          </a>
          <a href="#cotizar" className="hover:text-[#171614] transition-colors">
            Cotizar
          </a>
          <a href="#sobre-mi" className="hover:text-[#171614] transition-colors">
            Stack
          </a>
          <a href="#proceso" className="hover:text-[#171614] transition-colors">
            Proceso
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCopy}
            type="button"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#171614] border border-[#DCD7CC] hover:border-[#B5AEA0] bg-[#FAF8F4] px-3 py-2 rounded-md transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#166534]" />
                <span className="text-[#166534]">Copiado</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#78716C]" />
                <span>Copiar enlace</span>
              </>
            )}
          </button>

          <a
            href="#cotizar"
            className="text-xs font-medium text-[#FAF8F4] bg-[#171614] hover:bg-[#C44522] px-4 py-2 rounded-md transition-colors"
          >
            Hablemos
          </a>
        </div>
      </div>
    </header>
  );
}
