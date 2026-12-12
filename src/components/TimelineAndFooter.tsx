import React from "react";
import { ArrowRight, ClipboardCheck, Download } from "lucide-react";
import { COPY, FARM_PLOTS } from "../data/eudrData";
import type { Language } from "../types/eudr";
import { buildGeoJsonFeatureCollection, downloadGeoJsonFile } from "../utils/geo";

interface TimelineAndFooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenQuiz: () => void;
  onOpenWorkspace: () => void;
}

export const TimelineAndFooter: React.FC<TimelineAndFooterProps> = ({
  lang,
  onChangeLang,
  onOpenQuiz,
  onOpenWorkspace,
}) => {
  const t = COPY[lang].timelineSection;
  const f = COPY[lang].footer;
  const nav = COPY[lang].nav;

  const handleDownloadSample = () => {
    const safePlots = FARM_PLOTS.filter((p) => p.riskStatus === "Negligible Risk").map(
      (plot) => ({ plot })
    );
    downloadGeoJsonFile(
      "AgriTrace_EUDR_Sample_TRACES.geojson",
      buildGeoJsonFeatureCollection(safePlots)
    );
  };

  return (
    <>
      {/* Clean Readiness Pillars */}
      <section id="standards" className="border-b border-[#DFDAD8] bg-[#0F291E] py-20 text-[#F8F3F0] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-emerald-400">{t.eyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {t.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#F8F3F0]/75">{t.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onOpenQuiz}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-[#0F291E] transition-colors duration-150 hover:bg-emerald-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>{t.quizCta}</span>
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.pillars.map((pillar, idx) => (
              <div key={idx} className="space-y-3">
                <div className="font-mono text-xl font-bold text-emerald-400 tabular-nums">
                  {pillar.metric}
                </div>
                <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#F8F3F0]/70">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calm Single Pre-Footer Editorial CTA & Footer */}
      <footer className="bg-[#F8F3F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col justify-between gap-8 border-b border-[#DFDAD8] pb-14 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#007236]">{f.ctaEyebrow}</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F291E] sm:text-4xl [text-wrap:balance]">
                {f.ctaTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#0F291E]/75 sm:text-base">
                {f.ctaSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={onOpenWorkspace}
                className="inline-flex items-center gap-2 rounded-full bg-[#0F291E] px-6 py-3.5 text-sm font-semibold text-[#F8F3F0] transition-colors duration-150 hover:bg-[#007236] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{f.ctaButton}</span>
                <ArrowRight className="h-4 w-4 text-emerald-300" />
              </button>

              <button
                type="button"
                onClick={handleDownloadSample}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F291E] underline decoration-[#DFDAD8] underline-offset-4 transition-colors hover:text-[#007236] hover:decoration-[#007236] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#007236]" />
                <span>
                  {lang === "id" ? "Unduh Contoh GeoJSON" : "Download Sample GeoJSON"}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="text-base font-bold text-[#0F291E]">AgriTrace EUDR</span>
              <p className="mt-1 text-xs text-[#0F291E]/65">{f.standardNote}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#0F291E]/75">
              <a href="#chapters" className="hover:text-[#0F291E]">
                {lang === "id" ? "Ringkasan" : "Overview"}
              </a>
              <a href="#commodities" className="hover:text-[#0F291E]">
                {nav.commodities}
              </a>
              <a href="#roles" className="hover:text-[#0F291E]">
                {nav.roles}
              </a>
              <a href="#drone-tech" className="hover:text-[#0F291E]">
                {nav.drone}
              </a>
              <div className="inline-flex items-center gap-1.5 border-l border-[#DFDAD8] pl-4">
                <button
                  type="button"
                  onClick={() => onChangeLang("id")}
                  className={`cursor-pointer ${
                    lang === "id" ? "font-bold text-[#0F291E] underline" : "text-[#0F291E]/55"
                  }`}
                >
                  ID
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => onChangeLang("en")}
                  className={`cursor-pointer ${
                    lang === "en" ? "font-bold text-[#0F291E] underline" : "text-[#0F291E]/55"
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#0F291E]/50">{f.copyright}</p>
        </div>
      </footer>
    </>
  );
};
