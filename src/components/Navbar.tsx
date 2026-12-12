import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { COPY } from "../data/eudrData";
import type { Language } from "../types/eudr";

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenWorkspace: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  onOpenWorkspace,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = COPY[lang].nav;
  const isId = lang === "id";

  const links = [
    { href: "#chapters", label: isId ? "Ringkasan" : "Overview" },
    { href: "#commodities", label: isId ? "Komoditas" : "Commodities" },
    { href: "#roles", label: isId ? "Ekosistem" : "Ecosystem" },
    { href: "#drone-tech", label: isId ? "Teknologi" : "Technology" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DFDAD8] bg-[#F8F3F0]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-[#0F291E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007236]"
        >
          AgriTrace EUDR
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#0F291E]/75"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#0F291E] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007236]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenWorkspace}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0F291E] px-5 py-2 text-xs font-semibold tracking-wide text-[#F8F3F0] transition-colors duration-150 hover:bg-[#007236] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007236]"
          >
            {t.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DFDAD8] bg-white text-[#0F291E] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DFDAD8] bg-[#F8F3F0] px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-base font-medium text-[#0F291E] hover:text-[#007236]"
              >
                {link.label}
              </a>
            ))}

            <div className="flex items-center gap-4 border-t border-[#DFDAD8] pt-3 text-xs font-semibold text-[#0F291E]/70">
              <span>{isId ? "Bahasa:" : "Language:"}</span>
              <button
                type="button"
                onClick={() => onChangeLang("id")}
                className={`cursor-pointer ${lang === "id" ? "text-[#0F291E] underline underline-offset-4" : ""}`}
              >
                Indonesia
              </button>
              <button
                type="button"
                onClick={() => onChangeLang("en")}
                className={`cursor-pointer ${lang === "en" ? "text-[#0F291E] underline underline-offset-4" : ""}`}
              >
                English
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWorkspace();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-full bg-[#0F291E] px-5 py-3 text-sm font-semibold text-[#F8F3F0] cursor-pointer"
            >
              {t.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
