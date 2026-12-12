import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ASSET_IMAGES, COPY } from "../data/eudrData";
import type { Language, TechFeatureId } from "../types/eudr";

interface TechHighlightSectionProps {
  lang: Language;
  onOpenTechSpec: (tech: TechFeatureId) => void;
}

export const TechHighlightSection: React.FC<TechHighlightSectionProps> = ({
  lang,
  onOpenTechSpec,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const t = COPY[lang].techSection;
  const isId = lang === "id";

  const renderVisualPreview = (id: TechFeatureId) => {
    if (id === "drone") {
      return (
        <div className="relative h-44 w-full overflow-hidden rounded-xl bg-[#0F291E]">
          {!imgErrors.drone ? (
            <img
              src={ASSET_IMAGES.orthoGayo}
              alt="Drone orthomosaic polygon segmentation"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((p) => ({ ...p, drone: true }))}
              className="h-full w-full object-cover opacity-90"
            />
          ) : (
            <div className="h-full w-full bg-[#133526]" />
          )}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <polygon
              points="20,19 80,20 81,52 79,81 20,80"
              fill="rgba(16,185,129,0.18)"
              stroke="#10B981"
              strokeWidth="1.2"
            />
            {[
              [20, 19],
              [80, 20],
              [81, 52],
              [79, 81],
              [20, 80],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.6" fill="#FFFFFF" stroke="#10B981" strokeWidth="0.7" />
            ))}
          </svg>
        </div>
      );
    }

    if (id === "validator") {
      return (
        <div className="grid h-44 grid-cols-2 gap-3 rounded-xl bg-[#F8F3F0] p-4">
          <div className="flex flex-col justify-between rounded-lg border border-[#007236]/30 bg-white p-3">
            <svg viewBox="0 0 100 60" className="h-24 w-full">
              <polygon
                points="15,12 85,10 88,48 18,50"
                fill="rgba(0,114,54,0.12)"
                stroke="#007236"
                strokeWidth="2"
              />
            </svg>
            <div className="font-mono text-[11px] font-semibold text-[#007236]">
              {isId ? "LULUS · Tertutup" : "PASS · Closed"}
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-red-300 bg-white p-3">
            <svg viewBox="0 0 100 60" className="h-24 w-full">
              <polygon
                points="15,12 85,48 85,12 15,48"
                fill="rgba(220,38,38,0.10)"
                stroke="#DC2626"
                strokeWidth="2"
              />
            </svg>
            <div className="font-mono text-[11px] font-semibold text-red-700">
              {isId ? "DITOLAK · Menyilang" : "FAIL · Overlap"}
            </div>
          </div>
        </div>
      );
    }

    if (id === "ocr") {
      return (
        <div className="grid h-44 grid-cols-12 overflow-hidden rounded-xl border border-[#DFDAD8] bg-white">
          <div className="col-span-5 h-full border-r border-[#DFDAD8] bg-[#F8F3F0]">
            {!imgErrors.ocr ? (
              <img
                src={ASSET_IMAGES.legalStdb}
                alt="STDB land registration photo"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((p) => ({ ...p, ocr: true }))}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-[#F1EADF]" />
            )}
          </div>
          <div className="col-span-7 flex flex-col justify-center bg-[#0F291E] p-4 font-mono text-[11px] leading-relaxed text-emerald-200">
            <div className="font-semibold text-emerald-400">Gemini OCR</div>
            <div>type: "STDB"</div>
            <div>no: "525.26/045/2023"</div>
            <div>status: "VERIFIED"</div>
          </div>
        </div>
      );
    }

    return (
      <div className="grid h-44 grid-cols-2 overflow-hidden rounded-xl bg-[#0F291E]">
        <div className="relative h-full border-r border-emerald-400/70">
          {!imgErrors.sat ? (
            <img
              src={ASSET_IMAGES.satelliteCanopy}
              alt="2020 baseline canopy"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((p) => ({ ...p, sat: true }))}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[#133526]" />
          )}
          <span className="absolute bottom-2.5 left-2.5 rounded bg-[#0F291E]/85 px-2 py-0.5 font-mono text-[10px] text-white">
            2020 · 94.2%
          </span>
        </div>
        <div className="relative h-full">
          {!imgErrors.sat ? (
            <img
              src={ASSET_IMAGES.satelliteCanopy}
              alt="2026 current canopy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover brightness-105 contrast-110"
            />
          ) : (
            <div className="h-full w-full bg-[#174230]" />
          )}
          <span className="absolute bottom-2.5 right-2.5 rounded bg-[#007236] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
            2026 · 94.0%
          </span>
        </div>
      </div>
    );
  };

  return (
    <section id="drone-tech" className="border-b border-[#DFDAD8] bg-[#F1EADF] py-20 lg:py-28">
      <div id="ai-tech" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#007236]">{t.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F291E] sm:text-4xl [text-wrap:balance]">
            {t.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#0F291E]/75">{t.subtitle}</p>
        </div>

        {/* Minimal 2x2 Process Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {t.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DFDAD8] bg-white p-6"
            >
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[#0F291E]/60">
                  <span className="font-semibold text-[#007236]">{item.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.specTag}</span>
                </div>

                {renderVisualPreview(item.id)}

                <h3 className="mt-5 text-lg font-bold text-[#0F291E]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F291E]/75">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenTechSpec(item.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F291E] underline decoration-[#DFDAD8] underline-offset-4 transition-colors hover:text-[#007236] hover:decoration-[#007236] cursor-pointer"
                >
                  <span>{t.detailCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
