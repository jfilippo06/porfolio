import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-[#DCD7CC] py-8 bg-[#F4F1EA]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#78716C]">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <span className="text-[#44403C] font-medium">
            © {new Date().getFullYear()} Jose Angel Alvarez Filippo
          </span>
          <span className="hidden sm:inline text-[#CFC9BC]">·</span>
          <span className="font-mono">Next.js &amp; Flutter</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <a
            href="https://www.linkedin.com/in/jose-angel-alvarez-filippo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/jfilippo06/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/filippo.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@filippo.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            TikTok
          </a>
          <span className="text-[#CFC9BC]">|</span>
          <a
            href="https://www.academiainoqua.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            Academia INOQUA
          </a>
          <a
            href="https://inocuidadsinfronteras.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            Inocuidad Sin Fronteras
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.clasificados180.anuncios&hl=es_VE"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#171614] transition-colors"
          >
            Clasificados 180
          </a>
        </div>
      </div>
    </footer>
  );
}
