import React, { useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Upload } from "lucide-react";
import { ASSET_IMAGES, COPY, FARM_PLOTS } from "../data/eudrData";
import type { Language } from "../types/eudr";
import { formatCoord6, normalizedVerticesToWgs84 } from "../utils/geo";

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenDroneDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onChangeLang,
  onOpenDroneDemo,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const t = COPY[lang].hero;
  const isId = lang === "id";

  const plotGayo = FARM_PLOTS.find((p) => p.id === "PLOT-GAYO-014") ?? FARM_PLOTS[0];
  const plotPalm = FARM_PLOTS.find((p) => p.id === "PLOT-RIAU-007") ?? FARM_PLOTS[0];
  const plotCocoa = FARM_PLOTS.find((p) => p.id === "PLOT-SUL-028") ?? FARM_PLOTS[0];

  const slides = isId
    ? [
        {
          index: "01",
          chapterLabel: "Drone Capture · Kopi Gayo",
          headline: "Untuk Petani.\nUntuk Hutan.\nUntuk Rantai Pasok Eropa.",
          subheadline:
            "Platform Agritech berbasis AI yang menghubungkan pemetaan Drone-to-Polygon lahan petani, legalitas OCR, dan kepatuhan regulasi bebas deforestasi Uni Eropa.",
          image: ASSET_IMAGES.orthoGayo,
          alt: "Hasil tangkapan udara drone nadir di perkebunan kopi Gayo",
          plot: plotGayo,
          caption: `${plotGayo.id} · ${plotGayo.commodity} · ${plotGayo.region}`,
        },
        {
          index: "02",
          chapterLabel: "Drone Capture · Sawit Riau",
          headline: "Ubah Foto Udara Drone\nMenjadi Poligon Kepatuhan\ndalam Hitungan Menit.",
          subheadline:
            "Dari unggahan citra ortomosaik drone hingga koordinat WGS 84 (6 desimal) dan dokumen Due Diligence Statement siap kirim ke sistem EU TRACES.",
          image: ASSET_IMAGES.droneMapPalmRiau,
          alt: "Tangkapan kamera drone pemetaan blok kebun kelapa sawit Riau",
          plot: plotPalm,
          caption: `${plotPalm.id} · ${plotPalm.commodity} · ${plotPalm.region}`,
        },
        {
          index: "03",
          chapterLabel: "Drone Capture · Kakao Sulawesi",
          headline: "Tujuh Komoditas Strategis.\nSatu Paspor Digital\nSiap Audit Eropa.",
          subheadline:
            "Kelapa sawit, kopi, kakao, karet alam, kayu, kedelai, dan ternak terverifikasi terhadap skrining kanopi satelit pasca-31 Desember 2020.",
          image: ASSET_IMAGES.droneMapCocoaSulawesi,
          alt: "Citra drone pemetaan batas petak agroforestri kakao Sulawesi",
          plot: plotCocoa,
          caption: `${plotCocoa.id} · ${plotCocoa.commodity} · ${plotCocoa.region}`,
        },
      ]
    : [
        {
          index: "01",
          chapterLabel: "Drone Capture · Gayo Coffee",
          headline: "For the Farmers.\nFor the Forests.\nFor Global Supply Chains.",
          subheadline:
            "An AI-powered Agritech platform connecting smallholder Drone-to-Polygon mapping, legal permit OCR, and EU Deforestation Regulation readiness.",
          image: ASSET_IMAGES.orthoGayo,
          alt: "Nadir UAV drone capture over Gayo highland coffee plantation",
          plot: plotGayo,
          caption: `${plotGayo.id} · ${plotGayo.commodityEn} · ${plotGayo.region}`,
        },
        {
          index: "02",
          chapterLabel: "Drone Capture · Riau Oil Palm",
          headline: "Turn Drone Aerial Capture\nInto Verified EUDR Polygons\nin Minutes.",
          subheadline:
            "Go from raw field drone orthomosaics to closed 6-decimal WGS 84 polygons and audit-ready Due Diligence Statements for EU TRACES.",
          image: ASSET_IMAGES.droneMapPalmRiau,
          alt: "UAV drone orthomosaic capture of Riau oil palm plantation block",
          plot: plotPalm,
          caption: `${plotPalm.id} · ${plotPalm.commodityEn} · ${plotPalm.region}`,
        },
        {
          index: "03",
          chapterLabel: "Drone Capture · Sulawesi Cocoa",
          headline: "Seven Regulated Commodities.\nOne Digital Passport\nBuilt for EU Customs.",
          subheadline:
            "Oil palm, coffee, cocoa, natural rubber, timber, soy, and cattle verified against post-December 31, 2020 satellite canopy baselines.",
          image: ASSET_IMAGES.droneMapCocoaSulawesi,
          alt: "UAV drone mapping capture over Sulawesi cocoa agroforestry plot",
          plot: plotCocoa,
          caption: `${plotCocoa.id} · ${plotCocoa.commodityEn} · ${plotCocoa.region}`,
        },
      ];

  const currentSlide = slides[activeSlide];
  const activeRing = normalizedVerticesToWgs84(
    currentSlide.plot.initialVertices,
    currentSlide.plot.centerLng,
    currentSlide.plot.centerLat,
    currentSlide.plot.spanDeg
  );

  return (
    <section id="top" className="border-b border-[#DFDAD8] bg-[#F8F3F0]">
      <div className="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-12 lg:pb-24">
        {/* Clean ID / EN toggle */}
        <div className="mb-8 flex justify-end">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#0F291E]/60"
          >
            <button
              type="button"
              onClick={() => onChangeLang("id")}
              className={`cursor-pointer transition-colors ${
                lang === "id"
                  ? "font-semibold text-[#0F291E] underline underline-offset-4"
                  : "hover:text-[#0F291E]"
              }`}
            >
              ID
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onChangeLang("en")}
              className={`cursor-pointer transition-colors ${
                lang === "en"
                  ? "font-semibold text-[#0F291E] underline underline-offset-4"
                  : "hover:text-[#0F291E]"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Statement */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-medium text-[#007236]">
                {currentSlide.index} · {currentSlide.chapterLabel}
              </p>

              <h1 className="mt-4 max-w-2xl whitespace-pre-line text-[clamp(2.35rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0F291E] [text-wrap:balance]">
                {currentSlide.headline}
              </h1>

              <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#0F291E]/75 sm:text-lg">
                {currentSlide.subheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={onOpenDroneDemo}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0F291E] px-6 py-3.5 text-sm font-semibold text-[#F8F3F0] transition-colors duration-150 hover:bg-[#007236] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007236]"
                >
                  <Upload className="h-4 w-4 text-emerald-300" />
                  <span>{t.primaryCta}</span>
                </button>

                <a
                  href="#chapters"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F291E] underline decoration-[#DFDAD8] underline-offset-4 transition-colors hover:decoration-[#007236] whitespace-nowrap shrink-0"
                >
                  <span>{isId ? "Jelajahi Platform" : "Explore Platform"}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Minimal Slide Controls */}
            <div className="mt-12 flex items-center justify-between gap-4 pt-6">
              <div className="flex items-center gap-3">
                {slides.map((s, idx) => (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`group flex items-center gap-2 cursor-pointer transition-opacity ${
                      idx === activeSlide ? "opacity-100" : "opacity-40 hover:opacity-75"
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-[#0F291E]">
                      {s.index}
                    </span>
                    <span
                      className={`block h-0.5 transition-all duration-200 ${
                        idx === activeSlide
                          ? "w-8 bg-[#007236]"
                          : "w-4 bg-[#DFDAD8]"
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={isId ? "Slide sebelumnya" : "Previous slide"}
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFDAD8] text-[#0F291E] hover:border-[#0F291E] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={isId ? "Slide berikutnya" : "Next slide"}
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFDAD8] text-[#0F291E] hover:border-[#0F291E] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Authentic Nadir Drone Capture + Clean Camera Reticle & Matched Parcel Polygon */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0F291E] lg:aspect-auto lg:flex-1">
              {!imgErrors[activeSlide] ? (
                <img
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [activeSlide]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#0F291E] via-[#184432] to-[#0a1d15]" />
              )}

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {/* Minimal UAV Camera Viewfinder Corner Brackets */}
                <path d="M 5 11 L 5 5 L 11 5" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.45" />
                <path d="M 89 5 L 95 5 L 95 11" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.45" />
                <path d="M 5 89 L 5 95 L 11 95" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.45" />
                <path d="M 89 95 L 95 95 L 95 89" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.45" />

                {/* Subtle Center Nadir Crosshair */}
                <line x1="48" y1="50" x2="52" y2="50" stroke="rgba(255,255,255,0.45)" strokeWidth="0.35" />
                <line x1="50" y1="48" x2="50" y2="52" stroke="rgba(255,255,255,0.45)" strokeWidth="0.35" />

                {/* Matched Plot Polygon Boundary */}
                <polygon
                  points={currentSlide.plot.initialVertices
                    .map((v) => `${v.x},${v.y}`)
                    .join(" ")}
                  fill="rgba(16, 185, 129, 0.16)"
                  stroke="#10B981"
                  strokeWidth="0.95"
                />
                {currentSlide.plot.initialVertices.map((v, idx) => (
                  <circle
                    key={idx}
                    cx={v.x}
                    cy={v.y}
                    r="1.45"
                    fill="#F8F3F0"
                    stroke="#10B981"
                    strokeWidth="0.65"
                  />
                ))}
              </svg>
            </div>

            {/* Quiet Unboxed Caption Below Drone Capture */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0F291E]/70">
              <span>{currentSlide.caption}</span>
              <span className="font-mono tabular-nums text-[#007236]">
                {currentSlide.plot.areaHa.toFixed(2)} Ha · {formatCoord6(activeRing[0][0])},{" "}
                {formatCoord6(activeRing[0][1])}
              </span>
            </div>
          </div>
        </div>

        {/* Unboxed Editorial KPI Strip */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#DFDAD8] pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.metrics.map((metric, idx) => (
            <div key={idx}>
              <div className="font-mono text-2xl font-semibold tracking-tight text-[#0F291E] tabular-nums">
                {metric.value}
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#0F291E]/70">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
