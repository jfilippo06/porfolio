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
    <header className="sticky top-0 z-40 w-full bg-[#0b0b0c]/85 backdrop-blur-md border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
        <a
          href="#"
          className="text-sm font-medium text-[#f4f4f5] tracking-tight hover:text-white transition-colors"
        >
          Jose Filippo
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px] text-[#a1a1aa]">
          <a href="#trabajo" className="hover:text-[#f4f4f5] transition-colors">
            Trabajo
          </a>
          <a href="#servicios" className="hover:text-[#f4f4f5] transition-colors">
            Servicios
          </a>
          <a href="#sobre-mi" className="hover:text-[#f4f4f5] transition-colors">
            Stack
          </a>
          <a href="#proceso" className="hover:text-[#f4f4f5] transition-colors">
            Proceso
          </a>
          <a href="#contacto" className="hover:text-[#f4f4f5] transition-colors">
            Contacto
          </a>
        </nav>

        <button
          onClick={handleCopy}
          type="button"
          className="text-xs font-medium text-[#d4d4d8] hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Enlace copiado</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#a1a1aa]" />
              <span>Copiar enlace</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
