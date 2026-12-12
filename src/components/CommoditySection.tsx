import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ASSET_IMAGES, COPY, EUDR_COMMODITIES } from "../data/eudrData";
import type { CommodityId, CommoditySpec, Language } from "../types/eudr";

interface CommoditySectionProps {
  lang: Language;
  onSelectCommodity: (commodity: CommoditySpec) => void;
}

export const COMMODITY_VISUALS: Record<
  CommodityId,
  { imageUrl: string; polygonPoints: string; badgeId: string; badgeEn: string }
> = {
  palm_oil: {
    imageUrl: ASSET_IMAGES.palmAgroforestry,
    polygonPoints: "18,20 82,16 86,58 76,84 22,78",
    badgeId: "Poligon Blok Kebun > 4 Ha",
    badgeEn: "Plantation Block > 4 Ha",
  },
  coffee: {
    imageUrl: ASSET_IMAGES.coffeeCherry,
    polygonPoints: "22,22 76,18 84,54 72,82 18,74",
    badgeId: "Poligon Kebun Agroforestri",
    badgeEn: "Agroforestry Plot Polygon",
  },
  cocoa: {
    imageUrl: ASSET_IMAGES.cocoaPods,
    polygonPoints: "24,18 80,22 86,62 64,84 18,72",
    badgeId: "Poligon Petak & Lot Panen",
    badgeEn: "Farm Parcel & Harvest Lot",
  },
  rubber: {
    imageUrl: ASSET_IMAGES.rubberTapping,
    polygonPoints: "18,24 78,16 82,76 24,82",
    badgeId: "Poligon Blok Sadap Karet",
    badgeEn: "Rubber Tapping Block",
  },
  wood: {
    imageUrl: ASSET_IMAGES.satelliteCanopy,
    polygonPoints: "16,18 84,18 84,82 16,82",
    badgeId: "Petak Tebang & SVLK",
    badgeEn: "Timber Plot & SVLK",
  },
  soy: {
    imageUrl: ASSET_IMAGES.soyField,
    polygonPoints: "20,20 82,20 80,80 18,80",
    badgeId: "Poligon Lahan Musiman",
    badgeEn: "Seasonal Cropland Polygon",
  },
  cattle: {
    imageUrl: ASSET_IMAGES.cattlePasture,
    polygonPoints: "16,30 54,16 86,36 78,84 22,80",
    badgeId: "Poligon Padang Gembala",
    badgeEn: "Grazing Pasture Polygon",
  },
};

export const CommoditySection: React.FC<CommoditySectionProps> = ({
  lang,
  onSelectCommodity,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const isId = lang === "id";
  const t = COPY[lang].commoditySection;

  return (
    <section id="commodities" className="border-b border-[#DFDAD8] bg-[#F1EADF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#007236]">{t.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F291E] sm:text-4xl [text-wrap:balance]">
              {t.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#0F291E]/75">{t.subtitle}</p>
          </div>
          <div className="font-mono text-xs font-medium text-[#0F291E]/55 tabular-nums">
            07 {isId ? "Komoditas Lampiran I" : "Annex I Commodities"}
          </div>
        </div>

        {/* Clean 3 + 4 Editorial Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {EUDR_COMMODITIES.map((item, idx) => {
            const visual = COMMODITY_VISUALS[item.id];
            const spanClass = idx < 3 ? "lg:col-span-4" : "lg:col-span-3";

            return (
              <article
                key={item.id}
                onClick={() => onSelectCommodity(item)}
                className={`group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#DFDAD8] bg-white transition-colors duration-150 hover:border-[#007236]/60 ${spanClass}`}
              >
                <div>
                  {/* Clean Unobstructed 4:3 Photograph */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8F3F0]">
                    {!imgErrors[item.id] ? (
                      <img
                        src={visual.imageUrl}
                        alt={isId ? item.nameId : item.nameEn}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#F1EADF] to-[#DFDAD8]" />
                    )}
                  </div>

                  {/* Calm Editorial Details */}
                  <div className="p-5 pb-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] font-medium text-[#007236] tabular-nums">
                      <span>0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>HS {item.hsCodes[0]?.code}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-[#0F291E]">
                      {isId ? item.nameId : item.nameEn}
                    </h3>

                    <p className="mt-1.5 text-xs leading-relaxed text-[#0F291E]/70">
                      {isId ? item.derivativesSummaryId : item.derivativesSummaryEn}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectCommodity(item);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F291E] underline decoration-[#DFDAD8] underline-offset-4 transition-colors group-hover:text-[#007236] group-hover:decoration-[#007236] cursor-pointer"
                  >
                    <span>{t.cardCta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
